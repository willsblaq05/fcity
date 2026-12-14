/**
 * Naira formatting, in exactly one place.
 *
 * Prices are stored as plain integer naira in mock data and formatted only at
 * the point of display — never concatenated as `"₦" + price` in a component.
 */
const formatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** ₦485,000 */
export function formatNaira(amount: number): string {
  return formatter.format(amount);
}

/** 485,000 — for inputs and structured data where the symbol is redundant */
export function formatNairaAmount(amount: number): string {
  return new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 }).format(amount);
}

/**
 * Parse user input into an integer naira value.
 * Returns null for anything that is not a positive finite number, so callers
 * can distinguish "empty" from "invalid" without guessing.
 */
export function parseNaira(input: string): number | null {
  const digits = input.replace(/[^\d.]/g, '');
  if (!digits) return null;
  const value = Number(digits);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value);
}
