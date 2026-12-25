export function triggerPrintSummary() {
  if (typeof window !== 'undefined' && typeof window.print === 'function') {
    window.print();
  }
}
