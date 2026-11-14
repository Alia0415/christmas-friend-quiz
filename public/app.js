const app = document.querySelector('#app');
const letters = ['A', 'B', 'C', 'D'];
const params = new URLSearchParams(location.search);
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* A management link is still available when storage is disabled. */ }
};
const invitation = (id) => location.origin + '/?quiz=' + encodeURIComponent(id);
const dashboard = (id, secret) => location.origin + '/?results=' + encodeURIComponent(id) + '#' + encodeURIComponent(secret);
const errorSlot = '<p class="error" role="alert"></p>';
const art = '<div class="art" aria-hidden="true"><div class="snow"></div><div class="tree"></div><span class="tree-star">✦</span><span class="spark s1">✧</span><span class="spark s2">✷</span><span class="spark s3">·</span><span class="spark s4">✧</span><i class="ornament o1"></i><i class="ornament o2"></i><i class="ornament o3"></i><i class="ornament o4"></i><i class="ornament o5"></i><i class="gift"></i><i class="gift small"></i></div>';

async function api(path, options = {}) {
  const headers = {};
  if (options.secret) headers.Authorization = 'Bearer ' + options.secret;
  if (options.body) headers['Content-Type'] = 'application/json';
  const response = await fetch('/api/quizzes' + path, {
    method: options.body ? 'POST' : 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || '请求失败，请稍后重试。');
  return data;
}

function wireForm(form, handler) {
  const button = form.querySelector('[type=submit]');
  const error = form.querySelector('.error');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    error.textContent = '';
    try { await handler(new FormData(form)); }
    catch (failure) { error.textContent = failure.message; }
    finally { button.disabled = false; }
  });
}

function show(html) {
  app.innerHTML = html;
  window.scrollTo(0, 0);
  const heading = app.querySelector('h1');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function editorQuestion(index, question = {}) {
  const n = index + 1;
  const isChoice = index < 8;
  return '<fieldset class="card editor-question"><legend>第 ' + n + ' 题<span class="tag">' + (isChoice ? '四选一' : '填空题') + '</span></legend>' +
    '<label class="field">题目<input required maxlength="160" name="q' + n + '" value="' + escape(question.prompt) + '" placeholder="写下这个问题"></label>' +
    (isChoice
      ? '<p class="hint">填写四个选项，勾选你的答案。</p><div class="choices options">' + letters.map((letter, i) =>
        '<div class="option"><input required type="radio" name="key' + n + '" value="' + i + '" aria-label="选项 ' + letter + ' 为正确答案"' +
        (i === question.answer ? ' checked' : '') + '><span aria-hidden="true">' + letter + '</span><input required maxlength="80" name="q' + n + 'o' + i +
        '" aria-label="选项 ' + letter + '" placeholder="选项 ' + letter + '" value="' + escape(question.options?.[i]) + '"></div>').join('') + '</div>'
      : '<label class="field options">参考答案<input required maxlength="100" name="key' + n + '" value="' + escape(question.answer) +
        '" placeholder="输入正确答案"></label><p class="hint">自动判分时忽略大小写、首尾空格及全角半角差异。</p>') + '</fieldset>';
}

function draftFrom(fields) {
  return {
    title: fields.get('title'),
    author: fields.get('author'),
    questions: Array.from({ length: 10 }, (_, index) => {
      const n = index + 1;
      const key = fields.get('key' + n);
      return {
        prompt: fields.get('q' + n),
        options: index < 8 ? letters.map((_, i) => fields.get('q' + n + 'o' + i)) : [],
        answer: index < 8 && key !== null ? Number(key) : key,
      };
    }),
  };
}

function home() {
  const draft = read('christmas-draft', {});
  show('<section class="hero"><div class="hero-copy"><p class="eyebrow">CHRISTMAS QUIZ</p><h1>圣诞默契局</h1>' +
    '<p>写下十道关于你的问题，看看朋友有多懂你。</p><a class="button" href="#editor">开始出题 ↓</a></div>' + art + '</section>' +
    '<section class="editor" id="editor"><div class="section-heading"><div><h2>创建我的问卷</h2><p>8 道四选一 · 2 道填空</p></div></div>' +
    '<form><div class="card fields"><label class="field">你的昵称<input name="author" maxlength="24" required placeholder="朋友怎么称呼你？" value="' + escape(draft.author) +
    '"></label><label class="field">问卷标题<input name="title" maxlength="50" required value="' + escape(draft.title ?? '你有多懂我？') +
    '"></label></div>' + Array.from({ length: 10 }, (_, i) => editorQuestion(i, draft.questions?.[i])).join('') +
    errorSlot + '<button class="button" type="submit">发布并生成邀请链接</button></form></section>');
  const form = app.querySelector('form');
  form.addEventListener('input', () => save('christmas-draft', draftFrom(new FormData(form))));
  wireForm(form, async (fields) => {
    const quiz = await api('', { body: draftFrom(fields) });
    const mine = read('christmas-mine', []);
    save('christmas-mine', [quiz, ...mine]);
    save('christmas-draft', {});
    published(quiz);
  });
}

function linkField(label, value, button) {
  return '<label class="field">' + label + '<input readonly value="' + escape(value) + '"></label>' +
    '<div class="actions"><button class="button secondary" type="button" data-copy>' + button + '</button></div>';
}

function wireCopy() {
  app.querySelectorAll('[data-copy]').forEach((button) => {
    const input = button.parentElement.previousElementSibling.querySelector('input');
    const label = button.textContent;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        button.textContent = '已复制';
      } catch {
        input.select();
        button.textContent = '已选中，请手动复制';
      }
      setTimeout(() => { button.textContent = label; }, 2500);
    });
  });
}

