import { displayWeight, type WeightUnit } from '@gymmas/core';

/** Same unit: `62.5 kg`. Converted: `≈ 137.8 lb`. */
export function formatWeight(
  weight: number,
  from: WeightUnit,
  to: WeightUnit,
): string {
  const { value, converted } = displayWeight(weight, from, to);
  return converted ? `≈ ${value} ${to}` : `${value} ${from}`;
}
