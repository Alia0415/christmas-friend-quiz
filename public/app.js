import { sfx } from './sfx.js?v=3';
import { drawTreeKeepsakeCard, getTitleInfo, renderOilTreeWidget } from './tree-card.js?v=5';

const app = document.querySelector('#app');
const sparkleLayer = document.querySelector('.sparkle-layer');
const letters = ['A', 'B', 'C', 'D'];

const GIFT_THEMES = [
  { key: 'bakery-win', label: '雪夜姜饼屋', wrap: '肉桂格纹礼盒', prize: '糖霜姜饼屋', prizeImg: '/prizes/cookie-house.png' },
  { key: 'market-car', label: '雪夜旋转木马', wrap: '玫瑰缎带帽盒', prize: '旋转木马摆件', prizeImg: '/prizes/carousel-horse.png' },
  { key: 'bridge-tram', label: '雪桥红电车', wrap: '铜铃星纹长盒', prize: '红色小电车', prizeImg: '/prizes/red-tram.png' },
  { key: 'moon-roof', label: '满月雪顶夜', wrap: '银月星图圆盒', prize: '银月挂饰', prizeImg: '/prizes/moon-charm.png' },
  { key: 'warm-street', label: '暖灯面包街', wrap: '香橙牛皮纸包', prize: '圣诞金铃', prizeImg: '/prizes/gold-bell.png' },
  { key: 'ginger-boy', label: '油画姜饼人', wrap: '初雪绒球礼盒', prize: '糖霜姜饼人', prizeImg: '/oil-gingerbread.png' },
  { key: 'candy-cane', label: '薄荷拐杖糖', wrap: '薄荷糖果礼盒', prize: '冬青拐杖糖', prizeImg: '/oil-candycane.png' },
  { key: 'pine-wreath', label: '雪松圣诞环', wrap: '冬青火漆礼盒', prize: '冬青花环', prizeImg: '/oil-wreath.png' },
  { key: 'brass-lamp', label: '雪夜古铜灯', wrap: '紫绒流苏八角盒', prize: '黄铜提灯', prizeImg: '/oil-lantern.png' },
  { key: 'star-tree', label: '星光圣诞树', wrap: '金星蓝缎礼盒', prize: '星顶圣诞树', prizeImg: '/oil-tree.png' },
];

const HOLLY_SVG =
  '<svg class="holly-sprig" viewBox="0 0 64 52" aria-hidden="true">' +
    '<path d="M12 18 C22 10 34 10 44 16 C35 22 25 26 12 18 Z" fill="#2c6343" stroke="#1b422b" stroke-width="1.4"/>' +
    '<path d="M14 22 C18 33 26 42 36 46 C26 44 16 38 14 22 Z" fill="#3a7953" stroke="#1b422b" stroke-width="1.4"/>' +
    '<path d="M10 18 C22 17 34 19 42 28 C30 28 19 25 10 18 Z" fill="#42855c" stroke="#1b422b" stroke-width="1.2"/>' +
    '<circle cx="15" cy="19" r="5" fill="#c72b35" stroke="#7d141c" stroke-width="1.1"/>' +
    '<circle cx="22" cy="24" r="4.5" fill="#d93842" stroke="#7d141c" stroke-width="1.1"/>' +
    '<circle cx="13" cy="27" r="4.2" fill="#b7212b" stroke="#7d141c" stroke-width="1.1"/>' +
    '<circle cx="13.8" cy="17.5" r="1.4" fill="#ffd9dc" opacity="0.8"/>' +
    '<circle cx="21" cy="22.8" r="1.2" fill="#ffd9dc" opacity="0.8"/>' +
  '</svg>';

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

const pad2 = (n) => String(n).padStart(2, '0');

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

function setScene(name) {
  document.body.dataset.scene = name;
}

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
    const duration = 20 - depth * 9;
    flake.className = 'snowflake';
    flake.style.setProperty('--left', Math.random() * 100 + '%');
    flake.style.setProperty('--size', 1.6 + depth * 3.4 + 'px');
    flake.style.setProperty('--opacity', 0.22 + depth * 0.52);
    flake.style.setProperty('--duration', duration + 's');
    flake.style.setProperty('--delay', -Math.random() * duration + 's');
    flake.style.setProperty('--drift', 14 + depth * 44 + 'px');
    flakes.append(flake);
  }
  snowfall.append(flakes);
}

function burstSparkles(originEl, tone = 'gold') {
  if (!sparkleLayer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = originEl?.getBoundingClientRect?.();
  const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const cy = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.42;
  const glyphs = tone === 'gold' ? ['✦', '✧', '★', '❄', '•'] : ['❄', '✧', '•'];
  const colors = tone === 'gold'
    ? ['#ffe49e', '#f5b857', '#ff8c8c', '#fff8e3', '#a6d9a8']
    : ['#d5e6ff', '#9cb8e8', '#ffffff'];
  const count = tone === 'gold' ? 22 : 12;
  for (let i = 0; i < count; i++) {
    const node = document.createElement('span');
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 48 + Math.random() * 115;
    node.className = 'sparkle-particle';
    node.textContent = glyphs[i % glyphs.length];
    node.style.left = cx + 'px';
    node.style.top = cy + 'px';
    node.style.color = colors[i % colors.length];
    node.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    node.style.setProperty('--ty', (Math.sin(angle) * dist - 28) + 'px');
    node.style.setProperty('--rot', ((Math.random() - 0.5) * 200) + 'deg');
    sparkleLayer.append(node);
    window.setTimeout(() => node.remove(), 900);
  }
}

function wireSfxToggle() {
  const button = document.querySelector('.sfx-toggle');
  if (!button) return;
  button.hidden = false;
  function sync() {
    const on = sfx.isEnabled();
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', on ? '关闭游戏音效' : '开启游戏音效');
    button.title = on ? '音效已开启' : '音效已静音';
    button.innerHTML = '<span aria-hidden="true">' + (on ? '🔔' : '🔕') + '</span>';
  }
  sync();
  button.addEventListener('click', () => {
    sfx.setEnabled(!sfx.isEnabled());
    sync();
  });
}

function wireMusic() {
  const music = document.querySelector('#background-music');
  const button = document.querySelector('.music-toggle');
  button.hidden = false;

  function display(playing, label) {
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', label);
    button.title = label;
    button.innerHTML = '<span aria-hidden="true">' + (playing ? '♫' : '♪') + '</span>';
  }

  function start() {
    if (!music.paused) return;
    if (music.error) music.load();
    display(false, '正在载入音乐');
    void music.play().catch((error) => {
      if (error.name === 'NotAllowedError') display(false, '播放背景音乐');
      else if (error.name !== 'AbortError') display(false, '重试背景音乐');
    });
  }

  function startAfterInteraction(event) {
    if (!button.contains(event.target) && read('christmas-music', true)) start();
  }

  music.addEventListener('playing', () => {
    display(true, '暂停背景音乐');
    document.removeEventListener('click', startAfterInteraction);
    document.removeEventListener('keydown', startAfterInteraction);
  });
  music.addEventListener('pause', () => display(false, '播放背景音乐'));
  music.addEventListener('error', () => display(false, '重试背景音乐'));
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
    if (button) button.disabled = true;
    if (error) error.textContent = '';
    try { await handler(new FormData(form)); }
    catch (failure) { if (error) error.textContent = failure.message; }
    finally { if (button) button.disabled = false; }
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

function questionKey(prompt) {
  const compact = String(prompt ?? '').normalize('NFKC').replace(/\s+/g, '').toLowerCase();
  return compact.replace(/[?!.。]+$/, '') || compact;
}

function isQuestionReady(q) {
  if (!q) return false;
  const prompt = String(q.prompt || '').trim();
  const options = Array.isArray(q.options) ? q.options.map((o) => String(o || '').trim()) : [];
  if (!prompt || options.length !== 4 || !options.every(Boolean)) return false;
  const unique = new Set(options.map((o) => o.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase()));
  return unique.size === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4;
}

function tileImage(theme, opened) {
  return (opened ? '/oil-covers/' : '/gift-wraps/') + theme.key + '.jpg';
}

function showGiftPrize(theme, streak = 1) {
  const dialog = document.createElement('dialog');
  dialog.className = 'gift-prize';
  dialog.setAttribute('aria-labelledby', 'gift-prize-name');
  dialog.setAttribute('aria-describedby', 'gift-prize-caption');
  dialog.innerHTML =
    (streak >= 2 ? '<p class="prize-streak">🔥 ' + streak + ' 连默契加成！</p>' : '') +
    '<p class="prize-caption" id="gift-prize-caption">✦ 恭喜你获得了 ✦</p>' +
    '<h2 id="gift-prize-name" class="hand-font">' + theme.prize + '</h2>' +
    '<div class="prize-stage" aria-hidden="true">' +
      '<div class="prize-rays"></div>' +
      '<div class="prize-halo"></div>' +
      '<img class="prize-object" src="' + theme.prizeImg + '" alt="">' +
      '<span class="prize-spark spark-left">✦</span>' +
      '<span class="prize-spark spark-right">✧</span>' +
      '<span class="prize-spark spark-top">★</span>' +
    '</div>' +
    '<p class="prize-unlock-note">同时解锁油画插画「' + theme.label + '」</p>' +
    '<button type="button" class="button wax-notched" autofocus>收下礼物 ✦</button>';
  app.append(dialog);
  const button = dialog.querySelector('button');
  const dismiss = () => {
    dialog.remove();
    app.querySelector('#open-next, #finish-card')?.focus({ preventScroll: true });
  };
  dialog.addEventListener('close', dismiss, { once: true });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      sfx.tap();
      if (dialog.close) dialog.close();
      else dismiss();
    }
  });
  button.addEventListener('click', () => {
    sfx.tap();
    if (dialog.close) dialog.close();
    else dismiss();
  });
  if (dialog.showModal) dialog.showModal();
  else { dialog.setAttribute('open', ''); button.focus(); }
  dialog.querySelector('.prize-object').decode().catch(() => {}).then(() => dialog.classList.add('prize-ready'));
}

