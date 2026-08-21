/**
 * Web Audio API based School Bell & Timer Alert Sound Synthesizer
 * No external mp3 files required, works reliably in any browser iframe.
 */

export function playSchoolBellSound() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    // Traditional Korean School Bell / Chime Melody (도-미-솔-도 or 솔-미-라-솔)
    // Frequencies: G4 (392Hz), E4 (329.63Hz), A4 (440Hz), G4 (392Hz)
    const notes = [
      { freq: 392.00, time: 0.0, dur: 0.6 },  // Sol
      { freq: 329.63, time: 0.6, dur: 0.6 },  // Mi
      { freq: 440.00, time: 1.2, dur: 0.6 },  // La
      { freq: 392.00, time: 1.8, dur: 0.9 },  // Sol
      { freq: 523.25, time: 2.6, dur: 1.2 }   // High Do (Final chime)
    ];

    notes.forEach(({ freq, time, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Sine wave with subtle harmonics for a warm chime bell feel
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + time);

      // Bell envelope (quick attack, long exponential decay)
      gain.gain.setValueAtTime(0, now + time);
      gain.gain.linearRampToValueAtTime(0.3, now + time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + time);
      osc.stop(now + time + dur + 0.1);
    });
  } catch (e) {
    console.warn('Audio alert error:', e);
  }
}

export function playSuccessBeep() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(880.00, now + 0.15); // A5

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  } catch (e) {
    console.warn(e);
  }
}
