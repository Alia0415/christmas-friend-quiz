export const ORNAMENT_SLOTS = [
  { x: 150, y: 108, tone: 'crimson' },
  { x: 122, y: 152, tone: 'gold' },
  { x: 178, y: 158, tone: 'amber' },
  { x: 104, y: 205, tone: 'crimson' },
  { x: 150, y: 198, tone: 'emerald' },
  { x: 196, y: 210, tone: 'gold' },
  { x: 86, y: 262, tone: 'amber' },
  { x: 130, y: 256, tone: 'crimson' },
  { x: 173, y: 262, tone: 'gold' },
  { x: 214, y: 268, tone: 'crimson' },
];

export function getTitleInfo(score, total = 10) {
  const ratio = total > 0 ? score / total : 0;
  if (ratio >= 1) {
    return {
      title: '平安夜灵魂双生',
      stamp: '天选默契',
      quote: '连落雪的节奏都一模一样，你们是圣诞奇迹本身。',
      accent: '#f5cc78',
    };
  }
  if (ratio >= 0.8) {
    return {
      title: '壁炉旁的首席知己',
      stamp: '暖炉知己',
      quote: '不必开口也懂彼此冷暖，是能一起烤棉花糖的默契。',
      accent: '#f2c16b',
    };
  }
  if (ratio >= 0.6) {
    return {
      title: '热红酒微醺搭子',
      stamp: '微醺默契',
      quote: '大部分心思都被你拆中啦，再来一杯热红酒就满分！',
      accent: '#e8a864',
    };
  }
  if (ratio >= 0.4) {
    return {
      title: '冬夜橱窗老熟人',
      stamp: '橱窗熟人',
      quote: '有几道小习惯还藏在礼物盒深处，记得多约几次饭！',
      accent: '#d9b583',
    };
  }
  if (ratio >= 0.2) {
    return {
      title: '雪地迷路小驯鹿',
      stamp: '迷路驯鹿',
      quote: '直觉稍微滑偏了一点雪坡，快读读 TA 留下的悄悄话！',
      accent: '#b9d4e8',
    };
  }
  return {
    title: '神秘圣诞盲盒客',
    stamp: '反向欧皇',
    quote: '精准避开所有标准答案，也是一种百里挑一的天赋！',
    accent: '#b6cce0',
  };
}