function editorQuestion(index, question = {}) {
  const n = index + 1;
  const theme = GIFT_THEMES[index % GIFT_THEMES.length];
  const options = typeof question.answer === 'string' ? [question.answer] : question.options;
  const note = question.note || '';
  return '<fieldset hidden class="parchment-card editor-question game-card">' +
    '<div class="card-stamp-bar"><span class="stamp-tag">NO.' + pad2(n) + ' · ' + theme.label + '</span>' +
    '<span class="stamp-sub">四选一油画盲盒</span></div>' +
    '<div class="example-row">' +
      '<label class="field example-picker">从 70 道题库挑一题<select data-example="' + n + '">' +
        '<option value="">选择后填入题目与四个选项…</option>' + exampleOptions + '</select></label>' +
      '<button class="button brass random-example-btn" type="button" data-random-example="' + n + '" title="随机抽一道未使用的题目">🎲 盲盒抽题</button>' +
    '</div>' +
    '<label class="field">礼盒题目<input required maxlength="160" name="q' + n + '" value="' + escape(question.prompt) + '" placeholder="写下你想考考好友的问题"></label>' +
    '<p class="hint parchment-hint">填好四个选项，再点选左侧字母牌设为正确答案。</p>' +
    '<div class="choices options">' + letters.map((letter, i) =>
      '<div class="option">' +
        '<input required type="radio" name="key' + n + '" value="' + i + '" aria-label="选项 ' + letter + ' 为正确答案"' +
        (i === question.answer ? ' checked' : '') + '>' +
        '<span class="letter-tile" aria-hidden="true">' + letter + '</span>' +
        '<input required maxlength="80" name="q' + n + 'o' + i + '" aria-label="选项 ' + letter + '" placeholder="选项 ' + letter + '" value="' + escape(options?.[i]) + '">' +
      '</div>').join('') +
    '</div>' +
    '<div class="whisper-editor-box">' +
      '<label class="field"><span>💌 藏进盒底的悄悄话 / 吐槽彩蛋 <em class="optional-tag">选填 · 拆盒后弹出</em></span>' +
      '<input maxlength="120" name="note' + n + '" value="' + escape(note) + '" placeholder="例如：冬夜一定要喝热可可，猜中了下次一起喝～"></label>' +
    '</div>' +
  '</fieldset>';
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
    option.textContent = usedAt < 0 ? prompt : prompt + '（第 ' + (usedAt + 1) + ' 盒已用）';
  }
}

function draftFrom(fields) {
  const rawTitle = String(fields.get('title') ?? '').trim();
  return {
    title: rawTitle || '你有多懂我？',
    author: fields.get('author'),
    questions: Array.from({ length: 10 }, (_, index) => {
      const n = index + 1;
      const key = fields.get('key' + n);
      return {
        prompt: fields.get('q' + n),
        options: letters.map((_, i) => fields.get('q' + n + 'o' + i)),
        answer: key === null ? null : Number(key),
        note: String(fields.get('note' + n) ?? '').trim(),
      };
    }),
  };
}

