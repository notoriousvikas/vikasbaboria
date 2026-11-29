"use client";

let audioCtx = null;
let sfxEnabled = false;

function getContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.08, type = "square", gainPeak = 0.05, delay = 0) {
  if (!sfxEnabled) return;
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export function playBlockClick() {
  playTone(320, 0.05, "square", 0.045, 0);
  playTone(480, 0.06, "square", 0.04, 0.03);
}

export function playHoverBlip() {
  playTone(580, 0.035, "triangle", 0.025, 0);
}

export function playChestOpen() {
  playTone(440, 0.07, "square", 0.04, 0);
  playTone(554, 0.07, "square", 0.04, 0.06);
  playTone(659, 0.11, "square", 0.045, 0.12);
}

export function playPortalWhoosh() {
  playTone(220, 0.12, "sawtooth", 0.03, 0);
  playTone(330, 0.14, "triangle", 0.035, 0.07);
  playTone(494, 0.16, "square", 0.03, 0.14);
}
