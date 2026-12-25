import { localizeDigits } from './numberLocalizer.js';

export function todayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function toDateOnly(isoOrDate) {
  if (!isoOrDate) return todayIsoDate();
  return String(isoOrDate).slice(0, 10);
}

export function isSameDay(a, b) {
  return toDateOnly(a) === toDateOnly(b);
}

export function getMonthKey(isoOrDate) {
  return toDateOnly(isoOrDate).slice(0, 7);
}

export function addDays(isoDate, days) {
  const base = new Date(`${toDateOnly(isoDate)}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

export function daysBetween(startIso, endIso) {
  const s = new Date(`${toDateOnly(startIso)}T00:00:00Z`).getTime();
  const e = new Date(`${toDateOnly(endIso)}T00:00:00Z`).getTime();
  return Math.round((e - s) / 86400000);
}

export function formatDisplayDate(isoDate, numberLocale = 'bn') {
  const clean = toDateOnly(isoDate);
  const [y, m, d] = clean.split('-');
  if (!y || !m || !d) return clean;
  return localizeDigits(`${d}/${m}/${y}`, numberLocale);
}
