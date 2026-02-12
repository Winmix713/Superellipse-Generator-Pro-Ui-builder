/**
 * Superellipse Path Generator
 *
 * Generates SVG path data for superellipses (Lamé curves) with per-corner exponent control.
 *
 * Mathematical basis:
 *   |x/a|^n + |y/b|^n = 1
 *
 * Parametric form:
 *   x(t) = a · sgn(cos t) · |cos t|^(2/n)
 *   y(t) = b · sgn(sin t) · |sin t|^(2/n)
 *
 * Special cases:
 *   n = 1  → Diamond (rhombus)
 *   n = 2  → Ellipse/Circle
 *   n = 4  → Squircle (iOS icon shape)
 *   n → ∞  → Rectangle
 *   0 < n < 1 → Astroid-like (concave)
 *
 * @module superellipse
 */

// ============================================================================
// Types and Interfaces
// ============================================================================

/**
 * Branded type for exponent values to ensure type safety
 */
export type Exponent = number & {
  readonly __brand: 'Exponent';
};

/**
 * Corner exponent configuration for per-corner curvature control.
 * Each corner can have an independent exponent value.
 */
export interface CornerExponents {
  /** Top-left corner exponent */
  tl: Exponent;
  /** Top-right corner exponent */
  tr: Exponent;
  /** Bottom-right corner exponent */
  br: Exponent;
  /** Bottom-left corner exponent */
  bl: Exponent;
}

/**
 * Options for path generation
 */
export interface PathOptions {
  /** Number of decimal places for coordinates (default: 2) */
  precision?: number;
  /** Enable path caching for repeated calls (default: true) */
  useCache?: boolean;
  /** Custom number of sampling steps (default: auto-calculated) */
  steps?: number;
  /** Minimum exponent value to prevent extreme curves (default: 0.1) */
  minExponent?: number;
  /** Maximum exponent value to prevent extreme curves (default: 50) */
  maxExponent?: number;
}

// ============================================================================
// Constants and Presets
// ============================================================================

/**
 * Mathematical constants
 */
const HALF_PI = Math.PI / 2;
const THREE_HALF_PI = 3 * Math.PI / 2;
const TWO_PI = 2 * Math.PI;

/**
 * Default configuration values
 */
const DEFAULTS = {
  PRECISION: 2,
  MIN_EXPONENT: 0.1,
  MAX_EXPONENT: 50,
  MIN_STEPS: 60,
  MAX_STEPS: 360,
  USE_CACHE: true
} as const;

/**
 * Preset superellipse configurations for common shapes
 */
export const SUPERELLIPSE_PRESETS = {
  /** Perfect circle (n=2) */
  CIRCLE: {
    tl: 2,
    tr: 2,
    br: 2,
    bl: 2
  } as CornerExponents,
  /** Standard squircle (n=4) */
  SQUIRCLE: {
    tl: 4,
    tr: 4,
    br: 4,
    bl: 4
  } as CornerExponents,
  /** iOS icon shape (n≈4.8) */
  IOS_ICON: {
    tl: 4.8,
    tr: 4.8,
    br: 4.8,
    bl: 4.8
  } as CornerExponents,
  /** Diamond/rhombus (n=1) */
  DIAMOND: {
    tl: 1,
    tr: 1,
    br: 1,
    bl: 1
  } as CornerExponents,
  /** Nearly rectangular (n=20) */
  RECTANGLE: {
    tl: 20,
    tr: 20,
    br: 20,
    bl: 20
  } as CornerExponents,
  /** Soft square (n=3) */
  SOFT_SQUARE: {
    tl: 3,
    tr: 3,
    br: 3,
    bl: 3
  } as CornerExponents,
  /** Rounded top, sharp bottom */
  SHIELD: {
    tl: 4,
    tr: 4,
    br: 1.5,
    bl: 1.5
  } as CornerExponents,
  /** Wave-like alternating corners */
  WAVE: {
    tl: 2,
    tr: 6,
    br: 2,
    bl: 6
  } as CornerExponents
} as const;

// ============================================================================
// Cache Implementation
// ============================================================================

