const SFX_STORAGE_KEY = 'christmas-sfx';

let audioCtx = null;
let noiseBuffer = null;

function readEnabled() {
  try {
    const raw = localStorage.getItem(SFX_STORAGE_KEY);
    return raw === null ? true : JSON.parse(raw) !== false;
  } catch {
    return true;
  }
}

let enabled = readEnabled();

function ensureContext() {
  if (!enabled) return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Unlock Web Audio promptly on iOS Safari / WeChat first touch gesture
if (typeof window !== 'undefined') {
  const unlock = () => {
    if (!enabled) return;
    const ctx = ensureContext();
    if (ctx && ctx.state === 'running') {
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('pointerdown', unlock);
    }
  };
  window.addEventListener('touchstart', unlock, { passive: true });
  window.addEventListener('pointerdown', unlock, { passive: true });
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.25);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function playBell(ctx, freq, delay, duration, peak = 0.09) {
  const start = ctx.currentTime + delay;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  const gain2 = ctx.createGain();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(freq, start);

  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq * 2, start);

  gain1.gain.setValueAtTime(0.0001, start);
  gain1.gain.linearRampToValueAtTime(peak, start + 0.008);
  gain1.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  gain2.gain.setValueAtTime(0.0001, start);
  gain2.gain.linearRampToValueAtTime(peak * 0.22, start + 0.005);
  gain2.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.6);

  osc1.connect(gain1).connect(ctx.destination);
  osc2.connect(gain2).connect(ctx.destination);

  osc1.start(start);
  osc2.start(start);
  osc1.stop(start + duration + 0.02);
  osc2.stop(start + duration * 0.65 + 0.02);
}

function playNoise(ctx, delay, duration, freq, q, peak) {
  const start = ctx.currentTime + delay;
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(freq, start);
  filter.Q.setValueAtTime(q, start);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(start);
  source.stop(start + duration + 0.02);
}

function playWood(ctx, startFreq, endFreq, delay, duration, peak = 0.08) {
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(startFreq, start);
  osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const sfx = {
  isEnabled() {
    return enabled;
  },

  setEnabled(next) {
    enabled = Boolean(next);
    try {
      localStorage.setItem(SFX_STORAGE_KEY, JSON.stringify(enabled));
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
    if (enabled) this.tap();
  },

  tap() {
    const ctx = ensureContext();
    if (!ctx) return;
    playWood(ctx, 420, 220, 0, 0.05, 0.055);
    playNoise(ctx, 0, 0.03, 2400, 1.8, 0.02);
  },

  dice() {
    const ctx = ensureContext();
    if (!ctx) return;
    playWood(ctx, 560, 310, 0, 0.045, 0.06);
    playWood(ctx, 640, 360, 0.065, 0.045, 0.055);
    playWood(ctx, 740, 420, 0.13, 0.055, 0.065);
  },

  unwrap() {
    const ctx = ensureContext();
    if (!ctx) return;
    playNoise(ctx, 0, 0.13, 2800, 1.4, 0.035);
    playBell(ctx, 587.33, 0.03, 0.34, 0.065); // D5
    playBell(ctx, 739.99, 0.1, 0.38, 0.07);   // F#5
    playBell(ctx, 880.0, 0.17, 0.48, 0.075);  // A5
  },

  stamp() {
    const ctx = ensureContext();
    if (!ctx) return;
    playWood(ctx, 155, 62, 0, 0.11, 0.12);
    playNoise(ctx, 0.015, 0.055, 1600, 1.2, 0.035);
  },

  pack() {
    const ctx = ensureContext();
    if (!ctx) return;
    // Soft paper tuck + satin ribbon sweep
    playNoise(ctx, 0, 0.14, 2100, 1.2, 0.032);
    playBell(ctx, 523.25, 0.06, 0.34, 0.055);
    playBell(ctx, 659.25, 0.16, 0.36, 0.06);
    playNoise(ctx, 0.48, 0.18, 3400, 1.6, 0.03);
    playBell(ctx, 783.99, 0.56, 0.42, 0.065);
  },

  correct(streak = 1) {
    const ctx = ensureContext();
    if (!ctx) return;
    const shift = Math.pow(2, Math.min(Math.max(streak - 1, 0), 6) / 12);
    const root = 523.25 * shift; // C5 upward with combo
    playBell(ctx, root, 0.04, 0.42, 0.08);
    playBell(ctx, root * 1.25, 0.11, 0.46, 0.085);
    playBell(ctx, root * 1.5, 0.18, 0.56, 0.09);
    playBell(ctx, root * 2, 0.25, 0.72, 0.065);
    if (streak >= 2) {
      playNoise(ctx, 0.22, 0.14, 6800, 3.0, 0.022);
    }
  },

  wrong() {
    const ctx = ensureContext();
    if (!ctx) return;
    playWood(ctx, 370, 330, 0.05, 0.16, 0.065);
    playWood(ctx, 293.66, 246.94, 0.17, 0.24, 0.06);
  },

  whisper() {
    const ctx = ensureContext();
    if (!ctx) return;
    playBell(ctx, 880, 0.02, 0.36, 0.04);
    playBell(ctx, 1174.66, 0.09, 0.48, 0.045);
  },

  fanfare(score = 10) {
    const ctx = ensureContext();
    if (!ctx) return;
    const notes = score >= 8
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]
      : score >= 5
        ? [523.25, 659.25, 783.99, 987.77, 1046.5]
        : [440, 523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      playBell(ctx, freq, i * 0.09, 0.75 + i * 0.08, 0.075);
    });
    playNoise(ctx, 0.18, 0.24, 7200, 2.8, 0.025);
  },
};