function home() {
  const draft = read('christmas-draft', {});
  show(
    '<section class="hero-oil">' +
      '<div class="hero-oil-frame">' +
        '<div class="hero-oil-art" aria-hidden="true"></div>' +
        '<div class="hero-oil-mist">' +
          '<p class="hero-eyebrow">✦ 平安夜油画盲盒 · 好友默契局 ✦</p>' +
          '<h1>圣诞默契局</h1>' +
          '<p class="hero-sub">把十个小问题与悄悄话，藏进雪夜十格油画盲盒</p>' +
          '<div class="hero-cta">' +
            '<a class="button wax-notched" href="#editor">✦ 开始包装礼盒 ✦</a>' +
          '</div>' +
          '<ul class="hero-pills" aria-label="玩法亮点">' +
            '<li>🎁 十格油画盲盒</li>' +
            '<li>💌 盒底悄悄话</li>' +
            '<li>🎄 油画圣诞树纪念卡</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<section class="editor game-shell gallery-stage" id="editor" hidden>' +
      '<header class="tabletop-header">' +
        '<p class="eyebrow small">平安夜礼盒打包台</p>' +
        '<h1 tabindex="-1">亲手包装十份油画盲盒</h1>' +
        '<div id="editor-progress"></div>' +
      '</header>' +
      '<form novalidate>' +
        '<div class="parchment-card game-card" id="editor-setup">' +
          '<div class="card-stamp-bar"><span class="stamp-tag">COVER · 封箱署签</span><span class="stamp-sub">10 格油画盲盒</span></div>' +
          '<div class="setup-mascot" aria-hidden="true"><img src="/oil-gingerbread.png" alt=""></div>' +
          '<label class="field">你的昵称<input name="author" maxlength="24" required placeholder="朋友怎么称呼你？" value="' + escape(draft.author) + '"></label>' +
          '<label class="field setup-title-field">礼盒封面标题<input name="title" maxlength="50" placeholder="你有多懂我？" value="' + escape(draft.title || '你有多懂我？') + '"></label>' +
          '<p class="hint parchment-hint">为 10 个油画明信片盲盒装入题目、四个选项和正确答案，还可以顺手塞进一句拆盒后弹出的手写悄悄话。</p>' +
        '</div>' +
        Array.from({ length: 10 }, (_, i) => editorQuestion(i, draft.questions?.[i])).join('') +
        errorSlot +
        '<div class="actions game-actions">' +
          '<button class="button secondary" type="button" id="editor-back" hidden>上一盒</button>' +
          '<button class="button wax-notched" type="submit">开始包装礼盒 →</button>' +
        '</div>' +
      '</form>' +
    '</section>'
  );

  const editor = app.querySelector('#editor');
  const hero = app.querySelector('.hero-oil');
  const progress = editor.querySelector('#editor-progress');
  const form = app.querySelector('form');
  const panels = [form.querySelector('#editor-setup'), ...form.querySelectorAll('.editor-question')];
  const back = form.querySelector('#editor-back');
  const next = form.querySelector('[type=submit]');
  let current = Number.isInteger(draft.step) && draft.step >= 0 && draft.step < panels.length ? draft.step : 0;

  function renderPackingRack(data) {
    if (current === 0) {
      const doneCount = data.questions.filter(isQuestionReady).length;
      progress.innerHTML = '<p class="tabletop-subtitle">共 10 个油画盲盒 · 已备好 ' + doneCount + ' / 10 盒 · ' + examples.length + ' 道题库可抽</p>';
      return;
    }
    const doneCount = data.questions.filter(isQuestionReady).length;
    progress.innerHTML =
      '<div class="rack-meta"><span>正在包装 <strong>第 ' + pad2(current) + ' / 10 盒</strong></span>' +
      '<span>已装妥 ' + doneCount + ' / 10 · <button type="button" class="rack-cover-link" data-jump="0">改封面/昵称</button></span></div>' +
      '<div class="packing-rack" role="tablist" aria-label="礼盒切换">' +
      data.questions.map((q, i) => {
        const boxStep = i + 1;
        const ready = isQuestionReady(q);
        const active = current === boxStep;
        const hasNote = Boolean(q.note);
        return '<button type="button" class="rack-slot' + (active ? ' is-active' : '') + (ready ? ' is-ready' : '') +
          '" data-jump="' + boxStep + '" aria-label="第 ' + boxStep + ' 号礼盒' + (ready ? '，已填妥' : '') + '">' +
          '<span class="rack-num">' + pad2(boxStep) + '</span>' +
          '<span class="rack-mark" aria-hidden="true">' + (ready ? (hasNote ? '💌' : '✦') : '✧') + '</span>' +
        '</button>';
      }).join('') +
      '</div>';
    progress.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (next.disabled) return;
        sfx.tap();
        go(Number(btn.dataset.jump));
      });
    });
  }

  const saveDraft = ({ target } = {}) => {
    const data = draftFrom(new FormData(form));
    save('christmas-draft', { ...data, step: current });
    if (!target || target.name === 'q' + current) {
      updateExamples(form.querySelector('[data-example="' + current + '"]'), data.questions, current - 1);
    }
    renderPackingRack(data);
  };

  function applyExample(n, exampleIndex) {
    const [prompt, options] = examples[exampleIndex];
    const input = form.elements.namedItem('q' + n);
    const optionInputs = options.map((_, i) => form.elements.namedItem('q' + n + 'o' + i));
    input.value = prompt;
    optionInputs.forEach((field, i) => { field.value = options[i]; });
    for (const radio of form.elements.namedItem('key' + n)) radio.checked = false;
    saveDraft();
  }

  form.querySelectorAll('[data-example]').forEach((select) => {
    const n = select.dataset.example;
    select.addEventListener('change', () => {
      if (select.value === '') return;
      sfx.tap();
      const chosen = Number(select.value);
      select.value = '';
      applyExample(n, chosen);
    });
  });

  form.querySelectorAll('[data-random-example]').forEach((btn) => {
    const n = Number(btn.dataset.randomExample);
    btn.addEventListener('click', () => {
      const data = draftFrom(new FormData(form));
      const used = new Set(data.questions.map((q, i) => (i === n - 1 ? '' : questionKey(q.prompt))).filter(Boolean));
      const currentKey = questionKey(data.questions[n - 1]?.prompt);
      const pool = examples
        .map(([prompt], idx) => ({ idx, key: questionKey(prompt) }))
        .filter(({ key }) => !used.has(key) && key !== currentKey);
      if (!pool.length) return;
      sfx.dice();
      const pick = pool[Math.floor(Math.random() * pool.length)];
      applyExample(n, pick.idx);
    });
  });

  function go(index) {
    current = index;
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    back.hidden = index === 0;
    back.textContent = index === 1 ? '封面设置' : '上一盒';
    next.textContent = index === 10 ? '封上火漆 · 生成邀请函 ✦' : index ? '下一盒 →' : '开始包装礼盒 →';
    form.querySelector('.error').textContent = '';
    saveDraft();
    window.scrollTo({ top: 0, behavior: 'instant' });
    editor.querySelector('h1').focus({ preventScroll: true });
  }

  function openEditor() {
    const editing = location.hash === '#editor';
    hero.hidden = editing;
    editor.hidden = !editing;
    setScene(editing ? 'editor' : 'home');
    if (editing) go(current);
  }

  window.addEventListener('hashchange', () => {
    if (editor.isConnected) openEditor();
  });
  openEditor();

  back.addEventListener('click', () => {
    if (next.disabled) return;
    sfx.tap();
    go(current - 1);
  });
  form.addEventListener('input', saveDraft);
  form.addEventListener('change', (e) => {
    if (e.target.type === 'radio') sfx.tap();
  });

  wireForm(form, async (fields) => {
    const data = draftFrom(fields);
    function validate(index) {
      if (index === 0) {
        const authorInput = form.elements.namedItem('author');
        if (!String(data.author || '').trim()) {
          if (current !== 0) go(0);
          authorInput.focus();
          throw new Error('请先写下你的昵称。');
        }
        return true;
      }
      const question = data.questions[index - 1];
      const key = question && questionKey(question.prompt);
      const repeatedAt = key ? data.questions.findIndex((other, i) =>
        i !== index - 1 && questionKey(other.prompt) === key) : -1;
      if (repeatedAt >= 0) {
        if (current !== index) go(index);
        form.elements.namedItem('q' + index).focus();
        throw new Error('这盒题目和第 ' + (repeatedAt + 1) + ' 盒重复了，请换一道。');
      }
      const invalid = [...panels[index].querySelectorAll('input[required]')].find((input) =>
        !input.validity.valid || (input.type !== 'radio' && !input.value.trim()));
      if (invalid) {
        if (current !== index) go(index);
        invalid.focus();
        if (invalid.type === 'radio') throw new Error('请点选左侧字母牌，设置这道题的正确答案。');
        if (invalid.validity.valid) throw new Error('请填写完整的题目与四个选项。');
        invalid.reportValidity();
        return false;
      }
      const options = question?.options;
      if (options?.length && new Set(options.map((option) =>
        option.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase())).size !== 4) {
        if (current !== index) go(index);
        throw new Error('四个选项需要各不相同。');
      }
      if ((question?.note || '').length > 120) {
        if (current !== index) go(index);
        throw new Error('悄悄话最多 120 字哦。');
      }
      return true;
    }

    if (!validate(current)) return;
    if (current < 10) {
      sfx.tap();
      return go(current + 1);
    }
    for (let index = 0; index < current; index++) {
      if (!validate(index)) return;
    }
    const quiz = await api('', { body: data });
    save('christmas-draft', {});
    await playSealCeremony(quiz);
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
      sfx.tap();
      try {
        await navigator.clipboard.writeText(input.value);
        button.textContent = '已复制 ✓';
      } catch {
        input.select();
        button.textContent = '已选中，请手动复制';
      }
      setTimeout(() => { button.textContent = label; }, 2500);
    });
  });
}

const qrPanel = '<div class="invitation-qr"><img hidden width="280" height="350" alt="圣诞油画邀请卡，扫码打开好友答题页">' +
  '<p class="hint" role="status"></p><div class="actions" hidden>' +
  '<button class="button brass" type="button" data-share-qr hidden>分享邀请卡</button>' +
  '<a class="button secondary" download="圣诞默契局-油画邀请卡.png">保存邀请卡</a></div></div>';

async function drawInvitationCard(qr, author) {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1125;
  const ctx = canvas.getContext('2d');

  // Rich twilight oil backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#1e3870');
  bg.addColorStop(0.55, '#465896');
  bg.addColorStop(1, '#20325d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const loadImg = (src) => new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.decode().then(() => resolve(img)).catch(() => resolve(null));
  });
  const [scene, tree] = await Promise.all([loadImg('/oil-rooftops.jpg'), loadImg('/oil-tree.png')]);
  if (scene) {
    const sc = Math.max(canvas.width / scene.width, canvas.height / scene.height);
    const dw = scene.width * sc;
    const dh = scene.height * sc;
    ctx.drawImage(scene, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  }
  const shade = ctx.createLinearGradient(0, 0, 0, canvas.height);
  shade.addColorStop(0, 'rgba(18, 35, 76, 0.72)');
  shade.addColorStop(0.45, 'rgba(26, 44, 88, 0.25)');
  shade.addColorStop(1, 'rgba(20, 32, 66, 0.84)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (tree) {
    const th = 470;
    const tw = Math.round((tree.width / tree.height) * th);
    ctx.drawImage(tree, (canvas.width - tw) / 2, 224, tw, th);
  }

  ctx.strokeStyle = '#e4c27f';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(28, 28, 844, 1069);
  ctx.strokeStyle = 'rgba(228, 194, 127, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(39, 39, 822, 1047);

  const qrHandFont = '"Kaiti SC", "STKaiti", "KaiTi", "BiauKai", "FangSong", "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fae1a5';
  ctx.font = '26px Georgia, serif';
  ctx.fillText('✦', 450, 86);
  ctx.fillStyle = '#fff6e4';
  ctx.font = 'bold 64px ' + qrHandFont;
  ctx.fillText('圣诞默契局', 450, 150);
  ctx.fillStyle = '#f8e3b3';
  ctx.font = '700 30px ' + qrHandFont;
  ctx.fillText(author ? author + ' 寄来十格雪夜油画盲盒' : '雪夜油画盲盒挑战', 450, 198, 740);

  const count = qr.getModuleCount();
  const margin = 4;
  const scale = Math.floor(290 / (count + 2 * margin));
  const size = (count + 2 * margin) * scale;
  const left = Math.floor((canvas.width - size) / 2);
  const top = 718;
  ctx.fillStyle = '#fffaf0';
  ctx.fillRect(left - 8, top - 8, size + 16, size + 16);
  ctx.strokeStyle = '#d4af68';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(left - 8, top - 8, size + 16, size + 16);
  ctx.fillStyle = '#18274a';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.isDark(row, col)) ctx.fillRect(left + (col + margin) * scale, top + (row + margin) * scale, scale, scale);
    }
  }
  ctx.fillStyle = '#fff4dc';
  ctx.font = '700 30px ' + qrHandFont;
  ctx.fillText('扫码拆开十格圣诞盲盒 ✦', 450, 1054);
  return canvas;
}

