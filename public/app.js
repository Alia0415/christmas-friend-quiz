const app = document.querySelector('#app');
const letters = ['A', 'B', 'C', 'D'];
const examples = [
  ['我最喜欢的颜色是什么？', ['蓝色', '红色', '绿色', '紫色']],
  ['我的星座属于哪一组？', ['白羊座、狮子座、射手座', '金牛座、处女座、摩羯座', '双子座、天秤座、水瓶座', '巨蟹座、天蝎座、双鱼座']],
  ['这四种菜系里，我最爱吃哪一种？', ['川菜', '粤菜', '湘菜', '江浙菜']],
  ['谈恋爱时，我最看重什么？', ['彼此信任', '遇事愿意沟通', '日常陪伴', '尊重各自的空间']],
  ['周末有空，我最想做什么？', ['在家睡到自然醒', '去户外走走', '和朋友聚一聚', '找家新店吃饭']],
  ['这几种饮品里，我最常点哪一种？', ['奶茶', '咖啡', '果汁', '气泡水']],
  ['我最喜欢哪个季节？', ['春天', '夏天', '秋天', '冬天']],
  ['如果突然放三天假，我最想去哪儿？', ['海边', '山里', '没去过的城市', '家里']],
  ['我最爱看哪一类电影？', ['喜剧', '爱情片', '悬疑片', '科幻片']],
  ['心情不好的时候，我通常会怎么做？', ['找朋友聊聊', '听歌散步', '吃点喜欢的东西', '自己安静一会儿']],
  ['收到什么样的礼物，我会最开心？', ['亲手写的信', '我一直想买的东西', '一起出游的计划', '有共同回忆的小物件']],
  ['出门旅行前，我通常怎么做计划？', ['提前排好每天的行程', '只订交通和住宿', '列几个想去的地方', '到了再决定']],
];
const exampleOptions = examples.map(([prompt], i) => '<option value="' + i + '">' + prompt + '</option>').join('');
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

function jingleBells(context) {
  const beat = 0.42;
  const melody = [
    [64,1],[64,1],[64,2], [64,1],[64,1],[64,2],
    [64,1],[67,1],[60,1.5],[62,.5],[64,4],
    [65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],
    [64,1],[62,1],[62,1],[64,1],[62,2],[67,2],
    [64,1],[64,1],[64,2], [64,1],[64,1],[64,2],
    [64,1],[67,1],[60,1.5],[62,.5],[64,4],
    [65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],
    [67,1],[67,1],[65,1],[62,1],[60,3],
  ];
  const sampleRate = 22050;
  const duration = melody.reduce((sum, [, beats]) => sum + beats * beat, 1.1);
  const buffer = context.createBuffer(1, Math.ceil(duration * sampleRate), sampleRate);
  const samples = buffer.getChannelData(0);
  let start = 0;
  for (const [note, beats] of melody) {
    const frequency = 440 * 2 ** ((note - 69) / 12);
    const offset = Math.round(start * sampleRate);
    const length = Math.min(Math.round((beats * beat + 0.25) * sampleRate), samples.length - offset);
    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      const phase = 2 * Math.PI * frequency * t;
      const envelope = Math.min(t / 0.02, (length - i) / (0.04 * sampleRate), 1) * Math.exp(-5 * t);
      samples[offset + i] += 0.065 * envelope *
        (Math.sin(phase) + 0.27 * Math.sin(phase * 2) + 0.12 * Math.sin(phase * 3.02));
    }
    start += beats * beat;
  }
  return buffer;
}

function wireMusic() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const button = document.querySelector('.music-toggle');
  let context;
  let buffer;
  let source;
  button.hidden = false;

  function display(playing) {
    button.setAttribute('aria-pressed', String(playing));
    button.lastChild.textContent = playing ? ' 音乐开' : ' 音乐关';
  }

  async function start() {
    if (source || button.disabled) return;
    button.disabled = true;
    try {
      context ||= new Audio();
      if (context.state !== 'running') await context.resume();
      buffer ||= jingleBells(context);
      source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(context.destination);
      source.start();
      display(true);
    } catch {
      source = undefined;
      display(false);
    } finally {
      button.disabled = false;
    }
  }

  button.addEventListener('click', () => {
    if (source) {
      source.stop();
      source.disconnect();
      source = undefined;
      save('christmas-music', false);
      display(false);
    } else {
      save('christmas-music', true);
      void start();
    }
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('a[href="#editor"], button[type="submit"]') &&
        read('christmas-music', true)) void start();
  }, { capture: true });
}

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
  window.scrollTo({ top: 0, behavior: 'instant' });
  const heading = app.querySelector('.prompt') || app.querySelector('h1');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function starTrack(index) {
  return '<p class="level-label">第 ' + (index + 1) + ' / 10 关</p><div class="star-track" aria-hidden="true">' +
    Array.from({ length: 10 }, (_, i) => '<span class="' + (i < index ? 'lit' : i === index ? 'current' : '') + '">' +
      (i <= index ? '✦' : '✧') + '</span>').join('') + '</div>';
}

