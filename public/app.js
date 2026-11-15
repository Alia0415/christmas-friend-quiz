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
  ['吃火锅时，我会先点哪样？', ['肥牛卷', '虾滑', '毛肚', '土豆片']],
  ['这几种水果里，我最爱哪一种？', ['草莓', '芒果', '西瓜', '葡萄']],
  ['我最想吃哪种甜点？', ['提拉米苏', '芝士蛋糕', '冰淇淋', '蛋挞']],
  ['点奶茶时，我通常选几分糖？', ['无糖', '三分糖', '半糖', '全糖']],
  ['吃夜宵时，我更想点什么？', ['烧烤', '泡面', '炸鸡', '粥']],
  ['我最能接受哪种辣度？', ['完全不辣', '微辣', '中辣', '特辣']],
  ['我最喜欢哪种早餐？', ['豆浆油条', '面包咖啡', '包子和粥', '一碗面']],
  ['向朋友推荐聚餐地点时，我会选哪里？', ['火锅店', '日料店', '家常菜馆', '西餐厅']],
  ['我更喜欢在哪个时间段做事？', ['清早', '上午', '下午', '深夜']],
  ['放假的第一天，我通常先做什么？', ['补觉', '收拾房间', '约朋友出门', '打开游戏']],
  ['我更喜欢什么天气？', ['晴天', '阴天', '雨天', '雪天']],
  ['出门时，我最容易忘带哪样东西？', ['钥匙', '耳机', '雨伞', '充电宝']],
  ['我最常用哪种方式联系朋友？', ['发文字', '发语音', '直接打电话', '分享表情包']],
  ['下雨时，我最想做什么？', ['窝在家看剧', '听雨发呆', '去咖啡店坐坐', '撑伞出去散步']],
  ['平时我最常穿哪种风格？', ['简约休闲', '运动风', '复古风', '偏正式']],
  ['我更习惯用什么记录生活？', ['拍照片', '录视频', '写日记', '收藏小票或纪念品']],
  ['我最喜欢听哪类音乐？', ['流行', '摇滚', '民谣', '纯音乐']],
  ['我最想学会演奏哪种乐器？', ['钢琴', '吉他', '架子鼓', '小提琴']],
  ['我和朋友一起玩游戏时，更喜欢哪一类？', ['合作闯关', '竞技对战', '解谜推理', '派对小游戏']],
  ['我更喜欢哪种运动？', ['跑步', '游泳', '打球', '骑行']],
  ['旅行时，我最想拍下什么？', ['山川风景', '街头小店', '当地美食', '同行好友']],
  ['坐火车时，我更喜欢哪个位置？', ['靠窗', '靠过道', '坐朋友旁边', '安静人少的位置']],
  ['逛到一家书店时，我最先看哪一区？', ['小说', '漫画', '旅行随笔', '艺术与设计']],
  ['我最想养哪种宠物？', ['猫', '狗', '兔子', '鹦鹉']],
  ['我希望怎么过生日？', ['和家人吃饭', '和好友聚会', '给自己安排一天', '出去旅行']],
  ['我最期待的圣诞活动是什么？', ['交换礼物', '看圣诞灯饰', '和朋友吃饭', '在家看电影']],
  ['如果能去看一场现场演出，我会选什么？', ['演唱会', '音乐剧', '脱口秀', '交响音乐会']],
  ['面对一道难题，我通常先做什么？', ['自己想一会儿', '查资料', '问朋友', '先放一放']],
  ['朋友压力很大时，我通常会怎么陪他？', ['听他聊聊', '帮他想办法', '约他出门散心', '发消息问候']],
  ['我更喜欢哪种聚会？', ['两三人的小聚', '热闹的大聚会', '一起做饭', '一起玩桌游']],
  ['和朋友意见不同时，我通常会怎么做？', ['当面聊清楚', '先冷静一下', '写消息表达', '各自保留看法']],
  ['别人夸我什么时，我最开心？', ['有趣', '靠谱', '有想法', '很体贴']],
  ['我最理想的约会是什么样？', ['散步聊天', '去看展览', '一起下厨', '去游乐园']],
  ['我更喜欢对方用什么方式表达喜欢？', ['直接说出来', '抽时间陪伴', '准备小惊喜', '记住我随口说的小事']],
  ['我会选什么能力当作超能力？', ['瞬间移动', '隐身', '暂停时间', '听懂动物说话']],
  ['如果能开一家小店，我会开什么？', ['咖啡店', '书店', '花店', '甜品店']],
  ['休息时，我最想关掉哪种通知？', ['工作消息', '群聊消息', '购物推送', '社交动态']],
  ['如果能给自己多一个小时，我会用来做什么？', ['睡觉', '读书', '运动', '做喜欢的小项目']],
  ['除了流行，我最喜欢听哪类音乐？', ['摇滚', '民谣', '纯音乐', '爵士']],
  ['我喜欢哪种电影结局？', ['Happy Ending', 'Bad Ending', '开放式结局', '反转结局']],
  ['我最讨厌以下哪种行为？', ['跟别人聊天的时候一直讲自己', '约好了又临时放鸽子', '把别人的私事到处说', '说话时老打断别人']],
  ['以下哪个项目我没有学过？', ['书法', '围棋', '绘画', '游泳']],
  ['朋友惹我生气的时候，我第一时间如何处理？', ['保持沉默，自我消化', '当场说清楚', '先离开现场缓一下', '找信任的人聊聊']],
  ['听到一首特别喜欢的歌，我通常会怎么做？', ['单曲循环', '发给朋友', '收藏到歌单', '去找歌手的其他作品']],
  ['看到精彩的电影，我最容易记住什么？', ['一句台词', '一段配乐', '一个镜头', '一个角色']],
  ['我希望朋友怎么提醒我迟到了？', ['直接发消息', '打电话', '发个表情包', '见面再说']],
  ['出门逛街时，我最容易在哪儿停下来？', ['花店', '文具店', '二手店', '面包店']],
  ['小时候的课间，我最喜欢做什么？', ['和同学聊天', '去操场玩', '留在教室看书', '去小卖部买零食']],
  ['如果要收藏一种旅行纪念品，我会选什么？', ['冰箱贴', '明信片', '车票', '当地的手工艺品']],
  ['我最想住在哪样的房子里？', ['带院子的小屋', '能看城市夜景的公寓', '靠海的房子', '山间木屋']],
  ['忙完一天回到家，我最想先做什么？', ['换上舒服的衣服', '洗个热水澡', '躺一会儿', '吃点东西']],
  ['在陌生的聚会上，我通常怎么做？', ['主动找人聊天', '先和熟人待在一起', '观察一会儿再加入', '找件事帮忙']],
  ['我更喜欢什么样的惊喜？', ['突然收到一封信', '久未见的好友来访', '被带去一个新地方', '发现有人记得我的小愿望']],
  ['朋友来我家做客，我最想和他们做什么？', ['一起做饭', '翻看以前的照片', '看一部电影', '玩桌游']],
  ['临时改了行程，我通常是什么反应？', ['马上找新安排', '先问清为什么', '随遇而安', '想自己安静一会儿']],
  ['一段友谊里，我最容易被哪件小事打动？', ['忙时也记得问候', '需要帮忙时主动出现', '记得我不吃什么', '愿意认真听我说话']],
  ['下第一场雪时，我最想做什么？', ['出门踩雪', '在窗边拍照', '堆个雪人', '窝在屋里喝热饮']],
  ['我想给未来的自己寄什么？', ['一封手写信', '一张现在的合照', '一份愿望清单', '一段录音']],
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
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};
const invitation = (id) => location.origin + '/?quiz=' + encodeURIComponent(id);
const dashboard = (id, secret) => location.origin + '/?results=' + encodeURIComponent(id) + '#' + encodeURIComponent(secret);
const errorSlot = '<p class="error" role="alert"></p>';

