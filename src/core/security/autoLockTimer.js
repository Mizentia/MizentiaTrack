import { lockSession } from './sessionLockManager.js';

let timerId = null;

export function startAutoLockTimer(minutes, enabled = true) {
  stopAutoLockTimer();
  if (!enabled || !minutes || minutes <= 0 || typeof window === 'undefined') {
    return () => {};
  }
  const ms = minutes * 60 * 1000;
  const reset = () => {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => lockSession(), ms);
  };
  const events = ['pointerdown', 'keydown', 'touchstart'];
  events.forEach((e) => window.addEventListener(e, reset, { passive: true }));
  reset();
  return () => {
    stopAutoLockTimer();
    events.forEach((e) => window.removeEventListener(e, reset));
  };
}

export function stopAutoLockTimer() {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
}