function editorQuestion(index, question = {}) {
  const n = index + 1;
  const isChoice = index < 8;
  return '<fieldset hidden class="card editor-question game-card"><legend>' + (isChoice ? '四选一' : '填空题') + '</legend>' +
    (isChoice ? '<div class="example-picker"><select data-example aria-label="第 ' + n + ' 题的示例题">' +
      '<option value="">选择示例题</option>' + exampleOptions + '</select>' +
      '<button class="button secondary" type="button" data-apply-example="' + n + '" disabled>填入此题</button></div>' : '') +
    '<label class="field">题目<input required maxlength="160" name="q' + n + '" value="' + escape(question.prompt) + '" placeholder="写下这个问题"></label>' +
    (isChoice
      ? '<p class="hint">填写四个选项，再点选正确答案的字母。</p><div class="choices options">' + letters.map((letter, i) =>
        '<div class="option"><input required type="radio" name="key' + n + '" value="' + i + '" aria-label="选项 ' + letter + ' 为正确答案"' +
        (i === question.answer ? ' checked' : '') + '><span aria-hidden="true">' + letter + '</span><input required maxlength="80" name="q' + n + 'o' + i +
        '" aria-label="选项 ' + letter + '" placeholder="选项 ' + letter + '" value="' + escape(question.options?.[i]) + '"></div>').join('') + '</div>'
      : '<label class="field options">参考答案<input required maxlength="100" name="key' + n + '" value="' + escape(question.answer) +
        '" placeholder="输入正确答案"></label><p class="hint">自动判分时忽略大小写、首尾空格及全角半角差异。</p>') + '</fieldset>';
}

function wireExamples(form, saveDraft) {
  form.querySelectorAll('.example-picker').forEach((picker) => {
    const select = picker.querySelector('select');
    const button = picker.querySelector('button');
    const n = button.dataset.applyExample;
    select.addEventListener('change', () => { button.disabled = select.value === ''; });
    button.addEventListener('click', () => {
      if (select.value === '') return;
      const [prompt, options] = examples[Number(select.value)];
      const input = form.elements.namedItem('q' + n);
      const optionInputs = options.map((_, i) => form.elements.namedItem('q' + n + 'o' + i));
      if ([input, ...optionInputs].some((field) => field.value.trim()) &&
          !window.confirm('用这道示例题替换第 ' + n + ' 题的题目和选项？')) return;
      input.value = prompt;
      optionInputs.forEach((field, i) => { field.value = options[i]; });
      for (const radio of form.elements.namedItem('key' + n)) radio.checked = false;
      select.value = '';
      button.disabled = true;
      saveDraft();
      input.focus();
    });
  });
}