function rememberQuiz(quiz) {
  const quizzes = read('christmas-mine', []);
  if (quizzes.some(({ id, secret }) => id === quiz.id && secret === quiz.secret)) return true;
  return save('christmas-mine', [quiz, ...quizzes.filter(({ id }) => id !== quiz.id)]);
}

function addSnow() {
  const snowfall = document.querySelector('.snowfall');
  const count = window.matchMedia('(max-width: 650px)').matches ? 28 : 52;
  const flakes = document.createDocumentFragment();
  for (let index = 0; index < count; index++) {
    const flake = document.createElement('span');
    const depth = Math.random();
    const duration = 20 - depth * 10;
    flake.className = 'snowflake';
    flake.style.setProperty('--left', Math.random() * 100 + '%');
    flake.style.setProperty('--size', 1 + depth * 2.8 + 'px');
    flake.style.setProperty('--opacity', 0.16 + depth * 0.44);
    flake.style.setProperty('--duration', duration + 's');
    flake.style.setProperty('--delay', -Math.random() * duration + 's');
    flake.style.setProperty('--drift', 14 + depth * 48 + 'px');
    flakes.append(flake);
  }
  snowfall.append(flakes);
}

function wireMusic() {
  const music = document.querySelector('#background-music');
  const button = document.querySelector('.music-toggle');
  button.hidden = false;

  function display(playing, label) {
    button.setAttribute('aria-pressed', String(playing));
    button.lastChild.textContent = ' ' + label;
  }

  function start() {
    if (!music.paused) return;
    if (music.error) music.load();
    display(false, '载入音乐');
    void music.play().catch((error) => {
      if (error.name === 'NotAllowedError') display(false, '播放音乐');
      else if (error.name !== 'AbortError') display(false, '重试音乐');
    });
  }

  function startAfterInteraction(event) {
    if (!button.contains(event.target) && read('christmas-music', true)) start();
  }

  music.addEventListener('playing', () => {
    display(true, '暂停音乐');
    document.removeEventListener('click', startAfterInteraction);
    document.removeEventListener('keydown', startAfterInteraction);
  });
  music.addEventListener('pause', () => display(false, '播放音乐'));
  music.addEventListener('error', () => display(false, '重试音乐'));
  button.addEventListener('click', () => {
    const enable = music.paused;
    save('christmas-music', enable);
    if (enable) start();
    else music.pause();
  });
  if (read('christmas-music', true)) {
    document.addEventListener('click', startAfterInteraction);
    document.addEventListener('keydown', startAfterInteraction);
    start();
  }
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
  const options = typeof question.answer === 'string' ? [question.answer] : question.options;
  return '<fieldset hidden class="card editor-question game-card"><legend>四选一</legend>' +
    '<label class="field example-picker">示例题<select data-example="' + n + '">' +
      '<option value="">选择后填入题目和四个选项</option>' + exampleOptions + '</select></label>' +
    '<label class="field">题目<input required maxlength="160" name="q' + n + '" value="' + escape(question.prompt) + '" placeholder="写下这个问题"></label>' +
    '<p class="hint">填写四个选项，再点选正确答案的字母。</p><div class="choices options">' + letters.map((letter, i) =>
        '<div class="option"><input required type="radio" name="key' + n + '" value="' + i + '" aria-label="选项 ' + letter + ' 为正确答案"' +
        (i === question.answer ? ' checked' : '') + '><span aria-hidden="true">' + letter + '</span><input required maxlength="80" name="q' + n + 'o' + i +
        '" aria-label="选项 ' + letter + '" placeholder="选项 ' + letter + '" value="' + escape(options?.[i]) + '"></div>').join('') +
    '</div></fieldset>';
}