async function showInvitationQR(id, author) {
  const panel = app.querySelector('.invitation-qr');
  if (!panel) return;
  const status = panel.querySelector('[role="status"]');
  status.textContent = '正在印制油画圣诞邀请卡…';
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
    status.textContent = '好友扫码即可拆开你的十格油画盲盒，也可长按图片保存。';
    panel.querySelector('.actions').hidden = false;

    if (navigator.canShare && navigator.share) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const files = [new File([blob], download.download, { type: 'image/png' })];
        if (!navigator.canShare({ files })) return;
        const share = panel.querySelector('[data-share-qr]');
        share.hidden = false;
        share.addEventListener('click', async () => {
          sfx.tap();
          try { await navigator.share({ files }); }
          catch (error) {
            if (error.name !== 'AbortError') status.textContent = '请保存邀请卡图片后转发。';
          }
        });
      }, 'image/png');
    }
  } catch {
    status.textContent = '二维码生成失败，可以直接复制答题链接分享。';
  }
}

async function playSealCeremony(quiz) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sfx.fanfare(10);
    return;
  }

  const duration = 2750;
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') {
    sfx.fanfare(10);
    return;
  }

  dialog.className = 'seal-ceremony';
  dialog.setAttribute('aria-labelledby', 'seal-ceremony-title');
  dialog.style.setProperty('--seal-duration', duration + 'ms');
  dialog.innerHTML =
    '<div class="seal-backdrop" aria-hidden="true"></div>' +
    '<div class="seal-stage">' +
      '<div class="seal-parcel">' +
        '<div class="parcel-cards" aria-hidden="true">' +
          '<span></span><span></span><span></span>' +
        '</div>' +
        '<div class="parcel-box">' +
          '<span class="parcel-lid-glow" aria-hidden="true"></span>' +
          '<span class="parcel-tag hand-font">' + escape(quiz.title || '圣诞默契局') + '</span>' +
          '<span class="parcel-ribbon-v" aria-hidden="true"></span>' +
          '<span class="parcel-ribbon-h" aria-hidden="true"></span>' +
          '<img class="parcel-wreath-bg" src="/oil-wreath.png" alt="" aria-hidden="true">' +
          '<span class="seal-shockwave" aria-hidden="true"></span>' +
          '<span class="seal-sparkles" aria-hidden="true">' +
            '<i>✦</i><i>✧</i><i>★</i><i>✦</i><i>✧</i><i>★</i><i>✦</i><i>✧</i>' +
          '</span>' +
          '<div class="ceremony-wax-seal" aria-hidden="true"><span>封箱<br>默契</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="seal-caption">' +
        '<p class="seal-step-eyebrow">✦ ' + escape(quiz.author || '你') + ' 的圣诞盲盒 ✦</p>' +
        '<h2 id="seal-ceremony-title" class="hand-font">正在装入十格油画盲盒…</h2>' +
        '<div class="seal-progress" aria-hidden="true"></div>' +
      '</div>' +
    '</div>' +
    '<form method="dialog"><button class="reveal-skip" autofocus>跳过动画 <span aria-hidden="true">→</span></button></form>';

  document.body.append(dialog);
  const titleEl = dialog.querySelector('#seal-ceremony-title');
  const timers = [];

  try {
    dialog.showModal();
    sfx.pack();

    timers.push(window.setTimeout(() => {
      if (titleEl) titleEl.textContent = '系上平安夜金丝缎带…';
    }, 680));

    timers.push(window.setTimeout(() => {
      sfx.stamp();
      if (titleEl) titleEl.textContent = '✦ 火漆已落印 · 盲盒封箱完成 ✦';
    }, 1360));

    timers.push(window.setTimeout(() => {
      sfx.fanfare(10);
    }, 1580));

    await new Promise((resolve) => {
      timers.push(window.setTimeout(() => dialog.close(), duration));
      dialog.addEventListener('close', () => {
        timers.forEach((t) => window.clearTimeout(t));
        resolve();
      }, { once: true });
    });
  } finally {
    timers.forEach((t) => window.clearTimeout(t));
    dialog.remove();
  }
}

function published(quiz) {
  setScene('published');
  const remembered = rememberQuiz(quiz);
  show(
    '<section class="narrow gallery-stage">' +
      '<div class="crest-banner"><img class="crest-wreath" src="/oil-wreath.png" alt="">' +
      '<div><p class="eyebrow small">火漆已落印</p><h1>油画礼盒封箱完成 ✦</h1></div></div>' +
      '<div class="card twilight-panel">' +
        '<h2>寄出好友拆盒邀请</h2>' +
        linkField('发给好友的盲盒链接', invitation(quiz.id), '复制盲盒链接') +
        qrPanel +
      '</div>' +
      '<div class="card twilight-panel">' +
        '<h2>保管你的出题人钥匙</h2>' +
        linkField('出题人专属成绩链接', dashboard(quiz.id, quiz.secret), '复制成绩链接') +
        '<p class="hint">' + (remembered ? '已收入当前浏览器的「我的礼盒」。' : '当前浏览器无法保存到「我的礼盒」。') +
        ' 建议顺手存好这条链接，换设备也能随时偷看好友战绩。</p>' +
        '<div class="actions"><a class="button wax-notched" href="' + escape(dashboard(quiz.id, quiz.secret)) + '">查看好友拆盒战绩</a></div>' +
      '</div>' +
    '</section>'
  );
  wireCopy();
  void showInvitationQR(quiz.id, quiz.author);
}

