/** Converts kg/h to ton/h. */
export function kgPerHourToTonPerHour(kgPerHour: number): number {
  return kgPerHour / 1000;
}

/** Converts ton/h to kg/h. */
export function tonPerHourToKgPerHour(tonPerHour: number): number {
  return tonPerHour * 1000;
}

/** Converts kJ to MJ. */
export function kJToMJ(kj: number): number {
  return kj / 1000;
}

/** Converts MJ to GJ. */
export function mjToGJ(mj: number): number {
  return mj / 1000;
}

/** Converts percent to decimal fraction. */
export function percentToFraction(percent: number): number {
  return percent / 100;
}

/** Converts decimal fraction to percent. */
export function fractionToPercent(fraction: number): number {
  return fraction * 100;
}

/** Converts Celsius to Kelvin. */
export function celsiusToKelvin(celsius: number): number {
  return celsius + 273.15;
}

/** Converts kPa to bar. */
export function kPaToBar(kPa: number): number {
  return kPa / 100;
}