function questionKey(prompt) {
  const compact = prompt.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
  return compact.replace(/[?!.。]+$/, '') || compact;
}

function updateExamples(select, questions, index) {
  if (!select) return;
  const keys = questions.map(({ prompt }) => questionKey(prompt));
  for (const option of select.options) {
    if (option.value === '') continue;
    const [prompt] = examples[Number(option.value)];
    const key = questionKey(prompt);
    const usedAt = keys.findIndex((other, i) => i !== index && other === key);
    option.disabled = usedAt >= 0;
    option.textContent = usedAt < 0 ? prompt : prompt + '（第 ' + (usedAt + 1) + ' 题已用）';
  }
}

function wireExamples(form, saveDraft) {
  form.querySelectorAll('[data-example]').forEach((select) => {
    const n = select.dataset.example;
    select.addEventListener('change', () => {
      if (select.value === '') return;
      const [prompt, options] = examples[Number(select.value)];
      select.value = '';
      const input = form.elements.namedItem('q' + n);
      const optionInputs = options.map((_, i) => form.elements.namedItem('q' + n + 'o' + i));
      input.value = prompt;
      optionInputs.forEach((field, i) => { field.value = options[i]; });
      for (const radio of form.elements.namedItem('key' + n)) radio.checked = false;
      saveDraft();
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
        options: letters.map((_, i) => fields.get('q' + n + 'o' + i)),
        answer: key === null ? null : Number(key),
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
  const saveDraft = ({ target } = {}) => {
    const data = draftFrom(new FormData(form));
    save('christmas-draft', { ...data, step: current });
    if (!target || target.name === 'q' + current) {
      updateExamples(form.querySelector('[data-example="' + current + '"]'), data.questions, current - 1);
    }
  };

  function go(index) {
    current = index;
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    progress.innerHTML = index ? starTrack(index - 1) : '<p class="muted">10 道四选一 · ' + examples.length + ' 道示例题可选</p>';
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
      const question = data.questions[index - 1];
      const key = question && questionKey(question.prompt);
      const repeatedAt = key ? data.questions.findIndex((other, i) =>
        i !== index - 1 && questionKey(other.prompt) === key) : -1;
      if (repeatedAt >= 0) {
        if (current !== index) go(index);
        form.elements.namedItem('q' + index).focus();
        throw new Error('这道题和第 ' + (repeatedAt + 1) + ' 题重复了，请换一道。');
      }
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
      const options = question?.options;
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

const qrPanel = '<div class="invitation-qr"><img hidden width="280" height="350" alt="圣诞邀请卡，扫码打开好友答题页">' +
  '<p class="hint" role="status"></p><div class="actions" hidden>' +
  '<button class="button secondary" type="button" data-share-qr hidden>分享二维码</button>' +
  '<a class="button secondary" download="圣诞默契局-邀请卡.png">保存二维码</a></div></div>';

async function drawInvitationCard(qr, author) {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1125;
  const context = canvas.getContext('2d');
  context.fillStyle = '#12392d';
  context.fillRect(0, 0, canvas.width, canvas.height);
  const art = new Image();
  art.src = '/invite-art.jpg';
  try {
    await art.decode();
    context.drawImage(art, 0, 0, canvas.width, canvas.height);
  } catch {
    // Keep the card available when the illustration cannot load.
  }

  context.strokeStyle = '#c5a773';
  context.lineWidth = 2;
  context.strokeRect(30, 30, 840, 1065);
  context.strokeStyle = '#c5a77366';
  context.strokeRect(39, 39, 822, 1047);
  context.textAlign = 'center';
  context.fillStyle = '#edcb8b';
  context.font = '26px Georgia, serif';
  context.fillText('✦', 450, 85);
  context.fillStyle = '#fff2d9';
  context.font = 'bold 60px "Songti SC", SimSun, serif';
  context.fillText('圣诞默契局', 450, 145);
  context.fillStyle = '#f5d89e';
  context.font = '28px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText(author ? author + ' 邀请你来挑战' : '好友默契挑战', 450, 184, 730);

  const count = qr.getModuleCount();
  const margin = 4;
  const scale = Math.floor(300 / (count + 2 * margin));
  const size = (count + 2 * margin) * scale;
  const left = Math.floor((canvas.width - size) / 2);
  const top = 710;
  context.fillStyle = '#fff';
  context.fillRect(left, top, size, size);
  context.fillStyle = '#000';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.isDark(row, col)) context.fillRect(left + (col + margin) * scale, top + (row + margin) * scale, scale, scale);
    }
  }
  context.fillStyle = '#fff2d9';
  context.font = '30px "PingFang SC", "Microsoft YaHei", sans-serif';
  context.fillText('扫码开始挑战', 450, 1045);
  return canvas;
}

async function showInvitationQR(id, author) {
  const panel = app.querySelector('.invitation-qr');
  const status = panel.querySelector('[role="status"]');
  status.textContent = '正在生成二维码…';
  try {
    const { default: qrcode } = await import('/qrcode.mjs');
    const qr = qrcode(0, 'M');
    qr.addData(invitation(id));
    qr.make();
    const canvas = await drawInvitationCard(qr, author);
    const url = canvas.toDataURL('image/png');
    const image = panel.querySelector('img');
    const download = panel.querySelector('a');
    image.src = download.href = url;
    image.hidden = false;
    status.textContent = '好友扫码即可答题。也可以长按二维码保存。';
    panel.querySelector('.actions').hidden = false;

    if (navigator.canShare && navigator.share) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const files = [new File([blob], download.download, { type: 'image/png' })];
        if (!navigator.canShare({ files })) return;
        const share = panel.querySelector('[data-share-qr]');
        share.hidden = false;
        share.addEventListener('click', async () => {
          try { await navigator.share({ files }); }
          catch (error) {
            if (error.name !== 'AbortError') status.textContent = '请保存二维码图片后转发。';
          }
        });
      }, 'image/png');
    }
  } catch {
    status.textContent = '二维码生成失败，可以复制答题链接分享。';
  }
}