/**
 * Simple LRU cache for generated paths
 */
class PathCache {
  private cache = new Map<string, string>();
  private maxSize: number;
  constructor(maxSize = 100) {
    this.maxSize = maxSize;
  }
  private generateKey(width: number, height: number, corners: CornerExponents, options: Required<PathOptions>): string {
    return `${width}:${height}:${corners.tl}:${corners.tr}:${corners.br}:${corners.bl}:${options.precision}:${options.steps}`;
  }
  get(width: number, height: number, corners: CornerExponents, options: Required<PathOptions>): string | undefined {
    const key = this.generateKey(width, height, corners, options);
    return this.cache.get(key);
  }
  set(width: number, height: number, corners: CornerExponents, options: Required<PathOptions>, path: string): void {
    const key = this.generateKey(width, height, corners, options);

    // Simple LRU: if cache is full, delete the oldest entry
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }
    this.cache.set(key, path);
  }
  clear(): void {
    this.cache.clear();
  }
  get size(): number {
    return this.cache.size;
  }
}
const pathCache = new PathCache();

/**
 * Clear the path cache. Useful for memory management in long-running applications.
 */
export function clearPathCache(): void {
  pathCache.clear();
}

/**
 * Get current cache size
 */
export function getPathCacheSize(): number {
  return pathCache.size;
}

// ============================================================================
// Validation and Utility Functions
// ============================================================================

/**
 * Validates and clamps an exponent value to safe bounds
 */
function validateExponent(n: number, min = DEFAULTS.MIN_EXPONENT, max = DEFAULTS.MAX_EXPONENT): Exponent {
  if (!isFinite(n) || isNaN(n)) {
    throw new Error(`Exponent must be a finite number, got: ${n}`);
  }
  return Math.max(min, Math.min(max, n)) as Exponent;
}

/**
 * Validates corner exponents configuration
 */
function validateCorners(corners: CornerExponents, options: Required<PathOptions>): CornerExponents {
  if (!corners || typeof corners !== 'object') {
    throw new Error('Invalid corners configuration');
  }
  const {
    tl,
    tr,
    br,
    bl
  } = corners;
  if (typeof tl !== 'number' || typeof tr !== 'number' || typeof br !== 'number' || typeof bl !== 'number') {
    throw new Error('All corner exponents must be numbers');
  }
  return {
    tl: validateExponent(tl, options.minExponent, options.maxExponent),
    tr: validateExponent(tr, options.minExponent, options.maxExponent),
    br: validateExponent(br, options.minExponent, options.maxExponent),
    bl: validateExponent(bl, options.minExponent, options.maxExponent)
  };
}

/**
 * Calculates optimal number of steps based on shape dimensions
 */
function calculateSteps(width: number, height: number, customSteps?: number): number {
  if (customSteps !== undefined) {
    return Math.max(DEFAULTS.MIN_STEPS, Math.min(DEFAULTS.MAX_STEPS, customSteps));
  }

  // Adaptive step count based on perimeter approximation
  const avgDimension = (width + height) / 2;
  const steps = Math.ceil(avgDimension / 2);
  return Math.max(DEFAULTS.MIN_STEPS, Math.min(DEFAULTS.MAX_STEPS, steps));
}

/**
 * Determines which corner exponent to use based on parametric angle
 * 
 * SVG coordinate system: y grows downward
 * Quadrant mapping (parametric angle → corner):
 *   0 to π/2      → Bottom-Right
 *   π/2 to π      → Bottom-Left
 *   π to 3π/2     → Top-Left
 *   3π/2 to 2π    → Top-Right
 */
function getCornerExponent(t: number, corners: CornerExponents): Exponent {
  if (t <= HALF_PI) {
    return corners.br;
  } else if (t <= Math.PI) {
    return corners.bl;
  } else if (t <= THREE_HALF_PI) {
    return corners.tl;
  } else {
    return corners.tr;
  }
}

// ============================================================================
// Core Path Generation
// ============================================================================

/**
 * Internal path generation function (non-cached)
 */
