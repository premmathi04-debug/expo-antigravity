/* ==========================================================================
   MADURAI BOOK EXPO — AMBIENT INSTRUMENTAL AUDIO ENGINE (Web Audio API)
   Muted by default; activates cleanly only upon explicit user unmute action.
   ========================================================================== */

window.BillboardAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let filterNode = null;
  let delayNode = null;
  let feedbackGain = null;
  let isPlaying = false;
  let noteTimer = null;
  let accentTimerA = null;
  let accentTimerB = null;
  let stepIndex = 0;

  // Warm pentatonic / Lydian frequencies in D (Hz) — calm, acoustic, meditative
  const PAD_CHORDS = [
    [146.83, 220.0, 293.66, 369.99], // Dmaj7 warmth
    [164.81, 246.94, 329.63, 440.0], // Em9 warmth
    [196.0, 293.66, 369.99, 493.88], // Gmaj7 warmth
    [146.83, 220.0, 277.18, 329.63]  // Dmaj9 resolution
  ];

  const MELODY_POOL = [440.0, 493.88, 587.33, 659.25, 739.99, 880.0];

  function ensureContext() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    filterNode = ctx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.value = 1150;
    filterNode.Q.value = 0.7;

    delayNode = ctx.createDelay(1.0);
    delayNode.delayTime.value = 0.42;

    feedbackGain = ctx.createGain();
    feedbackGain.gain.value = 0.28;

    filterNode.connect(masterGain);
    filterNode.connect(delayNode);
    delayNode.connect(feedbackGain);
    feedbackGain.connect(delayNode);
    delayNode.connect(masterGain);
    masterGain.connect(ctx.destination);

    return true;
  }

  function playSoftVoice(freq, durationSec, peakGain, type = 'sine') {
    if (!ctx || !isPlaying) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + Math.min(0.65, durationSec * 0.3));
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(env);
    env.connect(filterNode);

    osc.start(now);
    osc.stop(now + durationSec + 0.08);
    osc.onended = () => {
      osc.disconnect();
      env.disconnect();
    };
  }

  function scheduleCycle() {
    if (!isPlaying || !ctx) return;

    const chord = PAD_CHORDS[stepIndex % PAD_CHORDS.length];
    chord.forEach((freq, idx) => {
      playSoftVoice(freq, 4.6, idx === 0 ? 0.055 : 0.032, idx === 0 ? 'triangle' : 'sine');
    });

    // Gentle plucked harp-like arpeggio accents over the chord
    const noteA = MELODY_POOL[(stepIndex * 2) % MELODY_POOL.length];
    const noteB = MELODY_POOL[(stepIndex * 3 + 2) % MELODY_POOL.length];
    accentTimerA = setTimeout(() => { if (isPlaying) playSoftVoice(noteA, 2.2, 0.024, 'sine'); }, 900);
    accentTimerB = setTimeout(() => { if (isPlaying) playSoftVoice(noteB, 2.4, 0.02, 'sine'); }, 2200);

    stepIndex += 1;
    noteTimer = setTimeout(scheduleCycle, 4200);
  }

  async function unmute() {
    if (!ensureContext()) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    isPlaying = true;
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
    masterGain.gain.linearRampToValueAtTime(0.55, now + 0.8);

    if (noteTimer) clearTimeout(noteTimer);
    if (accentTimerA) clearTimeout(accentTimerA);
    if (accentTimerB) clearTimeout(accentTimerB);
    scheduleCycle();
    return true;
  }

  function mute() {
    isPlaying = false;
    if (noteTimer) {
      clearTimeout(noteTimer);
      noteTimer = null;
    }
    if (accentTimerA) {
      clearTimeout(accentTimerA);
      accentTimerA = null;
    }
    if (accentTimerB) {
      clearTimeout(accentTimerB);
      accentTimerB = null;
    }
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  async function toggle() {
    if (isPlaying) {
      mute();
      return false;
    }
    return unmute();
  }

  return {
    toggle,
    mute,
    get isMuted() { return !isPlaying; }
  };
})();
