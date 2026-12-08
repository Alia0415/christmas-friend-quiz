// Normalized (0..1) bough ornament coordinates tailored to public/oil-tree.png
export const OIL_TREE_SLOTS = [
  { x: 0.45, y: 0.25, tone: 'gold' },
  { x: 0.59, y: 0.32, tone: 'crimson' },
  { x: 0.36, y: 0.42, tone: 'crimson' },
  { x: 0.52, y: 0.45, tone: 'gold' },
  { x: 0.65, y: 0.49, tone: 'amber' },
  { x: 0.29, y: 0.58, tone: 'amber' },
  { x: 0.47, y: 0.60, tone: 'crimson' },
  { x: 0.70, y: 0.64, tone: 'gold' },
  { x: 0.34, y: 0.72, tone: 'gold' },
  { x: 0.63, y: 0.74, tone: 'crimson' },
];

export function getTitleInfo(score, total = 10) {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 1) {
    return {
      title: '平安夜灵魂双生',
      stamp: '天选默契',
      quote: '连落雪的节奏都一模一样，你们是圣诞奇迹本身。',
    };
  }
  if (ratio >= 0.8) {
    return {
      title: '壁炉旁的首席知己',
      stamp: '暖炉知己',
      quote: '不必开口也懂彼此冷暖，是能一起烤棉花糖的默契。',
    };
  }
  if (ratio >= 0.6) {
    return {
      title: '热红酒微醺搭子',
      stamp: '微醺默契',
      quote: '大部分心思都被你拆中啦，再来一杯热红酒就满分！',
    };
  }
  if (ratio >= 0.4) {
    return {
      title: '冬夜橱窗老熟人',
      stamp: '橱窗熟人',
      quote: '有几道小习惯还藏在礼物盒深处，记得多约几次饭！',
    };
  }
  if (ratio >= 0.2) {
    return {
      title: '雪地迷路小驯鹿',
      stamp: '迷路驯鹿',
      quote: '直觉稍微滑偏了一点雪坡，快读读 TA 留下的悄悄话！',
    };
  }
  return {
    title: '神秘圣诞盲盒客',
    stamp: '反向欧皇',
    quote: '精准避开所有标准答案，也是一种百里挑一的天赋！',
  };
}

export function renderOilTreeWidget(marks = [], { variant = 'arch' } = {}) {
  const litCount = marks.filter((m) => m === true).length;
  const openedCount = marks.filter((m) => typeof m === 'boolean').length;
  const starLit = openedCount >= 10 || litCount >= 5;

  const ornaments = OIL_TREE_SLOTS.map((slot, idx) => {
    const state = marks[idx];
    const cls = state === true
      ? 'oil-orn is-hit tone-' + slot.tone
      : state === false
        ? 'oil-orn is-miss'
        : 'oil-orn is-idle';
    const content = state === false ? '❄' : (variant === 'poster' && state === true ? String(idx + 1) : '');
    return '<span class="' + cls + '" style="left:' + (slot.x * 100).toFixed(1) + '%;top:' + (slot.y * 100).toFixed(1) +
      '%" aria-hidden="true">' + content + '</span>';
  }).join('');

  return '<div class="oil-tree-stage is-' + variant + '" role="img" aria-label="油画圣诞树，已点亮 ' + litCount + ' 颗暖光彩球">' +
    '<div class="oil-tree-figure">' +
      '<span class="oil-star-aura' + (starLit ? ' is-lit' : '') + '" aria-hidden="true"></span>' +
      '<img class="oil-tree-img" src="/oil-tree.png" alt="">' +
      ornaments +
    '</div>' +
  '</div>';
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.decode().then(() => resolve(img)).catch(() => resolve(null));
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawNotchedRect(ctx, x, y, w, h, c) {
  ctx.beginPath();
  ctx.moveTo(x + c, y);
  ctx.lineTo(x + w - c, y);
  ctx.arc(x + w, y, c, Math.PI, Math.PI / 2, true);
  ctx.lineTo(x + w, y + h - c);
  ctx.arc(x + w, y + h, c, -Math.PI / 2, Math.PI, true);
  ctx.lineTo(x + c, y + h);
  ctx.arc(x, y + h, c, 0, -Math.PI / 2, true);
  ctx.lineTo(x, y + c);
  ctx.arc(x, y, c, Math.PI / 2, 0, true);
  ctx.closePath();
}

function drawStar(ctx, cx, cy, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawSnowflake(ctx, cx, cy, r, color = '#ffffff', lw = 2.2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI / 4) * i;
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(a) * r, cy - Math.sin(a) * r);
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();
}