function generatePath(width: number, height: number, corners: CornerExponents, options: Required<PathOptions>): string {
  const a = width / 2;
  const b = height / 2;
  const steps = calculateSteps(width, height, options.steps);
  const precision = options.precision;
  let path = '';
  let lastX: number | null = null;
  let lastY: number | null = null;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps * TWO_PI;
    const n = getCornerExponent(t, corners);
    const cosT = Math.cos(t);
    const sinT = Math.sin(t);
    const absCosT = Math.abs(cosT);
    const absSinT = Math.abs(sinT);

    // Parametric superellipse formula with center offset
    const exp = 2 / n;
    const x = a * Math.sign(cosT) * Math.pow(absCosT, exp) + a;
    const y = b * Math.sign(sinT) * Math.pow(absSinT, exp) + b;

    // Round to specified precision
    const roundedX = Number(x.toFixed(precision));
    const roundedY = Number(y.toFixed(precision));

    // Skip duplicate points for optimization
    if (lastX === roundedX && lastY === roundedY) {
      continue;
    }
    if (i === 0) {
      path += `M ${roundedX} ${roundedY}`;
    } else {
      path += ` L ${roundedX} ${roundedY}`;
    }
    lastX = roundedX;
    lastY = roundedY;
  }
  path += ' Z';
  return path;
}

// ============================================================================
// Public API
// ============================================================================

/**
 * Generates an SVG path data string for a superellipse with individual corner exponents.
 *
 * The path is generated by sampling points around the parametric curve,
 * selecting the appropriate corner exponent based on the current quadrant.
 *
 * @param width - Total width of the bounding box in pixels (must be > 0)
 * @param height - Total height of the bounding box in pixels (must be > 0)
 * @param corners - Per-corner exponent values. Higher = more square, lower = more round/diamond
 * @param options - Optional configuration for precision, caching, and sampling
 * @returns SVG path data string (M...L...Z format) suitable for `<path d="...">` or `clip-path: path('...')`
 *
 * @throws {Error} If width or height are not positive numbers
 * @throws {Error} If corners configuration is invalid
 *
 * @example
 * ```ts
 * // Standard squircle (iOS icon shape)
 * const path = getPerCornerSuperellipsePath(200, 200, SUPERELLIPSE_PRESETS.SQUIRCLE);
 *
 * // Circle with high precision
 * const circle = getPerCornerSuperellipsePath(100, 100, SUPERELLIPSE_PRESETS.CIRCLE, {
 *   precision: 3
 * });
 *
 * // Mixed corners without caching
 * const mixed = getPerCornerSuperellipsePath(
 *   200,
 *   200,
 *   { tl: 2, tr: 6, br: 2, bl: 6 } as CornerExponents,
 *   { useCache: false }
 * );
 *
 * // Custom steps for smoother curve
 * const smooth = getPerCornerSuperellipsePath(300, 300, SUPERELLIPSE_PRESETS.IOS_ICON, {
 *   steps: 180
 * });
 * ```
 */
export function getPerCornerSuperellipsePath(width: number, height: number, corners: CornerExponents, options: PathOptions = {}): string {
  // Validate dimensions
  if (!isFinite(width) || !isFinite(height) || width <= 0 || height <= 0) {
    throw new Error(`Width and height must be positive numbers, got: ${width}x${height}`);
  }

  // Merge options with defaults
  const mergedOptions: Required<PathOptions> = {
    precision: options.precision ?? DEFAULTS.PRECISION,
    useCache: options.useCache ?? DEFAULTS.USE_CACHE,
    steps: options.steps,
    minExponent: options.minExponent ?? DEFAULTS.MIN_EXPONENT,
    maxExponent: options.maxExponent ?? DEFAULTS.MAX_EXPONENT
  };

  // Validate and normalize corners
  const validatedCorners = validateCorners(corners, mergedOptions);

  // Check cache if enabled
  if (mergedOptions.useCache) {
    const cached = pathCache.get(width, height, validatedCorners, mergedOptions);
    if (cached) {
      return cached;
    }
  }

  // Generate path
  const path = generatePath(width, height, validatedCorners, mergedOptions);

  // Store in cache if enabled
  if (mergedOptions.useCache) {
    pathCache.set(width, height, validatedCorners, mergedOptions, path);
  }
  return path;
}

