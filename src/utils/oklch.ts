/**
 * OKLCH Color Space Utilities
 *
 * Provides conversion between OKLCH, RGB, and Hex, as well as gamut checking.
 * Based on standard CSS Color Level 4 specifications.
 */

// --- Constants & Types ---

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface OKLCH {
  l: number; // 0-1 (internally), usually displayed as 0-100%
  c: number; // 0-0.4+
  h: number; // 0-360
}

// Matrix for OKLCH -> OKLab is identity (L=L, a=C*cos(h), b=C*sin(h))
// Matrix for OKLab -> Linear sRGB
// Source: https://bottosson.github.io/posts/oklab/
const M1 = [
[+4.0767416621, -3.2689665176, -0.7410521413],
[-1.2684380046, +2.6097574011, -0.3413193965],
[-0.0041960863, -0.7034186147, +1.707614701]];


// Matrix for Linear sRGB -> OKLab (Inverse of M1 approx)
const M1_INV = [
[0.4122214708, 0.5363325363, 0.0514459929],
[0.2119034982, 0.6806995451, 0.1073969566],
[0.0883024619, 0.2817188376, 0.6299787005]];


// --- Core Math Functions ---

function clip(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

// Gamma correction for sRGB
function linearToSrgb(c: number): number {
  return c >= 0.0031308 ? 1.055 * Math.pow(c, 1.0 / 2.4) - 0.055 : 12.92 * c;
}

function srgbToLinear(c: number): number {
  return c >= 0.04045 ? Math.pow((c + 0.055) / 1.055, 2.4) : c / 12.92;
}

// --- Conversions ---

/**
 * Converts OKLCH to RGB (0-255).
 * Note: Resulting RGB values may be outside 0-255 if outside sRGB gamut.
 */
export function oklchToRgb(l: number, c: number, h: number): RGB {
  // 1. OKLCH -> OKLab
  // l is 0-100 in UI, but 0-1 in math usually. Let's assume input l is 0-1.
  // If input l is 0-100 (CSS standard), we divide by 100?
  // The prompt says "lightness (100 at top)". Let's assume input l is 0-100.
  const L = l / 100;
  const a = c * Math.cos(h * Math.PI / 180);
  const b = c * Math.sin(h * Math.PI / 180);

  // 2. OKLab -> Linear RGB (approximate via LMS)
  // Actually the standard transformation is:
  // OKLab -> LMS -> Linear RGB

  // From https://bottosson.github.io/posts/oklab/
  // l_ = L + 0.3963377774 * a + 0.2158037573 * b
  // m_ = L - 0.1055613458 * a - 0.0638541728 * b
  // s_ = L - 0.0894841775 * a - 1.2914855480 * b

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l__ = l_ * l_ * l_;
  const m__ = m_ * m_ * m_;
  const s__ = s_ * s_ * s_;

  // LMS -> Linear RGB
  const rLin = +4.0767416621 * l__ - 3.2689665176 * m__ - 0.7410521413 * s__;
  const gLin = -1.2684380046 * l__ + 2.6097574011 * m__ - 0.3413193965 * s__;
  const bLin = -0.0041960863 * l__ - 0.7034186147 * m__ + 1.707614701 * s__;

  // 3. Linear RGB -> sRGB
  return {
    r: linearToSrgb(rLin) * 255,
    g: linearToSrgb(gLin) * 255,
    b: linearToSrgb(bLin) * 255
  };
}

/**
 * Converts RGB (0-255) to OKLCH.
 */
export function rgbToOklch(r: number, g: number, b: number): OKLCH {
  // 1. sRGB -> Linear RGB
  const rLin = srgbToLinear(r / 255);
  const gLin = srgbToLinear(g / 255);
  const bLin = srgbToLinear(b / 255);

  // 2. Linear RGB -> LMS
  const l = 0.4122214708 * rLin + 0.5363325363 * gLin + 0.0514459929 * bLin;
  const m = 0.2119034982 * rLin + 0.6806995451 * gLin + 0.1073969566 * bLin;
  const s = 0.0883024619 * rLin + 0.2817188376 * gLin + 0.6299787005 * bLin;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  // 3. LMS -> OKLab
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  // 4. OKLab -> OKLCH
  const C = Math.sqrt(a * a + b_ * b_);
  let h = Math.atan2(b_, a) * 180 / Math.PI;

  if (h < 0) h += 360;

  return {
    l: L * 100, // Scale to 0-100
    c: C,
    h: h
  };
}

/**
 * Converts OKLCH to Hex string.
 */
export function oklchToHex(l: number, c: number, h: number): string {
  const { r, g, b } = oklchToRgb(l, c, h);

  // Clamp for hex display
  const rClamped = Math.round(clip(r, 0, 255));
  const gClamped = Math.round(clip(g, 0, 255));
  const bClamped = Math.round(clip(b, 0, 255));

  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(rClamped)}${toHex(gClamped)}${toHex(bClamped)}`;
}

/**
 * Converts Hex string to OKLCH.
 */
export function hexToOklch(hex: string): OKLCH | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return null;

  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);

  return rgbToOklch(r, g, b);
}

/**
 * Checks if an OKLCH color is within the sRGB gamut.
 */
export function isInGamut(l: number, c: number, h: number): boolean {
  const { r, g, b } = oklchToRgb(l, c, h);
  // Allow a tiny epsilon for floating point errors
  const epsilon = -0.5;
  return (
    r >= epsilon &&
    r <= 255.5 &&
    g >= epsilon &&
    g <= 255.5 &&
    b >= epsilon &&
    b <= 255.5);

}

/**
 * Clamps an OKLCH color to the sRGB gamut by reducing chroma.
 * Uses binary search to find the maximum chroma that fits.
 */
export function clampToGamut(l: number, c: number, h: number): OKLCH {
  if (isInGamut(l, c, h)) return { l, c, h };

  let min = 0;
  let max = c;
  let result = c;

  // Binary search for max chroma
  for (let i = 0; i < 10; i++) {
    const mid = (min + max) / 2;
    if (isInGamut(l, mid, h)) {
      min = mid;
      result = mid;
    } else {
      max = mid;
    }
  }

  return { l, c: result, h };
}