function published(quiz) {
  const remembered = rememberQuiz(quiz);
  show('<section class="narrow"><h1>问卷已发布</h1><div class="card"><h2>保存你的成绩入口</h2>' +
    linkField('出题人专属链接', dashboard(quiz.id, quiz.secret), '复制成绩链接') +
    '<p class="hint">' + (remembered ? '已加入当前浏览器的「我的问卷」。' : '当前浏览器无法保存到「我的问卷」。') +
    ' 请自己留存这条链接，换设备后也能查看成绩。</p><a class="button secondary" href="' +
    escape(dashboard(quiz.id, quiz.secret)) + '">查看成绩</a></div><div class="card"><h2>邀请好友答题</h2>' +
    linkField('发给好友的答题链接', invitation(quiz.id), '复制答题链接') + qrPanel + '</div></section>');
  wireCopy();
  void showInvitationQR(quiz.id, quiz.author);
}

function mine() {
  const quizzes = read('christmas-mine', []);
  show('<section class="narrow"><h1>我的问卷</h1>' + (quizzes.length
    ? quizzes.map((quiz) => '<article class="card"><h3 class="break">' + escape(quiz.title) + '</h3><div class="actions"><a class="button" href="' +
      escape(dashboard(quiz.id, quiz.secret)) + '">查看成绩</a><a class="button secondary" href="' + escape(invitation(quiz.id)) + '">打开答题页</a></div></article>').join('')
    : '<div class="card"><p>当前浏览器还没有保存的问卷。</p><div class="actions"><a class="button" href="/#editor">创建问卷</a></div></div>') +
    '<form class="card"><h2>找回已发布的问卷</h2><label class="field">出题人专属链接' +
    '<input type="url" name="management" required placeholder="粘贴发布时复制的成绩链接"></label>' +
    '<p class="hint">换手机或换浏览器后，可以用完整的出题人专属链接找回问卷。</p>' + errorSlot +
    '<div class="actions"><button class="button secondary" type="submit">找回并查看成绩</button></div></form></section>');
  wireForm(app.querySelector('form'), (fields) => {
    const link = new URL(fields.get('management').trim());
    const id = link.searchParams.get('results');
    const secret = link.hash.slice(1);
    const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
    if (link.origin !== location.origin || !uuid.test(id ?? '') || !uuid.test(secret)) {
      throw new Error('请粘贴当前网站的完整出题人专属链接。');
    }
    location.assign(dashboard(id, secret));
  });
}

