const FRACTIONS = new Map([
  [1, '⅛'],
  [2, '¼'],
  [3, '⅜'],
  [4, '½'],
  [5, '⅝'],
  [6, '¾'],
  [7, '⅞'],
]);

function formatCount(value) {
  const eighths = Math.round(value * 8);
  const whole = Math.floor(eighths / 8);
  const numerator = eighths % 8;
  if (numerator === 0) return String(whole);
  const fraction = FRACTIONS.get(numerator);
  return whole === 0 ? fraction : `${whole} ${fraction}`;
}

export function formatScaledQuantity(amount, unit, servings, baseServings = 2) {
  if (!Number.isFinite(amount) || amount < 0) throw new RangeError('amount must be a non-negative number');
  if (!Number.isFinite(servings) || servings <= 0) throw new RangeError('servings must be a positive number');
  if (!Number.isFinite(baseServings) || baseServings <= 0) throw new RangeError('baseServings must be a positive number');

  const scaled = (amount * servings) / baseServings;
  if (unit === 'g' || unit === 'ml') return `${Math.round(scaled)} ${unit}`;

  const roundedToEighth = Math.round(scaled * 8) / 8;
  const amountText = formatCount(roundedToEighth);
  const unitText = unit === 'lemon'
    ? (roundedToEighth <= 1 ? 'lemon' : 'lemons')
    : unit === 'leaf'
      ? (roundedToEighth <= 1 ? 'leaf' : 'leaves')
      : unit;
  return `${amountText} ${unitText}`;
}