function draftFrom(fields) {
  return {
    title: '你有多懂我？',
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
  show('<section class="hero"><div class="hero-copy"><p class="eyebrow">平安夜，来测测默契</p><h1>圣诞默契局</h1>' +
    '<p>出十道题，看看谁最懂你。</p><a class="button" href="#editor">开始出题 <span aria-hidden="true">→</span></a></div></section>' +
    '<section class="editor game-shell" id="editor" hidden><header class="game-top"><h1 tabindex="-1">布置默契挑战</h1><div id="editor-progress"></div></header>' +
    '<form novalidate><div class="card game-card" id="editor-setup"><label class="field">你的昵称<input name="author" maxlength="24" required placeholder="朋友怎么称呼你？" value="' + escape(draft.author) +
    '"></label></div>' + Array.from({ length: 10 }, (_, i) => editorQuestion(i, draft.questions?.[i])).join('') +
    errorSlot + '<div class="actions game-actions"><button class="button secondary" type="button" id="editor-back" hidden>上一关</button>' +
    '<button class="button" type="submit">开始布置</button></div></form></section>');
  const editor = app.querySelector('#editor');
  const hero = app.querySelector('.hero');
  const progress = editor.querySelector('#editor-progress');
  const form = app.querySelector('form');
  const panels = [form.querySelector('#editor-setup'), ...form.querySelectorAll('.editor-question')];
  const back = form.querySelector('#editor-back');
  const next = form.querySelector('[type=submit]');
  let current = Number.isInteger(draft.step) && draft.step >= 0 && draft.step < panels.length ? draft.step : 0;
  const saveDraft = () => save('christmas-draft', { ...draftFrom(new FormData(form)), step: current });

  function go(index) {
    current = index;
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    progress.innerHTML = index ? starTrack(index - 1) : '<p class="muted">8 道四选一 · 2 道填空</p>';
    back.hidden = index === 0;
    back.textContent = index === 1 ? '返回设置' : '上一关';
    next.textContent = index === 10 ? '生成邀请链接 ✦' : index ? '下一关 →' : '开始布置 →';
    form.querySelector('.error').textContent = '';
    saveDraft();
    window.scrollTo({ top: 0, behavior: 'instant' });
    editor.querySelector('h1').focus({ preventScroll: true });
  }

  function openEditor() {
    const editing = location.hash === '#editor';
    hero.hidden = editing;
    editor.hidden = !editing;
    if (editing) go(current);
  }

  window.addEventListener('hashchange', () => {
    if (editor.isConnected) openEditor();
  });
  openEditor();
  back.addEventListener('click', () => { if (!next.disabled) go(current - 1); });
  form.addEventListener('input', saveDraft);
  wireExamples(form, saveDraft);
  wireForm(form, async (fields) => {
    const data = draftFrom(fields);
    function validate(index) {
      const invalid = [...panels[index].querySelectorAll('input')].find((input) =>
        !input.validity.valid || (input.type !== 'radio' && !input.value.trim()));
      if (invalid) {
        if (current !== index) go(index);
        invalid.focus();
        if (invalid.type === 'radio') throw new Error('请选择这道题的正确答案。');
        if (invalid.validity.valid) throw new Error('请填写完整内容。');
        invalid.reportValidity();
        return false;
      }
      const options = data.questions[index - 1]?.options;
      if (options?.length && new Set(options.map((option) =>
        option.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase())).size !== 4) {
        if (current !== index) go(index);
        throw new Error('四个选项需要各不相同。');
      }
      return true;
    }
    if (!validate(current)) return;
    if (current < 10) return go(current + 1);
    for (let index = 0; index < current; index++) {
      if (!validate(index)) return;
    }
    const quiz = await api('', { body: data });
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
    show('<section class="narrow game-shell"><div class="card quiz-heading' + (question ? ' compact' : '') + '"><p>' +
      (question ? '' : escape(quiz.author) + ' 邀请你来答题') + '</p><h1>' +
      escape(quiz.title) + '</h1></div>' + (question ? starTrack(index) : '') + '<form class="card game-card">' +
      (question
        ? '<h2 class="prompt" id="prompt">' + escape(question.prompt) + '</h2>' +
          (choices ? '<div class="play-choices" role="group" aria-labelledby="prompt">' + question.options.map((option, i) =>
            '<label class="answer-option"><input required type="radio" name="answer" value="' + i + '"' + (state.answers[index] === i ? ' checked' : '') +
            '><strong>' + letters[i] + '</strong><span>' + escape(option) + '</span></label>').join('') + '</div>'
            : '<input required maxlength="100" aria-labelledby="prompt" name="answer" placeholder="输入你的答案" value="' + escape(state.answers[index]) + '">')
        : '<label class="field">你的昵称<input required maxlength="24" name="name" placeholder="让出题人知道是你" value="' + escape(state.name) +
          '"></label><p class="hint">共 10 道题，提交后就能看到默契分数。</p>') +
      errorSlot + '<div class="actions game-actions">' + (index >= 0 ? '<button class="button secondary" type="button" id="back">返回</button>' : '') +
      '<button class="button" type="submit">' + (final ? '揭晓分数 ✦' : question ? '下一关 →' : '开始挑战 →') + '</button></div></form></section>');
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
  show('<section class="narrow game-shell"><h1>挑战完成</h1><div class="card score-card game-card">' +
    '<div class="celebration" aria-hidden="true"><span>✧</span><span>✦</span><span>✧</span></div><h2 class="break">' + escape(quiz.title) +
    '</h2><p class="big-score">' + result.score + '<span> / 10</span></p><p>你答对了 ' + result.score +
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
  wireMusic();
  if (params.has('results')) await results(params.get('results'));
  else if (params.has('quiz')) await play(params.get('quiz'));
  else if (params.has('mine')) mine();
  else home();
} catch (failure) {
  show('<section class="narrow"><div class="card"><h1>暂时无法打开</h1><p class="error">' + escape(failure.message) +
    '</p><a class="button" href="/">返回首页</a></div></section>');
}
