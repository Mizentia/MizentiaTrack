const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function localizeDigits(value, numberLocale = 'bn') {
  const str = String(value ?? '');
  if (numberLocale !== 'bn') return str;
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export function formatNumber(num, numberLocale = 'bn', decimals = 0) {
  const safe = Number.isFinite(Number(num)) ? Number(num) : 0;
  const formatted = safe.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
  return localizeDigits(formatted, numberLocale);
}