async function play(id) {
  const quiz = await api('/' + encodeURIComponent(id));
  const storageKey = 'christmas-play-' + id;
  const previous = read(storageKey, {});
  const state = { name: '', answers: [], ...previous };
  if (state.result) return completed(quiz, state.result, id, state.attempt);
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
          '"></label><p class="hint">提交后，昵称和正确率会显示在本次挑战的排行榜上。</p>') +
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
        await playResultReveal();
        completed(quiz, state.result, id, state.attempt);
      } else step(index + 1);
    });
  }
  step(-1);
}

async function playResultReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const duration = 3400;
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return;
  dialog.className = 'result-reveal';
  dialog.setAttribute('aria-labelledby', 'reveal-title');
  dialog.style.setProperty('--reveal-duration', duration + 'ms');
  dialog.innerHTML = '<div class="reveal-scene" aria-hidden="true"><div class="reveal-frame">' +
    '<img src="/winter-tree.jpg" alt=""><span class="reveal-star"></span></div>' +
    '<div class="reveal-bokeh"></div><div class="reveal-grain"></div></div>' +
    '<div class="reveal-caption"><h2 id="reveal-title">点亮你们的默契</h2>' +
    '<div class="reveal-progress" aria-hidden="true"></div></div>' +
    '<form method="dialog"><button class="reveal-skip" autofocus>跳过动画 <span aria-hidden="true">→</span></button></form>';
  document.body.append(dialog);
  try {
    dialog.showModal();
    await new Promise((resolve) => {
      const timer = window.setTimeout(() => dialog.close(), duration);
      dialog.addEventListener('close', () => {
        window.clearTimeout(timer);
        resolve();
      }, { once: true });
    });
  } finally {
    dialog.remove();
  }
}

