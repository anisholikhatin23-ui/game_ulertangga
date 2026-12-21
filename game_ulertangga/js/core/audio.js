/* =====================================================================
   CORE/AUDIO.JS — Mesin Musik Latar Petualangan & SFX (Web Audio API)
   Tanpa file MP3 eksternal, 100% langsung jalan di browser!
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let isPlaying = false;
  let volume = 0.35;
  let loopTimer = null;
  let stepIndex = 0;

  // Frekuensi nada tangga nada C mayor ceria (oktaf 3–5)
  const N = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00,
  };

  // Melodi petualangan ceria 32 langkah (16 ketuk, 8 bar pendek yang catchy & santai)
  const MELODY = [
    N.C5, 0, N.E5, N.G5,   N.E5, 0, N.D5, 0,
    N.C5, 0, N.D5, N.E5,   N.G4, 0, 0, 0,
    N.A4, 0, N.C5, N.E5,   N.D5, 0, N.C5, 0,
    N.D5, 0, N.E5, N.D5,   N.G4, 0, 0, 0,
  ];

  const BASS = [
    N.C3, 0, N.G3, 0,   N.C3, 0, N.G3, 0,
    N.A3, 0, N.E3, 0,   N.G3, 0, N.D3, 0,
    N.F3, 0, N.C3, 0,   N.C3, 0, N.G3, 0,
    N.G3, 0, N.D3, 0,   N.G3, 0, N.B3, 0,
  ];

  const CHIME = [
    0, 0, 0, 0,   0, N.C5, 0, 0,
    0, 0, 0, 0,   0, N.G4, 0, N.A4,
    0, 0, 0, 0,   0, N.F5, 0, 0,
    0, 0, 0, 0,   0, N.D5, 0, N.E5,
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain = ctx.createGain();
      masterGain.gain.value = volume;
      musicGain.gain.value = 0.42;
      sfxGain.gain.value = 0.72;
      musicGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, start, dur, type, peak, targetGain) {
    if (!ctx || !freq) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(peak, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(targetGain);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  function scheduleTick() {
    if (!isPlaying || !ctx) return;
    const now = ctx.currentTime + 0.03;
    const i = stepIndex % MELODY.length;

    if (MELODY[i]) playTone(MELODY[i], now, 0.22, "triangle", 0.26, musicGain);
    if (BASS[i]) playTone(BASS[i], now, 0.26, "sine", 0.24, musicGain);
    if (CHIME[i]) playTone(CHIME[i], now, 0.14, "sine", 0.1, musicGain);

    stepIndex++;
  }

  CQ.Audio = {
    unlock() {
      ensureContext();
    },

    isMusicOn() {
      return isPlaying;
    },

    setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0));
      if (masterGain) masterGain.gain.value = volume;
    },

    startMusic() {
      if (!ensureContext()) return;
      if (isPlaying) return;
      isPlaying = true;
      stepIndex = 0;
      scheduleTick();
      loopTimer = setInterval(scheduleTick, 215);
    },

    stopMusic() {
      isPlaying = false;
      if (loopTimer) {
        clearInterval(loopTimer);
        loopTimer = null;
      }
    },

    toggleMusic() {
      if (isPlaying) this.stopMusic();
      else this.startMusic();
      return isPlaying;
    },

    /* ===== SOUND EFFECTS ===== */
    sfxClick() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      playTone(620, now, 0.07, "triangle", 0.25, sfxGain);
    },

    sfxDiceRoll() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        playTone(300 + Math.random() * 420, now + i * 0.065, 0.05, "square", 0.08, sfxGain);
      }
    },

    sfxStep(stepNo = 0) {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      const base = 390 + (stepNo % 6) * 38;
      playTone(base, now, 0.09, "triangle", 0.26, sfxGain);
    },

    sfxBack() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      playTone(300, now, 0.12, "sine", 0.22, sfxGain);
      playTone(235, now + 0.08, 0.12, "sine", 0.2, sfxGain);
    },

    sfxStar() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      [N.G5, N.A5, N.E5, N.G5].forEach((f, idx) => {
        playTone(f, now + idx * 0.07, 0.18, "sine", 0.22, sfxGain);
      });
    },

    sfxLadder() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      [N.C4, N.E4, N.G4, N.C5, N.E5, N.G5].forEach((f, idx) => {
        playTone(f, now + idx * 0.08, 0.22, "triangle", 0.28, sfxGain);
      });
    },

    sfxSnake() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(560, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.52);
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      osc.connect(g);
      g.connect(sfxGain);
      osc.start(now);
      osc.stop(now + 0.57);
    },

    sfxCard() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      playTone(440, now, 0.09, "triangle", 0.18, sfxGain);
      playTone(587.33, now + 0.06, 0.14, "triangle", 0.22, sfxGain);
    },

    sfxCorrect() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      playTone(N.C5, now, 0.16, "triangle", 0.28, sfxGain);
      playTone(N.E5, now + 0.09, 0.18, "triangle", 0.28, sfxGain);
      playTone(N.G5, now + 0.18, 0.34, "triangle", 0.32, sfxGain);
    },

    sfxWrong() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      playTone(230, now, 0.18, "sawtooth", 0.18, sfxGain);
      playTone(175, now + 0.14, 0.28, "sawtooth", 0.18, sfxGain);
    },

    sfxWin() {
      if (!ensureContext()) return;
      const now = ctx.currentTime;
      const fanfare = [
        [N.C5, 0, 0.16], [N.E5, 0.15, 0.16], [N.G5, 0.3, 0.16],
        [N.C5, 0.48, 0.14], [N.G5, 0.62, 0.22], [N.A5, 0.86, 0.52],
      ];
      fanfare.forEach(([f, t, d]) => {
        playTone(f, now + t, d, "triangle", 0.34, sfxGain);
        playTone(f / 2, now + t, d, "sine", 0.2, sfxGain);
      });
    },
  };
})(window.CodeQuest);
