import { localizeDigits } from './numberLocalizer.js';

export const MINOR_UNIT_FACTOR = 100;

export function toMinorUnits(majorAmount) {
  const num = Number(majorAmount);
  if (!Number.isFinite(num)) return 0;
  return Math.round(num * MINOR_UNIT_FACTOR);
}

export function fromMinorUnits(minorAmount) {
  const num = Number(minorAmount);
  if (!Number.isFinite(num)) return 0;
  return num / MINOR_UNIT_FACTOR;
}

export function floorToTwoDecimals(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.floor(num * 100) / 100;
}

export function sumMinorUnits(items, selector = (x) => x) {
  return items.reduce((acc, item) => acc + Math.trunc(Number(selector(item)) || 0), 0);
}

export function formatMoney(minorAmount, options = {}) {
  const {
    symbol = '৳',
    numberLocale = 'bn',
    showDecimals = true,
    signed = false
  } = options;
  const major = fromMinorUnits(minorAmount);
  const absMajor = Math.abs(major);
  const decimals = showDecimals && minorAmount % 100 !== 0 ? 2 : 0;
  const formatted = absMajor.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  const sign = major < 0 ? '-' : signed && major > 0 ? '+' : '';
  return `${sign}${symbol} ${localizeDigits(formatted, numberLocale)}`;
}