function ranked(entries, total) {
  let rank = 0;
  return entries.map((entry, index) => {
    if (!index || entry.score !== entries[index - 1].score) rank = index + 1;
    return { ...entry, rank, accuracy: Math.round(entry.score / total * 100) };
  });
}

function completed(quiz, result, id, attempt) {
  show('<section class="narrow game-shell"><h1>挑战完成</h1><div class="card score-card game-card">' +
    '<div class="celebration" aria-hidden="true"><span>✧</span><span>✦</span><span>✧</span></div><h2 class="break">' + escape(quiz.title) +
    '</h2><p class="big-score">' + result.score + '<span> / 10</span></p><p>你答对了 ' + result.score +
    ' 道题，正确率 ' + Math.round(result.score / quiz.questions.length * 100) + '%。</p><div class="result-marks">' + result.marks.map((correct, i) =>
      '<span class="mark' + (correct ? '' : ' wrong') + '">第 ' + (i + 1) + ' 题 ' + (correct ? '✓' : '×') + '</span>').join('') +
    '</div></div>' + (attempt ? '<section class="card"><h2>正确答案</h2><div id="answer-review" aria-live="polite">正在加载答案…</div></section>' +
      '<section class="card"><h2>默契排行榜</h2><div id="leaderboard" aria-live="polite"></div>' +
      '<button class="button secondary" type="button" id="refresh-board">刷新排名</button></section>' : '') +
    '<a class="button" href="/#editor">我也来出题</a></section>');
  if (!attempt) return;
  const board = app.querySelector('#leaderboard');
  const reviewBox = app.querySelector('#answer-review');
  const refresh = app.querySelector('#refresh-board');
  async function loadBoard() {
    refresh.disabled = true;
    board.textContent = '正在加载排名…';
    try {
      const { entries, total, review } = await api('/' + encodeURIComponent(id) + '/leaderboard', { body: { attempt } });
      board.innerHTML = '<ul class="leaderboard">' + ranked(entries, total).map((item) =>
        '<li><strong>第 ' + item.rank + ' 名</strong><span>' + escape(item.name) + '</span><strong>' + item.accuracy + '%</strong></li>').join('') + '</ul>';
      reviewBox.innerHTML = '<ol class="review break">' + quiz.questions.map((question, i) =>
        '<li><strong>' + escape(question.prompt) + '</strong><br><span class="mark' + (review.marks[i] ? '' : ' wrong') + '">' +
        (review.marks[i] ? '答对' : '答错') + '</span> 你的答案：' + escape(answerText(question, review.answers[i])) +
        '<br>正确答案：<strong>' + escape(answerText(question, review.correctAnswers[i])) + '</strong></li>').join('') + '</ol>';
    } catch (failure) {
      board.textContent = failure.message;
      if (!reviewBox.querySelector('ol')) reviewBox.textContent = '答案暂时无法加载，请点「刷新排名」重试。';
    } finally {
      refresh.disabled = false;
    }
  }
  refresh.addEventListener('click', loadBoard);
  void loadBoard();
}

