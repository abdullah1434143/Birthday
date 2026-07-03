/**
 * Custom Web Audio API Luxury Audio Synthesizer
 * Generates custom synthesized sounds for background lofi melody, button clicks,
 * gift unwrap, sparkles, and candle blowout.
 */

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private melodyIntervalId: any = null;
  private isMelodyRunning: boolean = false;

  constructor() {
    // Lazy initialize on first interaction to comply with browser autoplay policies
  }

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    this.initContext();
    if (this.isMuted) {
      this.stopMelody();
    } else {
      this.startMelody();
    }
    return this.isMuted;
  }

  public getMuteState(): boolean {
    return this.isMuted;
  }

  // Beautiful crystal music box click sound
  public playClick() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.16);
  }

  // Magical glass wind-chime sweep for gift open
  public playGiftOpen() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50]; // C5 to C6

    notes.forEach((freq, idx) => {
      const noteTime = now + idx * 0.08;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, noteTime);
      
      gain.gain.setValueAtTime(0, noteTime);
      gain.gain.linearRampToValueAtTime(0.05, noteTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.4);

      // Add a sparkling secondary frequency (crystal chime)
      const subOsc = this.ctx!.createOscillator();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(freq * 2, noteTime);

      const subGain = this.ctx!.createGain();
      subGain.gain.setValueAtTime(0, noteTime);
      subGain.gain.linearRampToValueAtTime(0.02, noteTime + 0.02);
      subGain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      subOsc.connect(subGain);
      subGain.connect(this.ctx!.destination);

      osc.start(noteTime);
      osc.stop(noteTime + 0.5);
      subOsc.start(noteTime);
      subOsc.stop(noteTime + 0.3);
    });
  }

  // Sparkling golden firework / crackle sounds
  public playCelebration() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    // Trigger 4 random spark waves
    for (let i = 0; i < 4; i++) {
      const delay = i * 0.18;
      const waveTime = now + delay;

      // 1. Bass thump
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = "triangle";
      bassOsc.frequency.setValueAtTime(100, waveTime);
      bassOsc.frequency.exponentialRampToValueAtTime(40, waveTime + 0.15);
      bassGain.gain.setValueAtTime(0.2, waveTime);
      bassGain.gain.exponentialRampToValueAtTime(0.001, waveTime + 0.2);
      bassOsc.connect(bassGain);
      bassGain.connect(this.ctx.destination);
      bassOsc.start(waveTime);
      bassOsc.stop(waveTime + 0.22);

      // 2. High sparkle crackles
      const bufferSize = this.ctx.sampleRate * 0.4; // 0.4s of noise
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let s = 0; s < bufferSize; s++) {
        data[s] = Math.random() * 2 - 1;
      }

      const noiseNode = this.ctx.createBufferSource();
      noiseNode.buffer = buffer;

      // Bandpass filter to make it sound sparkly and high-pitched
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(3000, waveTime);
      filter.Q.setValueAtTime(3.0, waveTime);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.12, waveTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, waveTime + 0.35);

      noiseNode.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);

      noiseNode.start(waveTime);
      noiseNode.stop(waveTime + 0.4);
    }
  }

  // Happy Birthday crystal music-box melody player
  private startMelody() {
    if (this.isMelodyRunning) return;
    this.isMelodyRunning = true;
    this.initContext();

    // Notes mapping: freq in Hz
    const NOTES: { [key: string]: number } = {
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
      C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77
    };

    // Happy Birthday melody in chords: [noteName, duration (beats)]
    const melody = [
      ["G4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
      ["G4", 0.5], ["G4", 0.5], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
      ["G4", 0.5], ["G4", 0.5], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
      ["F5", 0.5], ["F5", 0.5], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3]
    ];

    // Chords (ambient backing pads played alongside notes for warm sound)
    const backingChords = [
      [261.63, 329.63, 392.00], // C major (C4, E4, G4)
      [293.66, 349.23, 440.00], // D minor
      [392.00, 493.88, 587.33], // G major
      [261.63, 329.63, 392.00]  // C major
    ];

    let noteIndex = 0;
    const tempo = 135; // bpm
    const beatDuration = 60 / tempo; // in seconds

    const playNextNote = () => {
      if (this.isMuted || !this.ctx) return;

      const current = melody[noteIndex];
      const noteName = current[0];
      const duration = current[1] as number;
      const freq = NOTES[noteName];
      const playTime = this.ctx.currentTime;

      // 1. Crystal piano lead
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, playTime);

      // Rich harmonic chime overlay
      const harmonicOsc = this.ctx.createOscillator();
      const harmonicGain = this.ctx.createGain();
      harmonicOsc.type = "triangle";
      harmonicOsc.frequency.setValueAtTime(freq * 2, playTime);

      gain.gain.setValueAtTime(0, playTime);
      gain.gain.linearRampToValueAtTime(0.04, playTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, playTime + (duration * beatDuration) - 0.02);

      harmonicGain.gain.setValueAtTime(0, playTime);
      harmonicGain.gain.linearRampToValueAtTime(0.015, playTime + 0.03);
      harmonicGain.gain.exponentialRampToValueAtTime(0.001, playTime + (duration * beatDuration * 0.5));

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      harmonicOsc.connect(harmonicGain);
      harmonicGain.connect(this.ctx.destination);

      osc.start(playTime);
      osc.stop(playTime + (duration * beatDuration));
      harmonicOsc.start(playTime);
      harmonicOsc.stop(playTime + (duration * beatDuration));

      // 2. Play subtle backing pad chord at the start of phrasing
      if (noteIndex === 0 || noteIndex === 6 || noteIndex === 12 || noteIndex === 19) {
        const chordFreqs = backingChords[Math.floor(noteIndex / 6) % backingChords.length];
        chordFreqs.forEach((chordFreq) => {
          const chordOsc = this.ctx!.createOscillator();
          const chordGain = this.ctx!.createGain();

          chordOsc.type = "sine";
          chordOsc.frequency.setValueAtTime(chordFreq, playTime);

          chordGain.gain.setValueAtTime(0, playTime);
          chordGain.gain.linearRampToValueAtTime(0.015, playTime + 0.5);
          chordGain.gain.exponentialRampToValueAtTime(0.001, playTime + 3);

          chordOsc.connect(chordGain);
          chordGain.connect(this.ctx!.destination);

          chordOsc.start(playTime);
          chordOsc.stop(playTime + 3);
        });
      }

      noteIndex = (noteIndex + 1) % melody.length;
      
      // Schedule next note
      this.melodyIntervalId = setTimeout(playNextNote, duration * beatDuration * 1000);
    };

    playNextNote();
  }

  private stopMelody() {
    this.isMelodyRunning = false;
    if (this.melodyIntervalId) {
      clearTimeout(this.melodyIntervalId);
      this.melodyIntervalId = null;
    }
  }
}

export const soundManager = new AudioSynthesizer();
