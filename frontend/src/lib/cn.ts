/**
 * Minimal class-name joiner.
 *
 * Deliberately NOT `clsx` + `tailwind-merge`: two dependencies to avoid class
 * collisions is not worth it here. Components expose explicit props for every
 * value that varies (size, variant, align), so conflicting utility pairs
 * simply do not arise.
 */
export type ClassValue = string | number | false | null | undefined;

export function cn(...values: ClassValue[]): string {
  let out = '';
  for (const value of values) {
    if (value === false || value === null || value === undefined || value === '') continue;
    out = out ? `${out} ${value}` : String(value);
  }
  return out;
}