function published(quiz) {
  show('<section class="narrow"><h1>问卷已发布</h1><div class="card"><h2 class="break">' + escape(quiz.title) + '</h2>' +
    linkField('发给好友的答题链接', invitation(quiz.id), '复制答题链接') + '</div><div class="card">' +
    linkField('出题人专属链接', dashboard(quiz.id, quiz.secret), '复制成绩链接') +
    '<p class="hint">换设备时可用这个链接查看成绩，请自行保存。</p></div><a class="button" href="' +
    escape(dashboard(quiz.id, quiz.secret)) + '">查看成绩</a></section>');
  wireCopy();
}

function mine() {
  const quizzes = read('christmas-mine', []);
  show('<section class="narrow"><h1>我的问卷</h1>' + (quizzes.length
    ? quizzes.map((quiz) => '<article class="card"><h3 class="break">' + escape(quiz.title) + '</h3><div class="actions"><a class="button" href="' +
      escape(dashboard(quiz.id, quiz.secret)) + '">查看成绩</a><a class="button secondary" href="' + escape(invitation(quiz.id)) + '">打开答题页</a></div></article>').join('')
    : '<div class="card"><p>这里会显示你用当前浏览器创建的问卷。</p><div class="actions"><a class="button" href="/#editor">创建问卷</a></div></div>') +
    '</section>');
}

async function play(id) {
  const quiz = await api('/' + encodeURIComponent(id));
  const storageKey = 'christmas-play-' + id;
  const previous = read(storageKey, {});
  const state = { name: '', answers: [], ...previous };
  if (state.result) return completed(quiz, state.result);
  function step(index) {
    const question = quiz.questions[index];
    const choices = question?.options.length;
    const final = index === 9;
    show('<section class="narrow"><div class="card quiz-heading"><p>' + escape(quiz.author) + ' 邀请你来答题</p><h1>' +
      escape(quiz.title) + '</h1></div><form class="card">' +
      (question
        ? '<p class="muted">第 ' + (index + 1) + ' / 10 题</p><progress class="progress" aria-label="答题进度" value="' + (index + 1) +
          '" max="10"></progress><p class="prompt" id="prompt">' + escape(question.prompt) + '</p>' +
          (choices ? '<div class="choices" role="group" aria-labelledby="prompt">' + question.options.map((option, i) =>
            '<label class="answer-option"><input required type="radio" name="answer" value="' + i + '"' + (state.answers[index] === i ? ' checked' : '') +
            '><strong>' + letters[i] + '</strong><span>' + escape(option) + '</span></label>').join('') + '</div>'
            : '<input required maxlength="100" aria-labelledby="prompt" name="answer" placeholder="输入你的答案" value="' + escape(state.answers[index]) + '">')
        : '<label class="field">你的昵称<input required maxlength="24" name="name" placeholder="让出题人知道是你" value="' + escape(state.name) +
          '"></label><p class="hint">共 10 道题，提交后就能看到默契分数。</p>') +
      errorSlot + '<div class="actions">' + (index >= 0 ? '<button class="button secondary" type="button" id="back">返回</button>' : '') +
      '<button class="button" type="submit">' + (final ? '提交答案' : question ? '下一题' : '开始答题') + '</button></div></form></section>');
    const form = app.querySelector('form');
    function capture(fields) {
      const value = fields.get(question ? 'answer' : 'name');
      if (value === null) return;
      if (question) state.answers[index] = choices ? Number(value) : value.trim();
      else state.name = value.trim();
      save(storageKey, state);
    }
    app.querySelector('#back')?.addEventListener('click', () => {
      if (form.querySelector('[type=submit]').disabled) return;
      capture(new FormData(form));
      step(index - 1);
    });
    wireForm(form, async (fields) => {
      capture(fields);
      if (!question && !state.name) throw new Error('请填写昵称。');
      if (question && !choices && !state.answers[index]) throw new Error('请输入答案。');
      if (final) {
        state.attempt ||= crypto.randomUUID();
        save(storageKey, state);
        state.result = await api('/' + encodeURIComponent(id) + '/submit', {
          body: { name: state.name, answers: state.answers, attempt: state.attempt },
        });
        save(storageKey, state);
        completed(quiz, state.result);
      } else step(index + 1);
    });
  }
  step(-1);
}

