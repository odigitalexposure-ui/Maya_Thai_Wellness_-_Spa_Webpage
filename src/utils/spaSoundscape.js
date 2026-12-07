// Synthesizes a gentle, unique Thai spa ambient soundscape using the Web Audio API:
// - Warm pentatonic harmonic pad (174 Hz / 261.6 Hz / 392 Hz)
// - Soft filtered water & silk breeze texture
// - Occasional distant brass singing-bowl chimes

class SpaSoundscape {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.nodes = [];
    this.chimeTimer = null;
    this.isPlaying = false;
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
  }

  createNoiseBuffer(seconds = 4) {
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * seconds;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    // Warm brown-ish noise for gentle water / breeze ambience
    let lastOut = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.2;
    }
    return buffer;
  }

  triggerChime() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const pentatonicNotes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    const freq = pentatonicNotes[Math.floor(Math.random() * pentatonicNotes.length)];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const chimeGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    chimeGain.gain.setValueAtTime(0.0001, now);
    chimeGain.gain.linearRampToValueAtTime(0.035, now + 0.35);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 6.5);

    osc.connect(chimeGain);
    chimeGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 6.8);
  }

  isSuspended() {
    return !this.ctx || this.ctx.state === 'suspended';
  }

  async resumeIfNeeded() {
    if (!this.ctx || !this.isPlaying) return false;
    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
        if (this.masterGain && this.isPlaying) {
          const now = this.ctx.currentTime;
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setTargetAtTime(0.85, now, 0.35);
        }
        return this.ctx.state === 'running';
      } catch {
        return false;
      }
    }
    return this.ctx.state === 'running';
  }

  start() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;
    const now = this.ctx.currentTime;

    // 1. Warm Harmonic Drone Pad
    const droneFreqs = [174.0, 261.63, 392.0];
    droneFreqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      const baseLevel = idx === 0 ? 0.045 : 0.018;
      gain.gain.setValueAtTime(baseLevel, now);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.07 + idx * 0.025, now);
      lfoGain.gain.setValueAtTime(baseLevel * 0.35, now);

      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      lfo.start(now);
      this.nodes.push(osc, lfo, gain, lfoGain);
    });

    // 2. Soft Filtered Water / Breeze Layer
    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = this.createNoiseBuffer(5);
    noiseSource.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(360, now);

    const filterLfo = this.ctx.createOscillator();
    const filterLfoGain = this.ctx.createGain();
    filterLfo.frequency.setValueAtTime(0.06, now);
    filterLfoGain.gain.setValueAtTime(110, now);
    filterLfo.connect(filterLfoGain);
    filterLfoGain.connect(filter.frequency);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.065, now);

    noiseSource.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);

    noiseSource.start(now);
    filterLfo.start(now);
    this.nodes.push(noiseSource, filter, filterLfo, filterLfoGain, noiseGain);

    // Smooth fade-in using setTargetAtTime so it always reaches 0.85 even if resumed later
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.85, now, 0.45);

    // 3. Occasional Brass Singing-Bowl Chimes
    this.triggerChime();
    this.chimeTimer = setInterval(() => {
      this.triggerChime();
    }, 9500);

    return true;
  }

  stop() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    this.isPlaying = false;

    if (this.chimeTimer) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);

    const nodesToStop = [...this.nodes];
    this.nodes = [];

    setTimeout(() => {
      nodesToStop.forEach((node) => {
        try {
          if (typeof node.stop === 'function') node.stop();
          node.disconnect();
        } catch {
          // Ignore already stopped audio nodes
        }
      });
    }, 550);
  }
}

export const spaSoundscape = new SpaSoundscape();