function wrapText(ctx, text, maxWidth) {
  const chars = Array.from(String(text || ''));
  const noLineStart = new Set(['”', '’', '！', '？', '。', '，', '、', '；', '：', '）', '】', '》', '～', '!', '?', '.', ',']);
  const lines = [];
  let line = '';
  for (const ch of chars) {
    const next = line + ch;
    if (ctx.measureText(next).width > maxWidth && line && !noLineStart.has(ch)) {
      lines.push(line);
      line = ch;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function drawTreeKeepsakeCard({
  quizTitle = '你有多懂我？',
  author = '',
  playerName = '',
  score = 0,
  marks = [],
  total = 10,
}) {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1320;
  const ctx = canvas.getContext('2d');
  const tier = getTitleInfo(score, total);
  const accuracy = total ? Math.round((score / total) * 100) : 0;

  const [rooftops, oilTree, grain] = await Promise.all([
    loadImage('/oil-rooftops.jpg'),
    loadImage('/oil-tree.png'),
    loadImage('/grain.png'),
  ]);

  // 1. Cream cotton-canvas gallery card outer backdrop
  const cardBg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  cardBg.addColorStop(0, '#fcf6e9');
  cardBg.addColorStop(0.55, '#f7ebd5');
  cardBg.addColorStop(1, '#efe0c3');
  ctx.fillStyle = cardBg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (grain) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    const pat = ctx.createPattern(grain, 'repeat');
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.restore();
  }

  // Outer antique gold double frame with notched corners
  ctx.strokeStyle = '#c8a363';
  ctx.lineWidth = 3;
  drawNotchedRect(ctx, 24, 24, canvas.width - 48, canvas.height - 48, 22);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(180, 141, 78, 0.45)';
  ctx.lineWidth = 1.4;
  drawNotchedRect(ctx, 35, 35, canvas.width - 70, canvas.height - 70, 16);
  ctx.stroke();

  // Corner filigree stars
  ctx.fillStyle = '#c39952';
  ctx.font = '22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [cx, cy] of [[52, 52], [848, 52], [52, 1268], [848, 1268]]) {
    ctx.fillText('✦', cx, cy);
  }

  // 2. Upper Oil-Painting Window (y: 52..754)
  const winX = 52;
  const winY = 52;
  const winW = 796;
  const winH = 700;

  ctx.save();
  drawRoundedRect(ctx, winX, winY, winW, winH, 14);
  ctx.clip();

  // Twilight rooftops oil painting backdrop
  if (rooftops) {
    const scaleCover = Math.max(winW / rooftops.width, winH / rooftops.height);
    const dw = rooftops.width * scaleCover;
    const dh = rooftops.height * scaleCover;
    const dx = winX + (winW - dw) / 2;
    const dy = winY - 12;
    ctx.drawImage(rooftops, dx, dy, dw, dh);
  } else {
    const sky = ctx.createLinearGradient(0, winY, 0, winY + winH);
    sky.addColorStop(0, '#1f3b73');
    sky.addColorStop(0.55, '#596aa8');
    sky.addColorStop(1, '#c3b6de');
    ctx.fillStyle = sky;
    ctx.fillRect(winX, winY, winW, winH);
  }

  // Soft dreamy lavender snow mist at base & subtle twilight top veil for header
  const topVeil = ctx.createLinearGradient(0, winY, 0, winY + 155);
  topVeil.addColorStop(0, 'rgba(20, 39, 82, 0.56)');
  topVeil.addColorStop(1, 'rgba(20, 39, 82, 0)');
  ctx.fillStyle = topVeil;
  ctx.fillRect(winX, winY, winW, 155);

  const botMist = ctx.createLinearGradient(0, winY + winH - 180, 0, winY + winH);
  botMist.addColorStop(0, 'rgba(229, 218, 240, 0)');
  botMist.addColorStop(0.7, 'rgba(229, 220, 242, 0.62)');
  botMist.addColorStop(1, 'rgba(248, 239, 224, 0.92)');
  ctx.fillStyle = botMist;
  ctx.fillRect(winX, winY + winH - 180, winW, 180);

  const HAND_FONT = '"Kaiti SC", "STKaiti", "KaiTi", "BiauKai", "FangSong", "Songti SC", serif';
  // Header caption inside oil window
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(13, 25, 56, 0.72)';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#fde4a9';
  ctx.font = '700 23px ' + HAND_FONT;
  ctx.fillText('✦  圣诞默契局 · 雪夜油画纪念树  ✦', 450, winY + 46);

  ctx.fillStyle = '#fff8eb';
  ctx.font = '900 38px ' + HAND_FONT;
  ctx.fillText(quizTitle, 450, winY + 94, 700);
  ctx.shadowBlur = 0;

  // Draw the HD impasto transparent oil Christmas tree
  const treeH = 588;
  const treeW = oilTree ? Math.round((oilTree.width / oilTree.height) * treeH) : 450;
  const treeX = Math.round((canvas.width - treeW) / 2);
  const treeY = winY + winH - treeH - 14;

  // Warm golden aura behind tree star & tree
  const starCx = treeX + treeW * 0.5;
  const starCy = treeY + treeH * 0.08;
  const starHaloR = 54 + score * 7;
  const starHalo = ctx.createRadialGradient(starCx, starCy, 8, starCx, starCy, starHaloR);
  starHalo.addColorStop(0, 'rgba(255, 246, 198, 0.92)');
  starHalo.addColorStop(0.42, 'rgba(247, 197, 94, 0.42)');
  starHalo.addColorStop(1, 'rgba(247, 197, 94, 0)');
  ctx.fillStyle = starHalo;
  ctx.beginPath();
  ctx.arc(starCx, starCy, starHaloR, 0, Math.PI * 2);
  ctx.fill();

  // Soft snow shadow grounding the tree pot
  const groundShadow = ctx.createRadialGradient(450, treeY + treeH - 8, 12, 450, treeY + treeH - 8, 165);
  groundShadow.addColorStop(0, 'rgba(42, 52, 92, 0.34)');
  groundShadow.addColorStop(1, 'rgba(42, 52, 92, 0)');
  ctx.fillStyle = groundShadow;
  ctx.beginPath();
  ctx.ellipse(450, treeY + treeH - 6, 165, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  if (oilTree) {
    ctx.drawImage(oilTree, treeX, treeY, treeW, treeH);
  }

  // Overlay the 10 personalized ornaments on the oil tree boughs
  const baubleTones = {
    gold: ['#fff6d2', '#f0b649', '#9c6115'],
    crimson: ['#ff8d90', '#cb2836', '#7a1019'],
    amber: ['#ffe4b3', '#e58333', '#8c3f11'],
  };

  OIL_TREE_SLOTS.forEach((slot, i) => {
    const ox = treeX + slot.x * treeW;
    const oy = treeY + slot.y * treeH;
    const hit = marks[i] === true;
    const r = hit ? 20 : 18;

    if (hit) {
      const [c0, c1, c2] = baubleTones[slot.tone];
      const halo = ctx.createRadialGradient(ox, oy, 4, ox, oy, r * 2.2);
      halo.addColorStop(0, 'rgba(255, 224, 146, 0.56)');
      halo.addColorStop(1, 'rgba(255, 224, 146, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ox, oy, r * 2.2, 0, Math.PI * 2);
      ctx.fill();

      const grad = ctx.createRadialGradient(ox - 6, oy - 6, 2, ox, oy, r);
      grad.addColorStop(0, c0);
      grad.addColorStop(0.55, c1);
      grad.addColorStop(1, c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 245, 214, 0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.ellipse(ox - 5.5, oy - 6.5, 4.6, 2.8, -0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = slot.tone === 'crimson' ? '#fff9ee' : '#3d1f07';
      ctx.font = '700 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), ox, oy + 1.5);
    } else {
      // Frosted lavender-blue snowflake ornament
      const iceHalo = ctx.createRadialGradient(ox, oy, 3, ox, oy, r * 1.8);
      iceHalo.addColorStop(0, 'rgba(218, 232, 255, 0.55)');
      iceHalo.addColorStop(1, 'rgba(218, 232, 255, 0)');
      ctx.fillStyle = iceHalo;
      ctx.beginPath();
      ctx.arc(ox, oy, r * 1.8, 0, Math.PI * 2);
      ctx.fill();

      const iceGrad = ctx.createRadialGradient(ox - 5, oy - 5, 2, ox, oy, r);
      iceGrad.addColorStop(0, '#f2f7ff');
      iceGrad.addColorStop(0.6, '#9cb5df');
      iceGrad.addColorStop(1, '#5872a6');
      ctx.fillStyle = iceGrad;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 247, 255, 0.88)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      drawSnowflake(ctx, ox, oy, 8.5, '#ffffff', 2.0);
    }
  });

  // Gentle painted snow dabs over painting
  for (let i = 0; i < 42; i++) {
    const sx = winX + ((i * 173.3) % winW);
    const sy = winY + ((i * 97.1) % (winH - 60));
    const sr = 1.5 + (i % 4) * 1.1;
    ctx.fillStyle = 'rgba(255, 250, 242, ' + (0.28 + (i % 4) * 0.14) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Golden border around painting window
  ctx.strokeStyle = 'rgba(203, 165, 102, 0.85)';
  ctx.lineWidth = 2.4;
  drawRoundedRect(ctx, winX, winY, winW, winH, 14);
  ctx.stroke();

  // 3. Sculpted Cranberry Wax Seal straddling the right painting-plaque seam
  const sealX = 766;
  const sealY = winY + winH - 6;
  ctx.save();
  ctx.translate(sealX, sealY);
  ctx.rotate(0.11);
  ctx.shadowColor = 'rgba(72, 12, 20, 0.42)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  const waxGrad = ctx.createRadialGradient(-14, -14, 6, 0, 0, 56);
  waxGrad.addColorStop(0, '#ce3542');
  waxGrad.addColorStop(0.65, '#9b1c28');
  waxGrad.addColorStop(1, '#680f18');
  ctx.fillStyle = waxGrad;
  ctx.beginPath();
  for (let a = 0; a < 28; a++) {
    const ang = (a / 28) * Math.PI * 2;
    const rad = 52 + Math.sin(a * 3) * 3.8 + Math.cos(a * 5) * 2.2;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = 'rgba(255, 224, 174, 0.58)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 41, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffeed0';
  ctx.font = '700 21px ' + HAND_FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tier.stamp.slice(0, 2), 0, -11);
  ctx.fillText(tier.stamp.slice(2, 4), 0, 13);
  ctx.restore();

  // 4. Lower Cream Parchment Score Plaque Content (y: 780..1245)
  ctx.textBaseline = 'alphabetic';

  // Big Score
  const scoreStr = String(score);
  const totalStr = ' / ' + total;
  ctx.font = '700 102px Georgia, serif';
  const scoreW = ctx.measureText(scoreStr).width;
  ctx.font = '600 44px Georgia, serif';
  const totalW = ctx.measureText(totalStr).width;
  const sxStart = 450 - (scoreW + totalW) / 2;

  ctx.textAlign = 'left';
  ctx.font = '700 102px Georgia, serif';
  ctx.fillStyle = '#8e1c28';
  ctx.fillText(scoreStr, sxStart, 882);
  ctx.font = '600 44px Georgia, serif';
  ctx.fillStyle = '#9c7847';
  ctx.fillText(totalStr, sxStart + scoreW, 874);

  // Friendship Title
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1f2e4d';
  ctx.font = '900 44px ' + HAND_FONT;
  ctx.fillText('✦ ' + tier.title + ' ✦', 450, 956, 720);

  // Cozy Handwritten Quote
  ctx.fillStyle = '#4e3c2e';
  ctx.font = '600 27px ' + HAND_FONT;
  const quoteLines = wrapText(ctx, '“' + tier.quote + '”', 720);
  quoteLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, 450, 1014 + idx * 38);
  });

  // Hairline Divider
  ctx.strokeStyle = 'rgba(176, 139, 80, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(140, 1084);
  ctx.lineTo(760, 1084);
  ctx.stroke();

  // Player & Author Signature
  const who = [
    playerName ? '拆盒人：' + playerName : '',
    author ? '出题人：' + author : '',
    '正确率 ' + accuracy + '%',
  ].filter(Boolean).join('   ·   ');
  ctx.fillStyle = '#6c553d';
  ctx.font = '700 24px ' + HAND_FONT;
  ctx.fillText(who, 450, 1130, 740);

  // Exact 10-icon row (matches marks[0..9] strictly 1-to-1!)
  const iconCount = marks.length || total;
  const iconSpacing = 54;
  const rowStartX = 450 - ((iconCount - 1) * iconSpacing) / 2;
  const rowY = 1192;
  for (let i = 0; i < iconCount; i++) {
    const ix = rowStartX + i * iconSpacing;
    if (marks[i]) {
      ctx.save();
      drawStar(ctx, ix, rowY, 16, 7.5);
      const sg = ctx.createLinearGradient(ix, rowY - 16, ix, rowY + 16);
      sg.addColorStop(0, '#ffe89c');
      sg.addColorStop(0.6, '#e7ad44');
      sg.addColorStop(1, '#b6781f');
      ctx.fillStyle = sg;
      ctx.fill();
      ctx.strokeStyle = '#fff5cf';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = 'rgba(127, 152, 206, 0.25)';
      ctx.beginPath();
      ctx.arc(ix, rowY, 15, 0, Math.PI * 2);
      ctx.fill();
      drawSnowflake(ctx, ix, rowY, 11.5, '#6882bd', 2.2);
      ctx.restore();
    }
  }

  return canvas;
}