function mine() {
  setScene('mine');
  const quizzes = read('christmas-mine', []);
  show(
    '<section class="narrow gallery-stage">' +
      '<p class="eyebrow small">雪夜手账档案馆</p>' +
      '<h1>我的圣诞礼盒</h1>' +
      (quizzes.length
        ? quizzes.map((quiz) =>
            '<article class="card twilight-panel"><h3 class="break">' + escape(quiz.title) + '</h3>' +
            (quiz.author ? '<p class="muted">出题人：' + escape(quiz.author) + '</p>' : '') +
            '<div class="actions"><a class="button wax-notched" href="' + escape(dashboard(quiz.id, quiz.secret)) + '">查看好友战绩</a>' +
            '<a class="button secondary" href="' + escape(invitation(quiz.id)) + '">打开盲盒页</a></div></article>'
          ).join('')
        : '<div class="card twilight-panel empty-box">' +
            '<img class="empty-mascot" src="/oil-lantern.png" alt="">' +
            '<p>当前浏览器里还没有已封箱的油画盲盒。</p>' +
            '<div class="actions"><a class="button wax-notched" href="/#editor">✦ 亲手包一盒 ✦</a></div></div>') +
      '<form class="card twilight-panel">' +
        '<h2>用专属链接找回礼盒</h2>' +
        '<label class="field">出题人专属链接<input type="url" name="management" required placeholder="粘贴封箱时复制的成绩链接"></label>' +
        '<p class="hint">换手机或换浏览器后，粘贴完整的出题人专属链接即可找回成绩入口。</p>' + errorSlot +
        '<div class="actions"><button class="button secondary" type="submit">找回并查看战绩</button></div>' +
      '</form>' +
    '</section>'
  );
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

function answerText(question, answer) {
  return question.options.length ? question.options[answer] : answer;
}

function calcStreak(openOrder, marks) {
  let streak = 0;
  for (let i = openOrder.length - 1; i >= 0; i--) {
    if (marks[openOrder[i]] === true) streak++;
    else break;
  }
  return streak;
}

async function play(id) {
  const quiz = await api('/' + encodeURIComponent(id));
  const storageKey = 'christmas-play-' + id;
  const previous = read(storageKey, {});
  const total = quiz.questions.length;
  const state = {
    name: '',
    started: false,
    answers: Array(total).fill(null),
    marks: Array(total).fill(null),
    correctAnswers: Array(total).fill(null),
    notes: Array(total).fill(''),
    openOrder: [],
    attempt: '',
    result: null,
    ...previous,
  };
  if (!Array.isArray(state.marks) || state.marks.length !== total) state.marks = Array(total).fill(null);
  if (!Array.isArray(state.answers) || state.answers.length !== total) state.answers = Array(total).fill(null);
  if (!Array.isArray(state.correctAnswers) || state.correctAnswers.length !== total) state.correctAnswers = Array(total).fill(null);
  if (!Array.isArray(state.notes) || state.notes.length !== total) state.notes = Array(total).fill('');
  if (!Array.isArray(state.openOrder)) state.openOrder = [];

  if (state.result) {
    return completed(quiz, state.result, id, state.attempt, state.name);
  }

  let busy = false;
  const noteCount = quiz.questions.filter((q) => q.hasNote).length;

  function openedCount() {
    return state.marks.filter((m) => typeof m === 'boolean').length;
  }

  function litCount() {
    return state.marks.filter((m) => m === true).length;
  }

  function nextUnopened(fromIndex = -1) {
    for (let offset = 1; offset <= total; offset++) {
      const idx = (fromIndex + offset) % total;
      if (typeof state.marks[idx] !== 'boolean') return idx;
    }
    return -1;
  }

  async function finishChallenge(triggerEl) {
    if (busy) return;
    busy = true;
    try {
      state.attempt ||= crypto.randomUUID();
      save(storageKey, state);
      state.result = await api('/' + encodeURIComponent(id) + '/submit', {
        body: { name: state.name, answers: state.answers, attempt: state.attempt },
      });
      save(storageKey, state);
      sfx.fanfare(state.result.score);
      burstSparkles(triggerEl, 'gold');
      await playResultReveal(state.result.score);
      completed(quiz, state.result, id, state.attempt, state.name);
    } catch (failure) {
      const err = app.querySelector('.error');
      if (err) err.textContent = failure.message;
    } finally {
      busy = false;
    }
  }

  function renderEnvelope() {
    setScene('envelope');
    show(
      '<section class="narrow game-shell gallery-stage">' +
        '<div class="envelope-oil-hero">' +
          '<img class="envelope-wreath" src="/oil-wreath.png" alt="">' +
          '<p class="eyebrow small">' + escape(quiz.author) + ' 寄来的平安夜油画密盒</p>' +
          '<h1>' + escape(quiz.title) + '</h1>' +
          '<div class="envelope-pills">' +
            '<span>🎁 共 ' + total + ' 格油画盲盒</span>' +
            (noteCount ? '<span>💌 内藏 ' + noteCount + ' 封悄悄话</span>' : '<span>🎄 逐盒点亮专属圣诞树</span>') +
          '</div>' +
        '</div>' +
        '<form class="parchment-card impasto-card game-card envelope-form">' +
          '<span class="corner-holly is-left" aria-hidden="true">' + HOLLY_SVG + '</span>' +
          '<span class="corner-holly is-right" aria-hidden="true">' + HOLLY_SVG + '</span>' +
          '<div class="card-stamp-bar"><span class="stamp-tag">SPECIAL DELIVERY · 签收</span><span class="stamp-sub">平安夜雪国专送</span></div>' +
          '<label class="field">签收人昵称' +
            '<input required maxlength="24" name="name" placeholder="写下名字，让出题人知道是你" value="' + escape(state.name) + '">' +
          '</label>' +
          '<p class="hint parchment-hint">你可以按任意顺序挑选盲盒拆开，每盒即刻翻牌揭晓答案与悄悄话；拆完十盒点亮你的专属油画圣诞树。</p>' +
          errorSlot +
          '<div class="actions game-actions">' +
            '<button class="button wax-notched" type="submit">✦ 撕开火漆 · 打开盲盒盘 ✦</button>' +
          '</div>' +
        '</form>' +
      '</section>'
    );
    const form = app.querySelector('form');
    wireForm(form, async (fields) => {
      const name = String(fields.get('name') ?? '').trim();
      if (!name) throw new Error('请先签下你的昵称哦。');
      state.name = name;
      state.started = true;
      save(storageKey, state);
      sfx.unwrap();
      renderBoard();
    });
  }

  function renderBoard() {
    setScene('board');
    const opened = openedCount();
    const lit = litCount();
    const streak = calcStreak(state.openOrder, state.marks);
    const allDone = opened === total;

    show(
      '<section class="board-shell gallery-stage">' +
        '<header class="hud-canvas-card">' +
          '<div class="hud-arch-wrap">' + renderOilTreeWidget(state.marks, { variant: 'arch' }) + '</div>' +
          '<div class="hud-info">' +
            '<p class="hud-author">✦ ' + escape(quiz.author) + '的圣诞盲盒盘</p>' +
            '<h1>' + escape(quiz.title) + '</h1>' +
            '<div class="hud-stats">' +
              '<span class="stat-chip">🎁 已拆 <strong>' + opened + ' / ' + total + '</strong></span>' +
              (streak >= 2
                ? '<span class="stat-chip is-streak">🔥 ' + streak + '连默契</span>'
                : '<span class="stat-chip is-gold">✦ 彩球 <strong>' + lit + '</strong></span>') +
            '</div>' +
            '<div class="hud-actions">' +
              (!allDone
                ? '<button class="button brass" type="button" id="dice-pick">🎲 摇骰子拆一盒</button>'
                : '<button class="button wax-notched pulse-cta" type="button" id="finish-top">✦ 点亮树顶星 · 揭晓称号 ✦</button>') +
              '<button class="hud-rename" type="button" id="edit-name">签收人：' + escape(state.name) + '（改名）</button>' +
            '</div>' +
          '</div>' +
        '</header>' +
        errorSlot +
        '<div class="advent-tray">' +
          '<div class="advent-board" role="list" aria-label="十格圣诞油画倒数盲盒">' +
            quiz.questions.map((q, idx) => {
              const theme = GIFT_THEMES[idx % GIFT_THEMES.length];
              const mark = state.marks[idx];
              const isOpened = typeof mark === 'boolean';
              const isHit = mark === true;
              const statusClass = isOpened ? (isHit ? 'is-opened is-hit' : 'is-opened is-miss') : 'is-closed';
              const aria = '第 ' + (idx + 1) + ' 号盲盒，' + (isOpened ? theme.label : theme.wrap) + '，' +
                (isOpened ? (isHit ? '已获得' + theme.prize : '已拆封，差一点点') : '点击拆封' + (q.hasNote ? '，内含悄悄话' : ''));
              const footer = isOpened
                ? '<span class="tile-badge">' + (isHit ? '✦ 默契命中' : '❄ 差一点点') + '</span>' +
                  (state.notes[idx] ? '<span class="tile-read-tag">💌 已拆</span>' : '') +
                  '<span class="tile-snippet hand-font">' + escape(q.prompt) + '</span>'
                : '<span class="tile-cta-tag">点击拆封</span>' +
                  (q.hasNote ? '<span class="tile-wax-secret"><i>💌</i> 含密信</span>' : '');
              return '<button type="button" class="gift-tile ' + statusClass + '" data-box="' + idx + '" aria-label="' + aria + '">' +
                '<img class="tile-art" src="' + tileImage(theme, isOpened) + '" alt="" width="960" height="480">' +
                '<span class="tile-top-row"><span class="tile-num">NO.' + pad2(idx + 1) + '</span>' +
                (isOpened && isHit ? '<span class="tile-prize-chip" title="已获得 ' + theme.prize + '"><img src="' + theme.prizeImg + '" alt=""></span>' : '') +
                '</span>' +
                '<span class="tile-bottom-row">' + footer + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        (allDone
          ? '<div class="board-finale card twilight-panel">' +
              '<p>十幅雪夜油画盲盒已全部拆封！点击点亮树顶星，生成你的专属油画圣诞树纪念明信片。</p>' +
              '<button class="button wax-notched pulse-cta" type="button" id="finish-bottom">✦ 点亮树顶星 · 领取油画纪念树 ✦</button>' +
            '</div>'
          : '<p class="board-footnote">提示：可按任意顺序自由挑选盲盒，已拆封的卡片可随时点击回看悄悄话。</p>') +
      '</section>'
    );

    app.querySelectorAll('[data-box]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy) return;
        const idx = Number(btn.dataset.box);
        if (typeof state.marks[idx] === 'boolean') sfx.tap();
        else sfx.unwrap();
        renderBoxCard(idx);
      });
    });

    app.querySelector('#edit-name')?.addEventListener('click', () => {
      sfx.tap();
      state.started = false;
      save(storageKey, state);
      renderEnvelope();
    });

    app.querySelector('#dice-pick')?.addEventListener('click', (event) => {
      if (busy) return;
      const closed = quiz.questions
        .map((_, idx) => idx)
        .filter((idx) => typeof state.marks[idx] !== 'boolean');
      if (!closed.length) return;
      const diceBtn = event.currentTarget;
      diceBtn.disabled = true;
      sfx.dice();
      const targetIdx = closed[Math.floor(Math.random() * closed.length)];
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || closed.length === 1) {
        sfx.unwrap();
        renderBoxCard(targetIdx);
        return;
      }
      let step = 0;
      const hops = Math.min(7, closed.length + 3);
      const boxes = [...app.querySelectorAll('[data-box]')];
      const timer = window.setInterval(() => {
        boxes.forEach((b) => b.classList.remove('is-rolling'));
        const pick = step === hops - 1 ? targetIdx : closed[step % closed.length];
        boxes[pick]?.classList.add('is-rolling');
        step++;
        if (step >= hops) {
          window.clearInterval(timer);
          window.setTimeout(() => {
            sfx.unwrap();
            renderBoxCard(targetIdx);
          }, 180);
        }
      }, 75);
    });

    app.querySelector('#finish-top')?.addEventListener('click', (e) => void finishChallenge(e.currentTarget));
    app.querySelector('#finish-bottom')?.addEventListener('click', (e) => void finishChallenge(e.currentTarget));
  }

  function renderBoxCard(index, justRevealed = false) {
    setScene('card');
    const question = quiz.questions[index];
    const theme = GIFT_THEMES[index % GIFT_THEMES.length];
    const choices = question.options.length;
    const isRevealed = typeof state.marks[index] === 'boolean';
    const isHit = state.marks[index] === true;
    const chosenAnswer = state.answers[index];
    const correctAnswer = state.correctAnswers[index];
    const note = state.notes[index] || '';
    const opened = openedCount();
    const streak = calcStreak(state.openOrder, state.marks);
    const nextIdx = nextUnopened(index);

    // Use 2x2 scalloped plaque grid for concise choices, gracefully switch to 1-col for long sentences
    const maxOptLen = choices ? Math.max(...question.options.map((o) => Array.from(String(o || '')).length)) : 0;
    const gridClass = maxOptLen <= 10 ? 'plaque-grid is-two-col' : 'plaque-grid is-one-col';

    show(
      '<section class="narrow game-shell gallery-stage">' +
        '<div class="card-topbar">' +
          '<button class="nav-link pill-btn back-board-btn" type="button" id="back-board">← 返回礼盒盘</button>' +
          '<span class="topbar-progress">已拆 <strong>' + opened + ' / ' + total + '</strong> 盒</span>' +
        '</div>' +
        '<div class="impasto-card game-card box-stage-card' +
          (justRevealed ? (isHit ? ' anim-hit' : ' anim-miss') : ' anim-unfold') + '">' +
          '<span class="corner-holly is-left" aria-hidden="true">' + HOLLY_SVG + '</span>' +
          '<span class="corner-holly is-right" aria-hidden="true">' + HOLLY_SVG + '</span>' +
          '<div class="card-arch-header">' +
            '<div class="card-arch-frame"><img class="question-art" src="' + tileImage(theme, isRevealed) + '" alt=""></div>' +
            '<div class="arch-stamps">' +
              '<span class="postmark-tag">NO.' + pad2(index + 1) + ' · ' + (isRevealed ? theme.label : theme.wrap) + '</span>' +
              (isRevealed
                ? '<span class="reveal-pill ' + (isHit ? 'is-hit' : 'is-miss') + '">' +
                    (isHit ? (streak >= 2 && justRevealed ? '🔥 ' + streak + '连默契' : '✦ 默契命中') : '❄ 差一点点') +
                  '</span>'
                : (question.hasNote
                    ? '<span class="reveal-pill is-secret">💌 盒底含密信</span>'
                    : '<span class="reveal-pill is-wait">✦ 待落印</span>')) +
            '</div>' +
          '</div>' +
          '<h2 class="prompt hand-font" id="prompt">' + escape(question.prompt) + '</h2>' +
          (isRevealed
            ? '<div class="' + gridClass + ' is-revealed">' +
                (choices
                  ? question.options.map((option, i) => {
                      const isCorrectOpt = i === correctAnswer;
                      const isPickedOpt = i === chosenAnswer;
                      let stateCls = '';
                      let cornerMark = '';
                      if (isCorrectOpt && isPickedOpt) {
                        stateCls = 'is-correct-picked';
                        cornerMark = '<i class="plaque-seal is-hit" aria-label="猜中">✓</i>';
                      } else if (isCorrectOpt) {
                        stateCls = 'is-correct-answer';
                        cornerMark = '<i class="plaque-seal is-ta" aria-label="TA的答案">✦</i>';
                      } else if (isPickedOpt) {
                        stateCls = 'is-wrong-picked';
                        cornerMark = '<i class="plaque-seal is-miss" aria-label="你的选择">×</i>';
                      }
                      return '<div class="plaque-option is-locked ' + stateCls + '">' +
                        cornerMark +
                        '<span class="plaque-text hand-font">' + escape(option) + '</span>' +
                      '</div>';
                    }).join('')
                  : '<div class="text-reveal-box hand-font"><p>你的答案：<strong>' + escape(chosenAnswer) + '</strong></p>' +
                    '<p>TA 的答案：<strong>' + escape(correctAnswer) + '</strong></p></div>') +
              '</div>' +
              (isHit ? '<p class="earned-prize"><img src="' + theme.prizeImg + '" alt="">已获得 · ' + theme.prize + '</p>' : '') +
              (note
                ? '<aside class="whisper-slip' + (justRevealed ? ' anim-whisper' : '') + '" aria-label="出题人的悄悄话">' +
                    '<span class="heart-wax-seal" aria-hidden="true">♥</span>' +
                    '<div class="whisper-header">💌 ' + escape(quiz.author) + ' 留给你的悄悄话</div>' +
                    '<p class="whisper-body hand-font">“' + escape(note) + '”</p>' +
                  '</aside>'
                : '<p class="ornament-toast hand-font">' + (nextIdx < 0
                    ? (isHit ? '🎄 全部十盒已拆封！快点击下方点亮树顶星吧！' : '❄ 全部十盒已拆封！快点击下方点亮树顶星吧！')
                    : (isHit
                        ? '🎄 第 ' + (index + 1) + ' 颗暖光彩球已挂上你的油画圣诞树！'
                        : '❄ 第 ' + (index + 1) + ' 颗冬夜雪花已挂上圣诞树，继续拆下一盒吧！')) + '</p>') +
              errorSlot
            : '<form id="box-form">' +
                (choices
                  ? '<div class="' + gridClass + '" role="group" aria-labelledby="prompt">' +
                      question.options.map((option, i) =>
                        '<label class="plaque-option">' +
                          '<input required type="radio" name="answer" value="' + i + '">' +
                          '<span class="plaque-text hand-font">' + escape(option) + '</span>' +
                        '</label>'
                      ).join('') +
                    '</div>'
                  : '<input required maxlength="100" aria-labelledby="prompt" name="answer" placeholder="写下你的答案">') +
                errorSlot +
              '</form>') +
        '</div>' +
        '<div class="card-bottom-bar">' +
          (isRevealed
            ? '<button class="button frosted-light" type="button" id="return-board">回礼盒盘</button>' +
              (nextIdx >= 0
                ? '<button class="button wax-notched" type="button" id="open-next">继续拆第 ' + pad2(nextIdx + 1) + ' 盒 →</button>'
                : '<button class="button wax-notched pulse-cta" type="button" id="finish-card">✦ 点亮树顶星 · 揭晓成绩 ✦</button>')
            : '<button class="button frosted-light" type="button" id="cancel-box">先换一盒</button>' +
              '<button class="button wax-notched" type="submit" form="box-form">火漆落印 · 揭晓谜底 ✦</button>') +
        '</div>' +
      '</section>'
    );

    const cardEl = app.querySelector('.box-stage-card');
    if (justRevealed) {
      if (isHit) burstSparkles(cardEl, 'gold');
      else burstSparkles(cardEl, 'frost');
      if (note) window.setTimeout(() => sfx.whisper(), 260);
    }

    app.querySelector('#back-board')?.addEventListener('click', () => {
      sfx.tap();
      renderBoard();
    });
    app.querySelector('#return-board')?.addEventListener('click', () => {
      sfx.tap();
      renderBoard();
    });
    app.querySelector('#cancel-box')?.addEventListener('click', () => {
      sfx.tap();
      renderBoard();
    });
    app.querySelector('#open-next')?.addEventListener('click', () => {
      sfx.unwrap();
      renderBoxCard(nextIdx);
    });
    app.querySelector('#finish-card')?.addEventListener('click', (e) => void finishChallenge(e.currentTarget));

    const form = app.querySelector('#box-form');
    if (form) {
      form.addEventListener('change', (e) => {
        if (e.target.type === 'radio') sfx.tap();
      });
      const externalSubmit = app.querySelector('[form="box-form"]');
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (busy || typeof state.marks[index] === 'boolean') return;
        busy = true;
        const errEl = form.querySelector('.error');
        const navigation = app.querySelectorAll('#back-board, #cancel-box');
        navigation.forEach(button => { button.disabled = true; });
        if (externalSubmit) externalSubmit.disabled = true;
        if (errEl) errEl.textContent = '';
        try {
          const fields = new FormData(form);
          const raw = fields.get('answer');
          if (raw === null || (!choices && !String(raw).trim())) {
            throw new Error(choices ? '请先点选一块铭牌再落印哦。' : '请先写下你的答案。');
          }
          const answerValue = choices ? Number(raw) : String(raw).trim();
          sfx.stamp();
          const revealed = await api('/' + encodeURIComponent(id) + '/open', {
            body: { index, answer: answerValue },
          });
          state.answers[index] = answerValue;
          state.marks[index] = Boolean(revealed.correct);
          state.correctAnswers[index] = revealed.correctAnswer;
          state.notes[index] = revealed.note || '';
          if (!state.openOrder.includes(index)) state.openOrder.push(index);
          save(storageKey, state);

          const nextStreak = calcStreak(state.openOrder, state.marks);
          if (revealed.correct) sfx.correct(nextStreak);
          else sfx.wrong();

          renderBoxCard(index, true);
          if (revealed.correct) showGiftPrize(theme, nextStreak);
        } catch (failure) {
          if (errEl) errEl.textContent = failure.message;
        } finally {
          busy = false;
          navigation.forEach(button => { button.disabled = false; });
          if (externalSubmit) externalSubmit.disabled = false;
        }
      });
    }
  }

  if (state.started && state.name) renderBoard();
  else renderEnvelope();
}

