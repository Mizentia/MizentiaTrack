let unlocked = false;
const subscribers = new Set();

export function isSessionUnlocked() {
  return unlocked;
}

export function unlockSession() {
  unlocked = true;
  subscribers.forEach((fn) => fn(true));
}

export function lockSession() {
  unlocked = false;
  subscribers.forEach((fn) => fn(false));
}

export function subscribeSessionLock(fn) {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}