function answerText(question, answer) {
  return question.options.length ? question.options[answer] : answer;
}

async function results(id) {
  const secret = location.hash.slice(1) || read('christmas-mine', []).find((item) => item.id === id)?.secret;
  const quiz = await api('/' + encodeURIComponent(id) + '/results', { secret });
  const remembered = rememberQuiz({ id, secret, title: quiz.title, author: quiz.author });
  show('<section class="narrow"><h1>好友答题情况</h1><div class="card"><h2 class="break">' + escape(quiz.title) +
    '</h2><p class="muted">已有 ' + quiz.submissions.length + ' 人次提交</p>' +
    (remembered ? '' : '<p class="hint">当前浏览器无法保存到「我的问卷」，请留存出题人专属链接。</p>') +
    '<div class="actions"><button class="button" type="button" id="refresh">刷新成绩</button></div>' +
    errorSlot + '</div><div class="card"><h2>默契排行榜</h2>' + (quiz.submissions.length
      ? ranked(quiz.submissions, quiz.questions.length).map((item) => '<details class="result-row"><summary>第 ' + item.rank + ' 名　' +
        escape(item.name) + '　' + item.accuracy + '%　<time>' + new Date(item.created_at).toLocaleString('zh-CN') + '</time></summary><ol class="review">' +
        quiz.questions.map((question, i) => '<li><strong>' + escape(question.prompt) + '</strong><br><span class="mark' +
          (item.marks[i] ? '' : ' wrong') + '">' + (item.marks[i] ? '答对' : '答错') + '</span> 好友填了 ' +
          escape(answerText(question, item.answers[i])) + ' · 参考答案 ' + escape(answerText(question, question.answer)) + '</li>').join('') + '</ol></details>').join('')
      : '<p>还没有好友提交答案。复制邀请链接发给朋友吧。</p>') + '</div><div class="card">' +
    linkField('发给好友的答题链接', invitation(id), '复制答题链接') + qrPanel + '</div></section>');
  wireCopy();
  void showInvitationQR(id, quiz.author);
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
  addSnow();
  if (params.has('results')) await results(params.get('results'));
  else if (params.has('quiz')) await play(params.get('quiz'));
  else if (params.has('mine')) mine();
  else home();
} catch (failure) {
  show('<section class="narrow"><div class="card"><h1>暂时无法打开</h1><p class="error">' + escape(failure.message) +
    '</p><a class="button" href="/">返回首页</a></div></section>');
}
