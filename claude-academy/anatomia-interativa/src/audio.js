// Sound feedback synthesized with the Web Audio API (no audio files).
// The idea is that each action has "weight": a short low thump plus a dry
// click, like tapping on wood or thick paper. Volumes are low.

const Sound = (() => {
  let ctx = null;
  let master = null;
  let noiseBuffer = null;
  let enabled = true;
  let lastHover = 0;
  let hadGesture = false;

  try {
    enabled = localStorage.getItem('atlas-sound') !== 'off';
  } catch (e) {
    /* storage unavailable: stay enabled */
  }

  // The browser only allows audio after a user gesture (click, touch or
  // key). Before that no sound is played and the audio context is not even
  // created, which avoids console warnings.
  for (const type of ['pointerdown', 'keydown', 'touchstart']) {
    window.addEventListener(type, () => { hadGesture = true; }, { capture: true, passive: true });
  }

  function getContext() {
    if (!enabled || !hadGesture) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.ratio.value = 4;

      master = ctx.createGain();
      master.gain.value = 0.6;
      master.connect(compressor);
      compressor.connect(ctx.destination);

      // 1 second of white noise, reused by every click
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const samples = noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // Envelope: rises quickly to "peak" and decays exponentially over "duration".
  function envelope(gain, t, peak, duration, attack = 0.003) {
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  }

  // Body thump: a sine that drops in frequency (the "weight" of the touch).
  function thump(t, from, to, duration, peak, type = 'sine') {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(to, t + duration * 0.8);
    envelope(g, t, peak, duration);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  // Filtered noise click (the "fingernail" on the material).
  function click(t, freq, q, duration, peak) {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = ctx.createGain();
    envelope(g, t, peak, duration, 0.001);
    source.connect(filter);
    filter.connect(g);
    g.connect(master);
    source.start(t, Math.random() * 0.8, duration + 0.02);
  }

  // Slides a filtered noise (paper moving).
  function slide(t, from, to, duration, peak) {
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(to, t + duration);
    const g = ctx.createGain();
    envelope(g, t, peak, duration, duration * 0.3);
    source.connect(filter);
    filter.connect(g);
    g.connect(master);
    source.start(t, Math.random() * 0.5, duration + 0.02);
  }

  return {
    isEnabled: () => enabled,

    toggle() {
      enabled = !enabled;
      try {
        localStorage.setItem('atlas-sound', enabled ? 'on' : 'off');
      } catch (e) {
        /* ignore */
      }
      if (enabled && getContext()) this.select();
      return enabled;
    },

    // Hovering a structure: an almost imperceptible tick.
    hover() {
      const now = performance.now();
      if (now - lastHover < 70) return;
      lastHover = now;
      if (!getContext()) return;
      const t = ctx.currentTime;
      click(t, 2600 + Math.random() * 500, 1.2, 0.012, 0.05);
    },

    // Click that selects: low thump with a click.
    select() {
      if (!getContext()) return;
      const t = ctx.currentTime;
      thump(t, 170, 56, 0.2, 0.5);
      thump(t, 360, 130, 0.09, 0.12, 'triangle');
      click(t, 1500, 1, 0.014, 0.16);
    },

    // Back to the no-selection state: a lower, softer thump.
    clear() {
      if (!getContext()) return;
      const t = ctx.currentTime;
      thump(t, 120, 46, 0.18, 0.3);
      click(t, 900, 1, 0.01, 0.07);
    },

    // Switching tabs: dry wood tick; the pitch varies with the tab.
    tab(index = 0) {
      if (!getContext()) return;
      const t = ctx.currentTime;
      const base = 1500 + index * 220;
      click(t, base, 5, 0.022, 0.26);
      thump(t, 560 + index * 40, 380, 0.04, 0.1, 'triangle');
    },

    // System filter: short, firm click.
    filter() {
      if (!getContext()) return;
      const t = ctx.currentTime;
      click(t, 2100, 3, 0.016, 0.18);
      thump(t, 300, 170, 0.05, 0.1);
    },

    // Switching between body and brain: sliding paper and a dull thump.
    view() {
      if (!getContext()) return;
      const t = ctx.currentTime;
      slide(t, 2200, 400, 0.26, 0.14);
      thump(t + 0.12, 110, 52, 0.18, 0.28);
    },
  };
})();