async function playResultReveal(score = 0) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const duration = 2900;
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') return;
  const tier = getTitleInfo(score, 10);
  dialog.className = 'result-reveal';
  dialog.setAttribute('aria-labelledby', 'reveal-title');
  dialog.style.setProperty('--reveal-duration', duration + 'ms');
  dialog.innerHTML =
    '<div class="reveal-scene" aria-hidden="true">' +
      '<div class="reveal-frame"><img src="/oil-rooftops.jpg" alt=""><span class="reveal-star"></span></div>' +
      '<div class="reveal-bokeh"></div><div class="reveal-grain"></div>' +
    '</div>' +
    '<div class="reveal-caption">' +
      '<p class="reveal-eyebrow">✦ 正在点亮你的油画纪念圣诞树 ✦</p>' +
      '<h2 id="reveal-title">' + escape(tier.title) + '</h2>' +
      '<div class="reveal-progress" aria-hidden="true"></div>' +
    '</div>' +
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

function rankMedal(rank) {
  if (rank === 1) return '🥇 第 1 名';
  if (rank === 2) return '🥈 第 2 名';
  if (rank === 3) return '🥉 第 3 名';
  return '第 ' + rank + ' 名';
}

function completed(quiz, result, id, attempt, playerName = '') {
  setScene('results');
  const total = quiz.questions.length;
  const tier = getTitleInfo(result.score, total);
  const accuracy = Math.round((result.score / total) * 100);

  show(
    '<section class="narrow game-shell gallery-stage results-stage">' +
      '<h1 class="sr-only">圣诞默契结算纪念卡</h1>' +
      '<div class="keepsake-hero-wrap">' +
        '<div id="keepsake-live" class="gallery-postcard game-card">' +
          '<div class="postcard-art-window">' +
            '<p class="postcard-caption">✦ 圣诞默契局 · 雪夜油画纪念树 ✦</p>' +
            renderOilTreeWidget(result.marks, { variant: 'poster' }) +
          '</div>' +
          '<div class="postcard-seam-seal" aria-hidden="true"><span>' + escape(tier.stamp.slice(0, 2)) + '<br>' + escape(tier.stamp.slice(2, 4)) + '</span></div>' +
          '<div class="postcard-plaque">' +
            '<p class="big-score">' + result.score + '<span> / ' + total + '</span></p>' +
            '<p class="plaque-tier hand-font">✦ ' + escape(tier.title) + ' ✦</p>' +
            '<p class="plaque-quote hand-font">“' + escape(tier.quote) + '”</p>' +
            '<p class="plaque-meta">' + (playerName ? '拆盒人：' + escape(playerName) + ' · ' : '') +
              '出题人：' + escape(quiz.author) + ' · 正确率 ' + accuracy + '%</p>' +
            '<div class="ornament-dot-row" aria-label="十盒成绩总览">' +
              result.marks.map((hit, i) =>
                '<span class="dot-item ' + (hit ? 'is-hit' : 'is-miss') + '" title="第 ' + (i + 1) + ' 盒：' + (hit ? '命中' : '错过') + '">' +
                (hit ? '★' : '❄') + '</span>'
              ).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<img id="keepsake-img" class="keepsake-canvas-img" hidden width="450" height="660" alt="专属油画圣诞树纪念明信片，长按即可保存">' +
      '</div>' +
      '<p class="keepsake-tip" id="keepsake-status" role="status">正在渲染高清油画明信片…</p>' +
      '<div class="results-cta-row">' +
        '<a class="button wax-notched" id="download-keepsake" download="圣诞默契局-油画圣诞树纪念卡.png" aria-disabled="true">保存油画纪念卡 ✦</a>' +
        '<button class="button frosted-twilight" type="button" id="share-keepsake">分享给好友</button>' +
      '</div>' +
      '<section class="card twilight-panel prize-cabinet">' +
        '<h2>🎁 圣诞藏品柜（' + result.marks.filter(Boolean).length + ' / ' + total + '）</h2>' +
        '<div class="cabinet-grid">' +
          quiz.questions.map((_, i) => {
            const theme = GIFT_THEMES[i % GIFT_THEMES.length];
            const won = result.marks[i] === true;
            return '<div class="cabinet-item ' + (won ? 'is-won' : 'is-locked') + '">' +
              '<div class="cabinet-thumb"><img src="' + theme.prizeImg + '" alt="' + (won ? theme.prize : '未解锁藏品') + '"></div>' +
              '<span class="cabinet-name">' + (won ? theme.prize : '待解锁') + '</span>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</section>' +
      (attempt
        ? '<section class="card twilight-panel"><h2>✦ 圣诞默契排行榜 ✦</h2><div id="leaderboard" aria-live="polite"></div>' +
            '<div class="actions"><button class="button secondary" type="button" id="refresh-board">刷新排名</button></div></section>' +
          '<section class="card twilight-panel"><h2>💌 十盒谜底与悄悄话复盘</h2><div id="answer-review" aria-live="polite">正在展开手账…</div></section>'
        : '') +
      '<div class="actions end-actions">' +
        '<a class="button wax-notched" href="/#editor">✦ 我也要包一盒油画盲盒 ✦</a>' +
      '</div>' +
    '</section>'
  );

  // Render high-res Canvas Keepsake Postcard and seamlessly present it for instant WeChat long-press saving!
  void (async () => {
    const liveCard = app.querySelector('#keepsake-live');
    const img = app.querySelector('#keepsake-img');
    const status = app.querySelector('#keepsake-status');
    const download = app.querySelector('#download-keepsake');
    const share = app.querySelector('#share-keepsake');
    try {
      const canvas = await drawTreeKeepsakeCard({
        quizTitle: quiz.title,
        author: quiz.author,
        playerName,
        score: result.score,
        marks: result.marks,
        total,
      });
      const url = canvas.toDataURL('image/png');
      img.src = download.href = url;
      download.removeAttribute('aria-disabled');
      img.hidden = false;
      liveCard.hidden = true;
      status.textContent = '长按明信片可保存发朋友圈，或点下方按钮下载';

      let shareFile = null;
      canvas.toBlob((blob) => {
        if (!blob) return;
        shareFile = new File([blob], download.download, { type: 'image/png' });
      }, 'image/png');

      share.addEventListener('click', async () => {
        sfx.tap();
        if (shareFile && navigator.canShare && navigator.share && navigator.canShare({ files: [shareFile] })) {
          try {
            await navigator.share({ files: [shareFile], title: '圣诞默契局 · ' + tier.title });
            return;
          } catch (error) {
            if (error.name === 'AbortError') return;
          }
        }
        try {
          await navigator.clipboard.writeText(location.origin + '/?quiz=' + encodeURIComponent(id));
          status.textContent = '已复制盲盒链接！你也可以长按上方油画明信片保存分享给好友。';
        } catch {
          status.textContent = '长按上方油画明信片保存图片，即可直接转发给好友。';
        }
      });
    } catch {
      status.textContent = '高清图生成失败，可截屏保存上方纪念卡片。';
    }
  })();

  if (!attempt) return;
  const board = app.querySelector('#leaderboard');
  const reviewBox = app.querySelector('#answer-review');
  const refresh = app.querySelector('#refresh-board');

  async function loadBoard() {
    refresh.disabled = true;
    board.textContent = '正在加载排名…';
    try {
      const { entries, total: totalCount, review } = await api('/' + encodeURIComponent(id) + '/leaderboard', { body: { attempt } });
      board.innerHTML = '<ul class="leaderboard">' + ranked(entries, totalCount).map((item) => {
        const itemTier = getTitleInfo(item.score, totalCount);
        const isMe = playerName && item.name === playerName && item.score === result.score;
        return '<li class="' + (isMe ? 'is-me' : '') + '"><strong>' + rankMedal(item.rank) + '</strong>' +
          '<span class="lb-name">' + escape(item.name) + ' <em class="lb-tier">' + escape(itemTier.stamp) + '</em></span>' +
          '<strong>' + item.accuracy + '%</strong></li>';
      }).join('') + '</ul>';

      reviewBox.innerHTML = '<ol class="review break">' + quiz.questions.map((question, i) => {
        const note = review.notes?.[i] || '';
        const theme = GIFT_THEMES[i % GIFT_THEMES.length];
        return '<li class="review-item">' +
          '<div class="review-head"><span class="review-box-no">NO.' + pad2(i + 1) + ' · ' + theme.label + '</span>' +
          '<span class="mark' + (review.marks[i] ? '' : ' wrong') + '">' + (review.marks[i] ? '✦ 命中' : '❄ 错过') + '</span></div>' +
          '<strong class="review-prompt hand-font">' + escape(question.prompt) + '</strong>' +
          '<p class="review-line">你的选择：' + escape(answerText(question, review.answers[i])) + '</p>' +
          '<p class="review-line">TA 的答案：<strong>' + escape(answerText(question, review.correctAnswers[i])) + '</strong></p>' +
          (note ? '<p class="review-whisper hand-font">💌 ' + escape(quiz.author) + ' 的悄悄话：“' + escape(note) + '”</p>' : '') +
        '</li>';
      }).join('') + '</ol>';
    } catch (failure) {
      board.textContent = failure.message;
      if (!reviewBox.querySelector('ol')) reviewBox.textContent = '谜底暂时无法加载，请点「刷新排名」重试。';
    } finally {
      refresh.disabled = false;
    }
  }

  refresh.addEventListener('click', () => {
    sfx.tap();
    void loadBoard();
  });
  void loadBoard();
}

async function results(id) {
  setScene('results');
  const secret = location.hash.slice(1) || read('christmas-mine', []).find((item) => item.id === id)?.secret;
  const quiz = await api('/' + encodeURIComponent(id) + '/results', { secret });
  const remembered = rememberQuiz({ id, secret, title: quiz.title, author: quiz.author });
  show(
    '<section class="narrow gallery-stage">' +
      '<p class="eyebrow small">出题人战绩簿</p>' +
      '<h1>好友拆盒战绩</h1>' +
      '<div class="card twilight-panel">' +
        '<h2 class="break">' + escape(quiz.title) + '</h2>' +
        '<p class="muted">已有 ' + quiz.submissions.length + ' 位好友拆完十格油画盲盒</p>' +
        (remembered ? '' : '<p class="hint">当前浏览器无法保存到「我的礼盒」，请留存出题人专属链接。</p>') +
        '<div class="actions"><button class="button wax-notched" type="button" id="refresh">刷新战绩 ✦</button></div>' +
        errorSlot +
      '</div>' +
      '<div class="card twilight-panel">' +
        '<h2>✦ 默契排行榜 ✦</h2>' +
        (quiz.submissions.length
          ? ranked(quiz.submissions, quiz.questions.length).map((item) => {
              const tier = getTitleInfo(item.score, quiz.questions.length);
              return '<details class="result-row"><summary>' + rankMedal(item.rank) + '　' +
                escape(item.name) + '　<span class="lb-tier">' + escape(tier.stamp) + '</span>　' + item.accuracy + '%　<time>' +
                new Date(item.created_at).toLocaleString('zh-CN') + '</time></summary><ol class="review">' +
                quiz.questions.map((question, i) =>
                  '<li class="review-item"><div class="review-head"><span class="review-box-no">NO.' + pad2(i + 1) + '</span>' +
                  '<span class="mark' + (item.marks[i] ? '' : ' wrong') + '">' + (item.marks[i] ? '✦ 命中' : '❄ 错过') + '</span></div>' +
                  '<strong class="review-prompt hand-font">' + escape(question.prompt) + '</strong>' +
                  '<p class="review-line">好友选了：' + escape(answerText(question, item.answers[i])) +
                  ' · 正确答案：<strong>' + escape(answerText(question, question.answer)) + '</strong></p>' +
                  (question.note ? '<p class="review-whisper hand-font">💌 你的悄悄话：“' + escape(question.note) + '”</p>' : '') +
                  '</li>'
                ).join('') + '</ol></details>';
            }).join('')
          : '<p>还没有好友拆完你的礼盒，快把邀请卡发给朋友吧！</p>') +
      '</div>' +
      '<div class="card twilight-panel">' +
        '<h2>再次分享油画邀请卡</h2>' +
        linkField('发给好友的盲盒链接', invitation(id), '复制盲盒链接') +
        qrPanel +
      '</div>' +
    '</section>'
  );
  wireCopy();
  void showInvitationQR(id, quiz.author);
  const refresh = app.querySelector('#refresh');
  refresh.addEventListener('click', async () => {
    sfx.tap();
    refresh.disabled = true;
    try { await results(id); }
    catch (failure) { app.querySelector('.error').textContent = failure.message; }
    finally { refresh.disabled = false; }
  });
}

try {
  wireSfxToggle();
  wireMusic();
  addSnow();
  if (params.has('results')) await results(params.get('results'));
  else if (params.has('quiz')) await play(params.get('quiz'));
  else if (params.has('mine')) mine();
  else home();
} catch (failure) {
  setScene('mine');
  show('<section class="narrow gallery-stage"><div class="card twilight-panel"><h1>暂时无法打开</h1><p class="error">' +
    escape(failure.message) + '</p><a class="button wax-notched" href="/">返回首页</a></div></section>');
}
