export async function shareTextContent(title, text) {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text });
      return { ok: true, channel: 'web-share' };
    } catch {
      // fall back to clipboard
    }
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    await navigator.clipboard.writeText(text);
    return { ok: true, channel: 'clipboard' };
  }
  return { ok: false, channel: 'none' };
}
