/** Rounds a value to the specified decimal places. */
export function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/** Rounds a value to the specified significant figures. */
export function roundToSignificant(value: number, figures = 4): number {
  if (value === 0) return 0;
  const factor = 10 ** (figures - Math.ceil(Math.log10(Math.abs(value))));
  return Math.round(value * factor) / factor;
}

/** Clamps a value between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
