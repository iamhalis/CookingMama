/**
 * AudioEngine - Bộ tổng hợp âm thanh Web Audio API (không cần file MP3 ngoài).
 */
window.AudioEngine = (() => {
  const STORAGE_KEY = "cooking_quiz_sound_enabled";
  let ctx = null;
  let enabled = localStorage.getItem(STORAGE_KEY) !== "false";

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "sine", volume = 0.14, delay = 0, endFreq = null) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function noiseBurst(duration, filterFreq = 2200, filterType = "bandpass", volume = 0.08) {
    const c = ensureContext();
    if (!c) return;
    const sampleRate = c.sampleRate;
    const length = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = c.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = filterFreq;
    filter.Q.value = 1.4;

    const gain = c.createGain();
    const now = c.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(now);
  }

  return {
    isEnabled() {
      return enabled;
    },
    setEnabled(val) {
      enabled = Boolean(val);
      localStorage.setItem(STORAGE_KEY, String(enabled));
      if (enabled) ensureContext();
      return enabled;
    },
    toggle() {
      return this.setEnabled(!enabled);
    },
    playClick() {
      tone(520, 0.07, "triangle", 0.1, 0, 680);
    },
    playPick() {
      tone(420, 0.12, "sine", 0.14, 0, 790);
    },
    playCorrect() {
      tone(523.25, 0.14, "triangle", 0.16, 0);
      tone(659.25, 0.14, "triangle", 0.16, 0.07);
      tone(783.99, 0.25, "sine", 0.18, 0.14);
    },
    playWrong() {
      // Tiếng "bụp" nhẹ nhàng, không chói tai
      tone(190, 0.16, "sine", 0.16, 0, 115);
      tone(140, 0.18, "triangle", 0.09, 0.05, 95);
    },
    playWater() {
      const pitch = 520 + Math.random() * 340;
      tone(pitch, 0.08, "sine", 0.06, 0, pitch * 1.35);
      noiseBurst(0.06, 2800, "highpass", 0.025);
    },
    playChop() {
      // Tiếng "cốc cốc" thớt gỗ + lưỡi dao
      tone(320, 0.06, "triangle", 0.2, 0, 140);
      noiseBurst(0.04, 1800, "bandpass", 0.07);
    },
    playSizzle() {
      noiseBurst(0.18, 3600, "highpass", 0.045);
    },
    playSparkle() {
      const notes = [659.25, 783.99, 987.77, 1318.51];
      notes.forEach((f, idx) => tone(f, 0.2, "sine", 0.11, idx * 0.055));
    },
    playVictory() {
      const melody = [
        [523.25, 0.14, 0],
        [659.25, 0.14, 0.11],
        [783.99, 0.14, 0.22],
        [1046.5, 0.36, 0.34]
      ];
      melody.forEach(([f, d, t]) => tone(f, d, "triangle", 0.18, t));
    }
  };
})();
