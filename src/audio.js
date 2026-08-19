/**
 * ASPire Agro Platform - Ambient Sound Engine (Web Audio API)
 */

let audioCtx = null;
let isPlaying = false;
let masterGain = null;
let intervalId = null;

export function toggleAmbientSound() {
  if (isPlaying) {
    stopAmbientSound();
    return false;
  } else {
    startAmbientSound();
    return true;
  }
}

export function startAmbientSound() {
  if (isPlaying) return;

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Warm ambient background drone (Field frequency ~ 108Hz / 216Hz)
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(108, audioCtx.currentTime); // Deep earth tone
    
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(216, audioCtx.currentTime); // Harmonic warm warmth

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, audioCtx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterGain);

    osc1.start();
    osc2.start();

    // Subtle gentle chime interval simulating meadow ambience
    intervalId = setInterval(() => {
      if (!audioCtx || audioCtx.state === 'closed') return;
      playSoftChime(audioCtx, masterGain);
    }, 4500);

    isPlaying = true;
  } catch (e) {
    console.warn('Web Audio API not supported or blocked:', e);
  }
}

function playSoftChime(ctx, destination) {
  try {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 pentatonic
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

    osc.connect(gain);
    gain.connect(destination);

    osc.start();
    osc.stop(ctx.currentTime + 2.6);
  } catch (e) {}
}

export function stopAmbientSound() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
  isPlaying = false;
}

export function getAmbientStatus() {
  return isPlaying;
}