/**
 * Helper function to create uniform corner exponents (all corners the same)
 */
export function createUniformCorners(exponent: number): CornerExponents {
  const validated = validateExponent(exponent);
  return {
    tl: validated,
    tr: validated,
    br: validated,
    bl: validated
  };
}

/**
 * Helper function to create corner exponents from partial configuration
 */
export function createCorners(partial: Partial<CornerExponents>): CornerExponents {
  const defaultExponent = 4 as Exponent;
  return {
    tl: partial.tl !== undefined ? validateExponent(partial.tl) : defaultExponent,
    tr: partial.tr !== undefined ? validateExponent(partial.tr) : defaultExponent,
    br: partial.br !== undefined ? validateExponent(partial.br) : defaultExponent,
    bl: partial.bl !== undefined ? validateExponent(partial.bl) : defaultExponent
  };
}

// ============================================================================
// Builder Pattern (Advanced Usage)
// ============================================================================

/**
 * Fluent builder for creating superellipse paths with a chainable API
 *
 * @example
 * ```ts
 * const path = new SuperellipseBuilder()
 *   .setSize(200, 200)
 *   .usePreset(SUPERELLIPSE_PRESETS.SQUIRCLE)
 *   .setPrecision(3)
 *   .build();
 *
 * const customPath = new SuperellipseBuilder()
 *   .setSize(300, 200)
 *   .setCorner('tl', 2)
 *   .setCorner('tr', 6)
 *   .setCorner('br', 2)
 *   .setCorner('bl', 6)
 *   .disableCache()
 *   .build();
 * ```
 */
export class SuperellipseBuilder {
  private width = 100;
  private height = 100;
  private corners: CornerExponents = SUPERELLIPSE_PRESETS.SQUIRCLE;
  private options: PathOptions = {};

  /**
   * Set the dimensions of the superellipse
   */
  setSize(width: number, height: number): this {
    this.width = width;
    this.height = height;
    return this;
  }

  /**
   * Set width only
   */
  setWidth(width: number): this {
    this.width = width;
    return this;
  }

  /**
   * Set height only
   */
  setHeight(height: number): this {
    this.height = height;
    return this;
  }

  /**
   * Set all corners to the same exponent value
   */
  setAllCorners(exponent: number): this {
    this.corners = createUniformCorners(exponent);
    return this;
  }

  /**
   * Set a specific corner exponent
   */
  setCorner(corner: keyof CornerExponents, exponent: number): this {
    this.corners[corner] = validateExponent(exponent);
    return this;
  }

  /**
   * Use a preset configuration
   */
  usePreset(preset: CornerExponents): this {
    this.corners = {
      ...preset
    };
    return this;
  }

  /**
   * Set custom corners
   */
  setCorners(corners: CornerExponents): this {
    this.corners = {
      ...corners
    };
    return this;
  }

  /**
   * Set coordinate precision
   */
  setPrecision(precision: number): this {
    this.options.precision = precision;
    return this;
  }

  /**
   * Set number of sampling steps
   */
  setSteps(steps: number): this {
    this.options.steps = steps;
    return this;
  }

  /**
   * Enable path caching
   */
  enableCache(): this {
    this.options.useCache = true;
    return this;
  }

  /**
   * Disable path caching
   */
  disableCache(): this {
    this.options.useCache = false;
    return this;
  }

  /**
   * Build and return the SVG path string
   */
  build(): string {
    return getPerCornerSuperellipsePath(this.width, this.height, this.corners, this.options);
  }

  /**
   * Reset builder to default values
   */
  reset(): this {
    this.width = 100;
    this.height = 100;
    this.corners = SUPERELLIPSE_PRESETS.SQUIRCLE;
    this.options = {};
    return this;
  }
}

// ============================================================================
// Exports
// ============================================================================

export default getPerCornerSuperellipsePath;