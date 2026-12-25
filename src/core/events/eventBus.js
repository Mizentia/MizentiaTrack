const listeners = new Map();

export function on(eventName, handler) {
  if (!listeners.has(eventName)) {
    listeners.set(eventName, new Set());
  }
  listeners.get(eventName).add(handler);
  return () => off(eventName, handler);
}

export function off(eventName, handler) {
  const set = listeners.get(eventName);
  if (set) {
    set.delete(handler);
  }
}

export function emit(eventName, payload = {}) {
  const set = listeners.get(eventName);
  if (!set) return;
  for (const handler of Array.from(set)) {
    try {
      handler(payload);
    } catch (err) {
      console.error(`[eventBus] listener failed for ${eventName}:`, err);
    }
  }
}

export function clearAllListeners() {
  listeners.clear();
}