export function renderMiniTreeSvg(marks = [], { interactive = false, size = 'compact' } = {}) {
  const litCount = marks.filter((m) => m === true).length;
  const openedCount = marks.filter((m) => m === true || m === false).length;
  const starLit = openedCount >= 10 || litCount >= 6;
  const toneColors = {
    crimson: ['#e04f59', '#9d1f2a'],
    gold: ['#ffe39c', '#c98e30'],
    amber: ['#ffbe73', '#b85c23'],
    emerald: ['#7ee0b0', '#257c58'],
  };

  const ornaments = ORNAMENT_SLOTS.map((slot, idx) => {
    const state = marks[idx];
    const isHit = state === true;
    const isMiss = state === false;
    const [hi, lo] = toneColors[slot.tone];
    const cls = 'tree-ornament' + (isHit ? ' is-hit' : isMiss ? ' is-miss' : ' is-idle');
    const glow = isHit
      ? '<circle cx="' + slot.x + '" cy="' + slot.y + '" r="17" fill="' + hi + '" opacity="0.24" />'
      : '';
    const body = isHit
      ? '<circle cx="' + slot.x + '" cy="' + slot.y + '" r="9.8" fill="url(#orn-' + slot.tone + ')" stroke="#fff3cf" stroke-width="1.2" />' +
        '<circle cx="' + (slot.x - 3.2) + '" cy="' + (slot.y - 3.2) + '" r="2.3" fill="#fffaf0" opacity="0.72" />'
      : isMiss
        ? '<circle cx="' + slot.x + '" cy="' + slot.y + '" r="9.2" fill="#7ba3c2" stroke="#e4f3ff" stroke-width="1.2" />' +
          '<path d="M' + (slot.x - 4) + ' ' + slot.y + 'h8M' + slot.x + ' ' + (slot.y - 4) + 'v8M' +
          (slot.x - 2.8) + ' ' + (slot.y - 2.8) + 'l5.6 5.6M' + (slot.x + 2.8) + ' ' + (slot.y - 2.8) + 'l-5.6 5.6" stroke="#f6fbff" stroke-width="1.25" stroke-linecap="round" />'
        : '<circle cx="' + slot.x + '" cy="' + slot.y + '" r="7.5" fill="#17382c" stroke="#c8a86b" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="2.4 2" />';
    const darkText = slot.tone === 'gold' || slot.tone === 'amber';
    const label = size === 'large'
      ? '<text x="' + slot.x + '" y="' + (slot.y + 3.2) + '" text-anchor="middle" font-size="8.5" font-weight="800" fill="' +
        (isHit ? (darkText ? '#3a1f08' : '#fff8ec') : '#c8a86b') + '" opacity="' + (isHit ? '0.96' : '0.6') + '">' + (idx + 1) + '</text>'
      : '';
    return '<g class="' + cls + '" data-slot="' + idx + '">' + glow +
      '<rect x="' + (slot.x - 2.3) + '" y="' + (slot.y - 12) + '" width="4.6" height="3.2" rx="1" fill="#d9b775" opacity="' + (isHit || isMiss ? '0.95' : '0.4') + '" />' +
      body + (size === 'large' && !isMiss ? label : '') + '</g>';
  }).join('');

  return '<svg class="vintage-tree-svg ' + (size === 'large' ? 'is-large' : 'is-compact') + '" viewBox="0 0 300 340" role="img" aria-label="圣诞树点亮进度，已点亮 ' + litCount + ' 颗彩球">' +
    '<defs>' +
      '<radialGradient id="star-halo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff5c8" stop-opacity="0.95"/><stop offset="45%" stop-color="#f5c05e" stop-opacity="0.35"/><stop offset="100%" stop-color="#f5c05e" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="pine-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#27634b"/><stop offset="100%" stop-color="#133829"/></linearGradient>' +
      '<radialGradient id="orn-crimson" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ff8388"/><stop offset="55%" stop-color="#cb2b37"/><stop offset="100%" stop-color="#7c141d"/></radialGradient>' +
      '<radialGradient id="orn-gold" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#fff5cf"/><stop offset="55%" stop-color="#ebb44c"/><stop offset="100%" stop-color="#9e6918"/></radialGradient>' +
      '<radialGradient id="orn-amber" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffe1b0"/><stop offset="55%" stop-color="#de7e36"/><stop offset="100%" stop-color="#8b4214"/></radialGradient>' +
      '<radialGradient id="orn-emerald" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#b9f5d7"/><stop offset="55%" stop-color="#359c70"/><stop offset="100%" stop-color="#17593d"/></radialGradient>' +
    '</defs>' +
    '<ellipse cx="150" cy="316" rx="92" ry="15" fill="#e6f0f5" opacity="0.18"/>' +
    '<rect x="137" y="286" width="26" height="32" rx="4" fill="#5e3a24" stroke="#8b5d3e" stroke-width="1.5"/>' +
    '<path d="M150 62 L198 144 Q150 156 102 144 Z" fill="url(#pine-grad)" stroke="#d9b775" stroke-opacity="0.32" stroke-width="1.4"/>' +
    '<path d="M150 108 L216 206 Q150 222 84 206 Z" fill="url(#pine-grad)" stroke="#d9b775" stroke-opacity="0.32" stroke-width="1.4"/>' +
    '<path d="M150 162 L238 286 Q150 304 62 286 Z" fill="url(#pine-grad)" stroke="#d9b775" stroke-opacity="0.35" stroke-width="1.5"/>' +
    '<path d="M114 134 Q150 154 188 134 M96 192 Q150 218 206 192 M78 258 Q150 286 224 258" fill="none" stroke="#f0cd87" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" opacity="' + (0.35 + litCount * 0.06) + '"/>' +
    '<g class="tree-star' + (starLit ? ' is-lit' : '') + '">' +
      (starLit ? '<circle cx="150" cy="48" r="34" fill="url(#star-halo)"/>' : '') +
      '<path d="M150 22 L156.5 40 L175 42 L160.5 53 L165.5 71 L150 60.5 L134.5 71 L139.5 53 L125 42 L143.5 40 Z" fill="' + (starLit ? '#ffe59c' : '#586f67') + '" stroke="#f5d58e" stroke-width="1.5"/>' +
    '</g>' +
    ornaments +
    '<g opacity="0.9">' +
      '<rect x="84" y="295" width="26" height="20" rx="3" fill="#a82834" stroke="#f0cd87" stroke-width="1.2"/>' +
      '<path d="M97 295v20M84 305h26" stroke="#f0cd87" stroke-width="2"/>' +
      '<rect x="190" y="297" width="24" height="18" rx="3" fill="#c79238" stroke="#fff0c9" stroke-width="1.2"/>' +
      '<path d="M202 297v18M190 306h24" stroke="#8f1e29" stroke-width="2"/>' +
    '</g>' +
  '</svg>';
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

function wrapText(ctx, text, maxWidth) {
  const chars = Array.from(String(text || ''));
  const lines = [];
  let line = '';
  for (const ch of chars) {
    const next = line + ch;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawStarPath(ctx, cx, cy, outerR, innerR, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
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
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');
  const tier = getTitleInfo(score, total);
  const accuracy = total ? Math.round((score / total) * 100) : 0;

  // 1. Rich pine velvet background
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#0c231b');
  bg.addColorStop(0.45, '#133529');
  bg.addColorStop(1, '#091b15');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle warm candle glow behind tree
  const aura = ctx.createRadialGradient(450, 440, 30, 450, 440, 390);
  aura.addColorStop(0, 'rgba(245, 204, 122, 0.24)');
  aura.addColorStop(0.55, 'rgba(196, 138, 60, 0.08)');
  aura.addColorStop(1, 'rgba(12, 35, 27, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper grain overlay if available
  const grain = new Image();
  grain.src = '/grain.png';
  try {
    await grain.decode();
    ctx.save();
    ctx.globalAlpha = 0.22;
    const pattern = ctx.createPattern(grain, 'repeat');
    if (pattern) {
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.restore();
  } catch {
    // Continue cleanly without grain image.
  }

  // Soft snow speckles
  ctx.save();
  for (let i = 0; i < 64; i++) {
    const sx = ((i * 137.5) % 820) + 40;
    const sy = ((i * 93.7) % 720) + 60;
    const sr = 1.2 + (i % 4) * 0.85;
    ctx.fillStyle = 'rgba(255, 246, 226, ' + (0.12 + (i % 5) * 0.07) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. Vintage double gold frame & corner flourishes
  ctx.strokeStyle = '#d4b270';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  ctx.strokeStyle = 'rgba(212, 178, 112, 0.42)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

  const corners = [
    [54, 54],
    [canvas.width - 54, 54],
    [54, canvas.height - 54],
    [canvas.width - 54, canvas.height - 54],
  ];
  ctx.fillStyle = '#e7c680';
  ctx.font = '20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [cx, cy] of corners) {
    ctx.fillText('✦', cx, cy);
  }

  // 3. Top Header
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#e6c57e';
  ctx.font = '700 22px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText('✦  圣诞默契局 · 专属纪念树  ✦', 450, 96);

  ctx.fillStyle = '#fff3db';
  ctx.font = '900 48px "Songti SC", "Noto Serif SC", SimSun, Georgia, serif';
  ctx.fillText(quizTitle, 450, 152, 740);

  // 4. Illustrated Vintage Christmas Tree (scaled centered in y: 185..735)
  const treeOffsetX = 150;
  const treeOffsetY = 175;
  const scale = 2.0; // maps 300x340 -> 600x680 (centered at x=450)
  const tx = (v) => treeOffsetX + v * scale;
  const ty = (v) => treeOffsetY + v * scale;

  // Snowy ground under tree
  const snowGrad = ctx.createRadialGradient(450, ty(304), 20, 450, ty(308), 240);
  snowGrad.addColorStop(0, 'rgba(244, 248, 252, 0.34)');
  snowGrad.addColorStop(1, 'rgba(244, 248, 252, 0)');
  ctx.fillStyle = snowGrad;
  ctx.beginPath();
  ctx.ellipse(450, ty(305), 240, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Trunk
  ctx.fillStyle = '#5c3822';
  ctx.strokeStyle = '#926444';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, tx(136), ty(278), 56, 62, 8);
  ctx.fill();
  ctx.stroke();

  // Three lush pine tiers
  const tiers = [
    { topY: 158, botY: 282, halfW: 94 },
    { topY: 106, botY: 204, halfW: 72 },
    { topY: 60, botY: 144, halfW: 52 },
  ];
  for (const t of tiers) {
    const grad = ctx.createLinearGradient(450, ty(t.topY), 450, ty(t.botY));
    grad.addColorStop(0, '#2a6b50');
    grad.addColorStop(0.65, '#1a4c38');
    grad.addColorStop(1, '#113326');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(450, ty(t.topY));
    ctx.lineTo(tx(150 + t.halfW), ty(t.botY));
    ctx.quadraticCurveTo(450, ty(t.botY + 22), tx(150 - t.halfW), ty(t.botY));
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(235, 203, 134, 0.38)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  // Golden draped garlands
  ctx.save();
  ctx.strokeStyle = 'rgba(245, 212, 138, 0.65)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([7, 9]);
  const garlands = [
    [112, 132, 150, 156, 188, 132],
    [94, 190, 150, 220, 206, 190],
    [74, 254, 150, 286, 226, 254],
  ];
  for (const [x1, y1, cx, cy, x2, y2] of garlands) {
    ctx.beginPath();
    ctx.moveTo(tx(x1), ty(y1));
    ctx.quadraticCurveTo(tx(cx), ty(cy), tx(x2), ty(y2));
    ctx.stroke();
  }
  ctx.restore();

  // Wrapped gifts under tree
  const gifts = [
    { x: 300, y: 748, w: 66, h: 48, fill: '#9f2330', ribbon: '#f0cd87' },
    { x: 376, y: 762, w: 48, h: 36, fill: '#224f70', ribbon: '#f5d99b' },
    { x: 528, y: 750, w: 64, h: 46, fill: '#c88d31', ribbon: '#8f1d28' },
  ];
  for (const g of gifts) {
    ctx.fillStyle = g.fill;
    ctx.strokeStyle = 'rgba(255, 240, 204, 0.45)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, g.x, g.y, g.w, g.h, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = g.ribbon;
    ctx.fillRect(g.x + g.w / 2 - 4, g.y, 8, g.h);
    ctx.fillRect(g.x, g.y + g.h / 2 - 4, g.w, 8);
  }

  // Tree topper Bethlehem star
  const starX = 450;
  const starY = ty(44);
  const starAuraR = 44 + score * 6.5;
  const starAura = ctx.createRadialGradient(starX, starY, 6, starX, starY, starAuraR);
  starAura.addColorStop(0, 'rgba(255, 246, 200, 0.95)');
  starAura.addColorStop(0.42, 'rgba(246, 198, 99, 0.45)');
  starAura.addColorStop(1, 'rgba(246, 198, 99, 0)');
  ctx.fillStyle = starAura;
  ctx.beginPath();
  ctx.arc(starX, starY, starAuraR, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  drawStarPath(ctx, starX, starY, 36, 15, 5);
  const starFill = ctx.createLinearGradient(starX, starY - 36, starX, starY + 36);
  starFill.addColorStop(0, '#fff7d4');
  starFill.addColorStop(0.6, '#f4c564');
  starFill.addColorStop(1, '#c98827');
  ctx.fillStyle = starFill;
  ctx.fill();
  ctx.strokeStyle = '#fff5d6';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // 10 Personalized Ornaments (matching marks[0..9])
  const ornamentPalette = {
    crimson: ['#ff8a8f', '#c92734', '#79111a'],
    gold: ['#fff6d2', '#ebaf45', '#966114'],
    amber: ['#ffe0b2', '#de7a32', '#873e11'],
    emerald: ['#b5f7d5', '#349b6d', '#155437'],
  };

  ORNAMENT_SLOTS.forEach((slot, i) => {
    const ox = tx(slot.x);
    const oy = ty(slot.y);
    const hit = marks[i] === true;
    const r = hit ? 21 : 19;

    // Brass hanger cap
    ctx.fillStyle = '#e0be78';
    ctx.fillRect(ox - 5, oy - r - 6, 10, 7);

    if (hit) {
      const [c0, c1, c2] = ornamentPalette[slot.tone];
      // Glow halo
      const halo = ctx.createRadialGradient(ox, oy, 4, ox, oy, r * 2.1);
      halo.addColorStop(0, 'rgba(255, 224, 152, 0.45)');
      halo.addColorStop(1, 'rgba(255, 224, 152, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ox, oy, r * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Glass bauble
      const ballGrad = ctx.createRadialGradient(ox - 7, oy - 7, 2, ox, oy, r);
      ballGrad.addColorStop(0, c0);
      ballGrad.addColorStop(0.55, c1);
      ballGrad.addColorStop(1, c2);
      ctx.fillStyle = ballGrad;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 245, 214, 0.78)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Specular highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.ellipse(ox - 6, oy - 7, 5, 3, -0.5, 0, Math.PI * 2);
      ctx.fill();

      // Tiny number with high contrast per ornament tone
      const isLightBall = slot.tone === 'gold' || slot.tone === 'amber';
      ctx.fillStyle = isLightBall ? '#3a1e08' : '#fff9ec';
      ctx.font = '700 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), ox, oy + 2);
    } else {
      // Frosted snowball ornament for missed question
      const iceGrad = ctx.createRadialGradient(ox - 5, oy - 5, 2, ox, oy, r);
      iceGrad.addColorStop(0, '#eef7ff');
      iceGrad.addColorStop(0.6, '#90b6d1');
      iceGrad.addColorStop(1, '#4c6d87');
      ctx.fillStyle = iceGrad;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(229, 244, 255, 0.8)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Snowflake cross
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox - 7, oy);
      ctx.lineTo(ox + 7, oy);
      ctx.moveTo(ox, oy - 7);
      ctx.lineTo(ox, oy + 7);
      ctx.moveTo(ox - 5, oy - 5);
      ctx.lineTo(ox + 5, oy + 5);
      ctx.moveTo(ox + 5, oy - 5);
      ctx.lineTo(ox - 5, oy + 5);
      ctx.stroke();
    }
  });

  // 5. Bottom Vintage Parchment Plaque
  const plaqueX = 72;
  const plaqueY = 816;
  const plaqueW = 756;
  const plaqueH = 404;

  ctx.save();
  ctx.shadowColor = 'rgba(4, 12, 9, 0.55)';
  ctx.shadowBlur = 28;
  ctx.shadowOffsetY = 12;
  const paper = ctx.createLinearGradient(plaqueX, plaqueY, plaqueX, plaqueY + plaqueH);
  paper.addColorStop(0, '#faf2e2');
  paper.addColorStop(1, '#ede0c7');
  ctx.fillStyle = paper;
  drawRoundedRect(ctx, plaqueX, plaqueY, plaqueW, plaqueH, 16);
  ctx.fill();
  ctx.restore();

  // Plaque inner double frame
  ctx.strokeStyle = '#c09c5a';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, plaqueX + 12, plaqueY + 12, plaqueW - 24, plaqueH - 24, 10);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(158, 121, 61, 0.35)';
  ctx.lineWidth = 1.2;
  drawRoundedRect(ctx, plaqueX + 20, plaqueY + 20, plaqueW - 40, plaqueH - 40, 7);
  ctx.stroke();

  // Wax Seal Stamp (top-right inside plaque)
  const sealX = plaqueX + plaqueW - 88;
  const sealY = plaqueY + 86;
  ctx.save();
  ctx.translate(sealX, sealY);
  ctx.rotate(0.12);
  ctx.shadowColor = 'rgba(72, 14, 19, 0.38)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  // Irregular wax rim
  ctx.fillStyle = '#9c202c';
  ctx.beginPath();
  for (let a = 0; a < 24; a++) {
    const ang = (a / 24) * Math.PI * 2;
    const rad = 46 + Math.sin(a * 3) * 3.5 + Math.cos(a * 5) * 2;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = 'rgba(255, 224, 179, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#fde8c5';
  ctx.font = '700 18px "Songti SC", "Noto Serif SC", SimSun, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tier.stamp.slice(0, 2), 0, -10);
  ctx.fillText(tier.stamp.slice(2, 4), 0, 12);
  ctx.restore();

  // Plaque text content
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // Big Score
  ctx.fillStyle = '#9b212d';
  ctx.font = '700 92px Georgia, "Songti SC", serif';
  const scoreStr = String(score);
  const totalStr = ' / ' + total;
  const scoreW = ctx.measureText(scoreStr).width;
  ctx.font = '600 40px Georgia, serif';
  const totalW = ctx.measureText(totalStr).width;
  const startX = 450 - (scoreW + totalW) / 2;

  ctx.textAlign = 'left';
  ctx.font = '700 92px Georgia, "Songti SC", serif';
  ctx.fillStyle = '#9b212d';
  ctx.fillText(scoreStr, startX, plaqueY + 118);
  ctx.font = '600 40px Georgia, serif';
  ctx.fillStyle = '#8b683b';
  ctx.fillText(totalStr, startX + scoreW, plaqueY + 110);

  // Title Ribbon
  ctx.textAlign = 'center';
  ctx.fillStyle = '#183d2e';
  ctx.font = '900 38px "Songti SC", "Noto Serif SC", SimSun, serif';
  ctx.fillText('✦ ' + tier.title + ' ✦', 450, plaqueY + 178, 580);

  // Quote (wrapped)
  ctx.fillStyle = '#4c3e32';
  ctx.font = '500 24px "PingFang SC", "Microsoft YaHei", sans-serif';
  const quoteLines = wrapText(ctx, tier.quote, 600);
  quoteLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, 450, plaqueY + 226 + idx * 34);
  });

  // Divider line
  ctx.strokeStyle = 'rgba(164, 130, 74, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(plaqueX + 90, plaqueY + 292);
  ctx.lineTo(plaqueX + plaqueW - 90, plaqueY + 292);
  ctx.stroke();

  // Signature Footer inside Plaque
  const who = [
    playerName ? '拆盒人：' + playerName : '',
    author ? '出题人：' + author : '',
  ].filter(Boolean).join('   ·   ');
  ctx.fillStyle = '#6c563f';
  ctx.font = '700 22px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillText(who || '圣诞默契挑战纪念卡', 450, plaqueY + 334, 660);

  ctx.fillStyle = '#997d5a';
  ctx.font = '600 18px "PingFang SC", "Microsoft YaHei", sans-serif';
  const hitCount = marks.filter(Boolean).length;
  ctx.fillText('点亮 ' + hitCount + ' 颗暖光彩球 · 正确率 ' + accuracy + '%', 450, plaqueY + 366);

  return canvas;
}