function completed(quiz, result) {
  show('<section class="narrow"><h1>挑战完成</h1><div class="card"><h2 class="break">' + escape(quiz.title) +
    '</h2><p class="big-score">' + result.score + '/10</p><p>你答对了 ' + result.score +
    ' 道题，成绩已送达出题人。</p><div class="result-marks">' + result.marks.map((correct, i) =>
      '<span class="mark' + (correct ? '' : ' wrong') + '">第 ' + (i + 1) + ' 题 ' + (correct ? '✓' : '×') + '</span>').join('') +
    '</div></div><a class="button" href="/#editor">我也来出题</a></section>');
}

function answerText(question, answer) {
  return question.options.length ? question.options[answer] : answer;
}

async function results(id) {
  const secret = location.hash.slice(1) || read('christmas-mine', []).find((item) => item.id === id)?.secret;
  const quiz = await api('/' + encodeURIComponent(id) + '/results', { secret });
  show('<section class="narrow"><h1>好友答题情况</h1><div class="card"><h2 class="break">' + escape(quiz.title) +
    '</h2><p class="muted">已有 ' + quiz.submissions.length + ' 人次提交</p><div class="actions"><button class="button" type="button" id="refresh">刷新成绩</button></div>' +
    errorSlot + '</div><div class="card">' + (quiz.submissions.length
      ? quiz.submissions.map((item) => '<details class="result-row"><summary>' + escape(item.name) + '　' + item.score +
        '/10　<time>' + new Date(item.created_at).toLocaleString('zh-CN') + '</time></summary><ol class="review">' +
        quiz.questions.map((question, i) => '<li><strong>' + escape(question.prompt) + '</strong><br><span class="mark' +
          (item.marks[i] ? '' : ' wrong') + '">' + (item.marks[i] ? '答对' : '答错') + '</span> 好友填了 ' +
          escape(answerText(question, item.answers[i])) + ' · 参考答案 ' + escape(answerText(question, question.answer)) + '</li>').join('') + '</ol></details>').join('')
      : '<p>还没有好友提交答案。复制邀请链接发给朋友吧。</p>') + '</div><div class="card">' +
    linkField('发给好友的答题链接', invitation(id), '复制答题链接') + '</div></section>');
  wireCopy();
  const refresh = app.querySelector('#refresh');
  refresh.addEventListener('click', async () => {
    refresh.disabled = true;
    try { await results(id); }
    catch (failure) { app.querySelector('.error').textContent = failure.message; }
    finally { refresh.disabled = false; }
  });
}

try {
  if (params.has('results')) await results(params.get('results'));
  else if (params.has('quiz')) await play(params.get('quiz'));
  else if (params.has('mine')) mine();
  else {
    home();
    if (location.hash === '#editor') document.querySelector('#editor').scrollIntoView();
  }
} catch (failure) {
  show('<section class="narrow"><div class="card"><h1>暂时无法打开</h1><p class="error">' + escape(failure.message) +
    '</p><a class="button" href="/">返回首页</a></div></section>');
}
