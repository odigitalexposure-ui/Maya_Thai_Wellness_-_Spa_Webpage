// Seamless Thai Spa Ambient Soundscape
// Uses an in-memory synthesized WAV loop played via HTML5 Audio for reliable
// playback across page refreshes (when browser autoplay policy permits), plus
// silent gesture-unlock fallback when the browser enforces strict autoplay blocking.

function generateSpaLoopWavUrl() {
  const sampleRate = 22050;
  const durationSec = 12;
  const numSamples = sampleRate * durationSec;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeString = (offset, str) => {
    for (let i = 0; i < str.length; i += 1) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  // WAV Header (16-bit mono PCM)
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  // Seamless integer-cycle frequencies for 12s loop (no click at loop boundary)
  const f1 = 174.0; // Solfeggio calm fundamental (174 * 12 = 2088 cycles)
  const f2 = 261.5; // Soft C4 (261.5 * 12 = 3138 cycles)
  const f3 = 392.0; // Warm G4 fifth (392 * 12 = 4704 cycles)
  const fChime = 523.25; // Gentle singing bowl shimmer

  let breeze = 0;
  for (let i = 0; i < numSamples; i += 1) {
    const t = i / sampleRate;
    const lfo1 = 0.72 + 0.28 * Math.sin((2 * Math.PI * t) / 12);
    const lfo2 = 0.75 + 0.25 * Math.sin((2 * Math.PI * 2 * t) / 12 + 1.1);

    // Warm harmonic pad
    const pad =
      Math.sin(2 * Math.PI * f1 * t) * 0.22 * lfo1 +
      Math.sin(2 * Math.PI * f2 * t) * 0.1 * lfo2 +
      Math.sin(2 * Math.PI * f3 * t) * 0.06 * lfo1;

    // Gentle singing-bowl bell swell around t = 3s and t = 9s
    const bellEnv1 = Math.exp(-Math.pow((t - 3.0) / 1.4, 2));
    const bellEnv2 = Math.exp(-Math.pow((t - 9.0) / 1.5, 2));
    const chime =
      Math.sin(2 * Math.PI * fChime * t) * 0.08 * bellEnv1 +
      Math.sin(2 * Math.PI * (f3 * 2) * t) * 0.05 * bellEnv2;

    // Soft filtered water/silk breeze
    const white = Math.random() * 2 - 1;
    breeze = (breeze + 0.018 * white) / 1.018;
    const breezeEnv = 0.8 + 0.2 * Math.sin((2 * Math.PI * t) / 6);

    const sample = (pad + chime + breeze * 0.38 * breezeEnv) * 0.45;
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(44 + i * 2, clamped * 32767, true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

class SpaSoundscape {
  constructor() {
    this.audio = null;
    this.blobUrl = null;
    this.isPlaying = false;
    this.blockedByPolicy = false;
    this.stopTimer = null;
  }

  ensureAudio() {
    if (this.audio) return;
    if (typeof window === 'undefined') return;
    this.blobUrl = generateSpaLoopWavUrl();
    this.audio = new Audio(this.blobUrl);
    this.audio.loop = true;
    this.audio.volume = 0.55;
    this.audio.preload = 'auto';
  }

  isSuspended() {
    return this.blockedByPolicy || !this.audio || this.audio.paused;
  }

  async start() {
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    this.ensureAudio();
    if (!this.audio) return false;

    this.isPlaying = true;
    try {
      await this.audio.play();
      this.blockedByPolicy = false;
      return true;
    } catch {
      this.blockedByPolicy = true;
      return false;
    }
  }

  async resumeIfNeeded() {
    if (!this.isPlaying) return false;
    this.ensureAudio();
    if (!this.audio) return false;

    if (this.audio.paused) {
      try {
        await this.audio.play();
        this.blockedByPolicy = false;
        return true;
      } catch {
        this.blockedByPolicy = true;
        return false;
      }
    }
    this.blockedByPolicy = false;
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    // Delay pause slightly so React StrictMode unmount->remount does not cut audio
    this.stopTimer = setTimeout(() => {
      if (!this.isPlaying && this.audio) {
        this.audio.pause();
      }
      this.stopTimer = null;
    }, 60);
  }
}

export const spaSoundscape = new SpaSoundscape();
