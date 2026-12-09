/* Web Audio API — 模拟木质剑玉清脆敲击与止剑音效（零外部音频依赖） */

class KendamaSound {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    try {
      const saved = localStorage.getItem("kmti_sound");
      if (saved === "off") this.enabled = false;
    } catch (_) {}
  }

  ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem("kmti_sound", this.enabled ? "on" : "off");
    } catch (_) {}
    if (this.enabled) this.playWoodClick(540);
    return this.enabled;
  }

  /* 清脆的“笃！”木皿接球声 */
  playWoodClick(baseFreq = 460) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq * 1.45, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 0.045);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(baseFreq * 2.3, now);
    osc2.frequency.exponentialRampToValueAtTime(baseFreq * 1.1, now + 0.03);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(baseFreq * 1.6, now);
    filter.Q.setValueAtTime(3.2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.085);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.095);
    osc2.stop(now + 0.095);
  }

  /* 轻柔翻页/返回声 */
  playBack() {
    this.playWoodClick(340);
  }

  /* 止剑瞬间的“咔嗒—叮！”三连脆响 */
  playSpikeReveal() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    [440, 620, 820].forEach((freq, i) => {
      setTimeout(() => this.playWoodClick(freq), i * 85);
    });
  }
}

export const soundFX = new KendamaSound();
