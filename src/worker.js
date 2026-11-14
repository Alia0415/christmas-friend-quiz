const mime = { 'index.html': 'text/html', 'style.css': 'text/css', 'app.js': 'text/javascript' };
const images = { 'winter-tree.jpg': 'image/jpeg', 'snow-village.jpg': 'image/jpeg', 'grain.png': 'image/png' };
let musicBytes;

function musicResponse(request) {
  musicBytes ||= Uint8Array.from(atob(assets['silent-night.mp3']), (character) => character.charCodeAt(0));
  const length = musicBytes.length;
  const headers = {
    'Content-Type': 'audio/mpeg',
    'Accept-Ranges': 'bytes',
    'Content-Length': String(length),
    'Cache-Control': 'public, max-age=86400',
  };
  if (request.method === 'HEAD') return new Response(null, { headers });

  const range = request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/);
  if (!range || (!range[1] && !range[2])) return new Response(musicBytes, { headers });
  const start = range[1] ? Number(range[1]) : Math.max(0, length - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), length - 1) : length - 1;
  if (start > end) {
    headers['Content-Range'] = 'bytes */' + length;
    headers['Content-Length'] = '0';
    return new Response(null, { status: 416, headers });
  }
  headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + length;
  headers['Content-Length'] = String(end - start + 1);
  return new Response(musicBytes.subarray(start, end + 1), { status: 206, headers });
}
const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
const isId = (value) => typeof value === 'string' && uuid.test(value);
const json = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const problem = (message, status = 400) => json({ message }, status);
const text = (value, max) => typeof value === 'string' && value.trim().length <= max ? value.trim() : '';
const normalized = (value) => value.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();

async function hash(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 30000) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(body + decoder.decode()); } catch { return null; }
}

async function createQuiz(db, input) {
  const title = text(input?.title, 50);
  const author = text(input?.author, 24);
  if (!title || !author || !Array.isArray(input.questions) || input.questions.length !== 10) {
    return problem('请填写昵称、问卷标题和全部 10 道题。');
  }
  const questions = [];
  for (const [index, item] of input.questions.entries()) {
    const prompt = text(item?.prompt, 160);
    const options = Array.isArray(item?.options) ? item.options.map((option) => text(option, 80)) : [];
    const answer = item?.answer;
    const valid = options.length === 4 && options.every(Boolean) &&
      new Set(options.map(normalized)).size === 4 && Number.isInteger(answer) && answer >= 0 && answer < options.length;
    if (!prompt || !valid) return problem('请检查第 ' + (index + 1) + ' 题的题干、选项和正确答案。');
    questions.push({ prompt, options, answer });
  }
  const id = crypto.randomUUID();
  const secret = crypto.randomUUID();
  await db.prepare('INSERT INTO quizzes VALUES (?, ?, ?, ?, ?)').bind(id, await hash(secret), title, author, JSON.stringify(questions)).run();
  return json({ id, secret, title, author }, 201);
}

async function submit(db, id, questions, input, dialect) {
  const name = text(input?.name, 24);
  const attempt = input?.attempt;
  if (!name || !isId(attempt) || !Array.isArray(input.answers) || input.answers.length !== questions.length) {
    return problem('请填写昵称并答完 10 道题。');
  }
  const answers = input.answers.map((answer, index) => questions[index].options.length ? answer : text(answer, 100));
  if (!answers.every((answer, index) => {
    const optionCount = questions[index].options.length;
    return optionCount ? Number.isInteger(answer) && answer >= 0 && answer < optionCount : Boolean(answer);
  })) {
    return problem('有未填写或无效的答案。');
  }
  const marks = questions.map((question, index) => question.options.length
    ? answers[index] === question.answer
    : normalized(answers[index]) === normalized(question.answer));
  const score = marks.filter(Boolean).length;
  const conflict = dialect === 'mysql' ? 'ON DUPLICATE KEY UPDATE attempt_id = attempt_id' : 'ON CONFLICT (quiz_id, attempt_id) DO NOTHING';
  await db.prepare('INSERT INTO submissions VALUES (?, ?, ?, ?, ?, ?, ?) ' + conflict)
    .bind(id, attempt, name, JSON.stringify(answers), JSON.stringify(marks), score, new Date().toISOString()).run();
  const saved = await db.prepare('SELECT score, marks FROM submissions WHERE quiz_id = ? AND attempt_id = ?').bind(id, attempt).first();
  return json({ score: saved.score, marks: JSON.parse(saved.marks) });
}

async function api(request, db, path, dialect) {
  if (path === '/api/quizzes' && request.method === 'POST') return createQuiz(db, await readBody(request));
  const [, id, action] = path.match(/^\/api\/quizzes\/([^/]+)(?:\/(results|submit|leaderboard))?$/) || [];
  if (!isId(id)) return problem('找不到这份问卷。', 404);
  const row = await db.prepare('SELECT * FROM quizzes WHERE id = ?').bind(id).first();
  if (!row) return problem('找不到这份问卷。', 404);
  const questions = JSON.parse(row.questions);
  const { title, author } = row;
  if (!action && request.method === 'GET') {
    return json({ title, author, questions: questions.map(({ prompt, options }) => ({ prompt, options })) });
  }
  if (action === 'submit' && request.method === 'POST') return submit(db, id, questions, await readBody(request), dialect);
  if (action === 'leaderboard' && request.method === 'POST') {
    const attempt = (await readBody(request))?.attempt;
    if (!isId(attempt)) return problem('提交答案后即可查看排行榜。', 403);
    const submission = await db.prepare('SELECT 1 FROM submissions WHERE quiz_id = ? AND attempt_id = ?').bind(id, attempt).first();
    if (!submission) return problem('提交答案后即可查看排行榜。', 403);
    const { results } = await db.prepare('SELECT name, score FROM submissions WHERE quiz_id = ? ORDER BY score DESC, created_at ASC, attempt_id ASC').bind(id).all();
    return json({ entries: results, total: questions.length });
  }
  if (action === 'results' && request.method === 'GET') {
    const secret = request.headers.get('Authorization')?.replace(/^Bearer /, '');
    if (!isId(secret) || await hash(secret) !== row.secret_hash) return problem('请使用出题人专属链接查看成绩。', 403);
    const { results } = await db.prepare('SELECT name, answers, marks, score, created_at FROM submissions WHERE quiz_id = ? ORDER BY score DESC, created_at ASC, attempt_id ASC').bind(id).all();
    return json({ title, author, questions, submissions: results.map((item) => ({
      ...item, answers: JSON.parse(item.answers), marks: JSON.parse(item.marks),
    })) });
  }
  return problem('这个操作不可用。', 405);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/api/')) {
      try { return await api(request, env.DB, pathname, env.DB_DIALECT); }
      catch (error) {
        console.error(error);
        return problem('暂时无法保存或读取数据，请稍后重试。', 500);
      }
    }
    const asset = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (asset === 'silent-night.mp3') return musicResponse(request);
    if (Object.hasOwn(images, asset)) {
      const bytes = Uint8Array.from(atob(assets[asset]), (character) => character.charCodeAt(0));
      return new Response(bytes, {
        headers: { 'Content-Type': images[asset], 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' },
      });
    }
    if (!Object.hasOwn(mime, asset)) return new Response('Not found', { status: 404 });
    return new Response(assets[asset], {
      headers: { 'Content-Type': mime[asset] + '; charset=utf-8', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' },
    });
  },
};
