// Mesin audio mandiri menggunakan Web Audio API + dukungan opsional file MP3 lokal
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.bgmEnabled = true;
    this.sfxEnabled = true;
    this.isPlayingBgm = false;
    this.bgmTimer = null;
    this.stepIndex = 0;
    this.mp3Audio = null;
    this.usingMp3 = false;
    this.lastScratchTime = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Mulai BGM: cek file MP3 opsional terlebih dulu, jika tidak ada pakai synth Japanese Pentatonic
  async startBgm(customUrl) {
    this.ensureContext();
    if (this.isPlayingBgm) return;
    this.isPlayingBgm = true;

    if (customUrl) {
      try {
        const res = await fetch(customUrl, { method: 'HEAD' });
        if (res.ok) {
          this.usingMp3 = true;
          this.mp3Audio = new Audio(customUrl);
          this.mp3Audio.loop = true;
          this.mp3Audio.volume = 0.32;
          if (this.bgmEnabled) {
            await this.mp3Audio.play();
          }
          return;
        }
      } catch {
        // Lanjut ke synth bawaan jika file lokal tidak tersedia
      }
    }

    this.usingMp3 = false;
    this.startJapaneseSynthLoop();
  }

  // Melodi D Major Pentatonic / Japanese Music Box & Soft Pad (~76 BPM)
  startJapaneseSynthLoop() {
    if (this.bgmTimer) clearInterval(this.bgmTimer);

    // Frekuensi tangga nada pentatonis hangat (nuansa anime/music box Jepang)
    const melody = [
      587.33, 659.25, 739.99, 880.0, 739.99, 659.25, 587.33, null,
      493.88, 587.33, 739.99, 659.25, 587.33, null, 440.0, null,
      587.33, 739.99, 880.0, 987.77, 1174.66, 987.77, 880.0, 739.99,
      659.25, 739.99, 880.0, null, 739.99, 659.25, 587.33, null,
    ];

    const chords = [
      [293.66, 369.99, 440.0], // Dmaj
      [246.94, 369.99, 440.0], // Bm7
      [196.0, 293.66, 369.99], // Gmaj7
      [220.0, 329.63, 440.0],  // Asus4/A
    ];

    const tick = () => {
      if (!this.bgmEnabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;

      // Mainkan chord pad lembut setiap 8 ketukan
      if (this.stepIndex % 8 === 0) {
        const chordIdx = Math.floor((this.stepIndex % 32) / 8);
        chords[chordIdx].forEach((freq) => {
          this.playSoftPadNote(freq, now, 3.1, 0.022);
        });
      }

      // Mainkan petikan koto / music box
      const note = melody[this.stepIndex % melody.length];
      if (note) {
        this.playMusicBoxNote(note, now, 1.35, 0.055);
      }

      this.stepIndex += 1;
    };

    tick();
    this.bgmTimer = setInterval(tick, 410);
  }

  playMusicBoxNote(freq, startTime, duration, volume) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.22, startTime);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  playSoftPadNote(freq, startTime, duration, volume) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  toggleBgm() {
    this.ensureContext();
    this.bgmEnabled = !this.bgmEnabled;

    if (this.usingMp3 && this.mp3Audio) {
      if (this.bgmEnabled) {
        this.mp3Audio.play().catch(() => {});
      } else {
        this.mp3Audio.pause();
      }
    }
    return this.bgmEnabled;
  }

  toggleSfx() {
    this.ensureContext();
    this.sfxEnabled = !this.sfxEnabled;
    return this.sfxEnabled;
  }

  // --- EFEK SUARA (SFX) PER INTERAKSI ---

  playClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  playBubblePop() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(310, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.09);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playDodge() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.15);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playSelect() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    this.playMusicBoxNote(739.99, now, 0.25, 0.09);
    this.playMusicBoxNote(987.77, now + 0.05, 0.3, 0.08);
  }

  playYes() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    [587.33, 739.99, 880.0, 1174.66].forEach((freq, i) => {
      this.playMusicBoxNote(freq, now + i * 0.08, 0.65, 0.11);
    });
  }

  playCandleBlow() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;

    // Suara hembusan angin halus (filtered white noise)
    const bufferSize = Math.floor(ctx.sampleRate * 0.32);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.3);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    // Chime kecil penanda lilin padam
    this.playMusicBoxNote(880, now + 0.08, 0.4, 0.07);
  }

  playGrandFinale() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;

    // Harpa pentatonis Jepang naik cepat + chord hangat
    const harp = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1318.51, 1479.98, 1760.0];
    harp.forEach((freq, idx) => {
      this.playMusicBoxNote(freq, now + idx * 0.065, 1.4, 0.11);
    });
    [293.66, 440.0, 587.33].forEach((freq) => {
      this.playSoftPadNote(freq, now + 0.15, 2.5, 0.06);
    });
  }

  playEnvelope() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    this.playMusicBoxNote(587.33, now, 0.45, 0.09);
    this.playMusicBoxNote(880.0, now + 0.09, 0.6, 0.09);
  }

  playScratch() {
    if (!this.sfxEnabled) return;
    const nowMs = Date.now();
    if (nowMs - this.lastScratchTime < 75) return;
    this.lastScratchTime = nowMs;

    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900 + Math.random() * 450, now);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }
}

export const soundEngine = new SoundEngine();