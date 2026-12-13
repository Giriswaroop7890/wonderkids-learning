// Kid-friendly Web Speech API + Web Audio API Sound Effects

class SoundEngine {
  constructor() {
    this.muted = localStorage.getItem('wonderkids_muted') === 'true';
    this.ctx = null;
    this.voice = null;
    this._initVoices();
  }

  _initVoices() {
    if (!('speechSynthesis' in window)) return;
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      this.voice =
        voices.find((v) => /en[-_]US/i.test(v.lang) && /Samantha|Google US English|Alex|Victoria|Karen|Aria/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang)) ||
        voices[0];
    };
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }

  _ensureAudioCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('wonderkids_muted', String(this.muted));
    if (this.muted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    return this.muted;
  }

  speak(text, { rate = 0.88, pitch = 1.15, interrupt = true } = {}) {
    if (this.muted || !('speechSynthesis' in window)) return;
    try {
      if (interrupt) window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      if (this.voice) utter.voice = this.voice;
      utter.rate = rate;
      utter.pitch = pitch;
      utter.volume = 1;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech errors on restricted browsers
    }
  }

  playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.18, delay = 0) {
    if (this.muted) return;
    const ctx = this._ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPop() {
    if (this.muted) return;
    const ctx = this._ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.09);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playChime() {
    this.playTone(523.25, 0.16, 'triangle', 0.18, 0);
    this.playTone(659.25, 0.18, 'triangle', 0.18, 0.09);
    this.playTone(783.99, 0.25, 'triangle', 0.2, 0.18);
  }

  playBoing() {
    if (this.muted) return;
    const ctx = this._ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.18);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, 0.24, 'triangle', 0.2, i * 0.11));
  }

  playTrainWhistle() {
    this.playTone(587.33, 0.22, 'sawtooth', 0.08, 0);
    this.playTone(739.99, 0.22, 'sawtooth', 0.06, 0);
    this.playTone(587.33, 0.35, 'sawtooth', 0.08, 0.26);
    this.playTone(739.99, 0.35, 'sawtooth', 0.06, 0.26);
  }
}

export const sound = new SoundEngine();
