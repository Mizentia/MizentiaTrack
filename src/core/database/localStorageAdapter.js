const memoryFallback = new Map();

function hasLocalStorage() {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export const localStorageAdapter = {
  getItem(key) {
    if (hasLocalStorage()) {
      return window.localStorage.getItem(key);
    }
    return memoryFallback.has(key) ? memoryFallback.get(key) : null;
  },

  setItem(key, value) {
    if (hasLocalStorage()) {
      window.localStorage.setItem(key, value);
    } else {
      memoryFallback.set(key, String(value));
    }
  },

  removeItem(key) {
    if (hasLocalStorage()) {
      window.localStorage.removeItem(key);
    } else {
      memoryFallback.delete(key);
    }
  },

  estimateBytes(key) {
    const raw = this.getItem(key);
    return raw ? new Blob([raw]).size : 0;
  }
};
