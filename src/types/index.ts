// ============================================================================
// CONSTANTS & ENUMS
// ============================================================================

export const FillType = {
  SOLID: 'solid',
  LINEAR: 'linear',
  RADIAL: 'radial',
  CONIC: 'conic'
} as const;
export type FillType = (typeof FillType)[keyof typeof FillType];

export const AnimationType = {
  NONE: 'none',
  PULSE: 'pulse',
  ROTATE: 'rotate',
  FLOAT: 'float',
  BOUNCE: 'bounce',
  SHAKE: 'shake',
  FADE_IN: 'fade-in',
  SCALE_UP: 'scale-up',
  SLIDE_IN: 'slide-in'
} as const;
export type AnimationType = (typeof AnimationType)[keyof typeof AnimationType];

export const TextAlign = {
  LEFT: 'left',
  CENTER: 'center',
  RIGHT: 'right'
} as const;
export type TextAlign = (typeof TextAlign)[keyof typeof TextAlign];

export const LayerType = {
  SHAPE: 'shape',
  IMAGE: 'image',
  TEXT: 'text',
  GROUP: 'group',
  GLOW: 'glow'
} as const;
export type LayerType = (typeof LayerType)[keyof typeof LayerType];

export const ControlTab = {
  DESIGN: 'DESIGN',
  GLOW: 'GLOW',
  FX: 'FX',
  TEXT: 'TEXT'
} as const;
export type ControlTab = (typeof ControlTab)[keyof typeof ControlTab];

export const CanvasBgMode = {
  DARK: 'dark',
  LIGHT: 'light',
  CHECKERBOARD: 'checkerboard',
  CUSTOM: 'custom'
} as const;
export type CanvasBgMode = (typeof CanvasBgMode)[keyof typeof CanvasBgMode];

export const ToastType = {
  SUCCESS: 'success',
  INFO: 'info',
  ERROR: 'error'
} as const;
export type ToastType = (typeof ToastType)[keyof typeof ToastType];

export const BlendMode = {
  NORMAL: 'normal',
  MULTIPLY: 'multiply',
  SCREEN: 'screen',
  OVERLAY: 'overlay',
  DARKEN: 'darken',
  LIGHTEN: 'lighten',
  COLOR_DODGE: 'color-dodge',
  COLOR_BURN: 'color-burn',
  HARD_LIGHT: 'hard-light',
  SOFT_LIGHT: 'soft-light',
  DIFFERENCE: 'difference',
  EXCLUSION: 'exclusion',
  HUE: 'hue',
  SATURATION: 'saturation',
  COLOR: 'color',
  LUMINOSITY: 'luminosity'
} as const;
export type BlendMode = (typeof BlendMode)[keyof typeof BlendMode];

export const ExportFormat = {
  SVG: 'svg',
  PNG: 'png',
  CSS: 'css',
  REACT: 'react',
  JSON: 'json'
} as const;
export type ExportFormat = (typeof ExportFormat)[keyof typeof ExportFormat];

// ============================================================================
// CORE INTERFACES
// ============================================================================

/**
 * Gradient stop configuration
 */
export interface GradientStop {
  id: string;
  color: string;
  position: number;
}

/**
 * Individual glow layer configuration
 */
export interface GlowLayer {
  id: string;
  blur: number;
  opacity: number;
  scale: number;
  enabled: boolean;
}

/**
 * Individual shadow layer configuration (multi-shadow support)
 */
export interface ShadowLayer {
  id: string;
  enabled: boolean;
  color: string;
  blur: number;
  offsetX: number;
  offsetY: number;
  spread: number;
  inset: boolean;
}

/**
 * Legacy single shadow config — kept for backward compat during migration
 * @deprecated Use ShadowLayer[] instead
 */
export interface ShadowConfig {
  enabled: boolean;
  color: string;
  blur: number;
  offsetX: number;
  offsetY: number;
  spread: number;
  inset: boolean;
}

/**
 * Corner exponents for individual corner control
 */
export interface CornerExponents {
  tl: number;
  tr: number;
  br: number;
  bl: number;
}

/**
 * OKLCH color space representation
 */
export interface OklchColor {
  lightness: number;
  chroma: number;
  hue: number;
}

// ============================================================================
// MAIN STATE INTERFACE
// ============================================================================

export interface SuperellipseState {
  // --- Geometry ---
  width: number;
  height: number;
  exponent: number;
  cornerExponents: CornerExponents;
  lockAspectRatio: boolean;
  useIndividualCorners: boolean;

  // --- Transform (basic) ---
  rotation: number;
  x: number;
  y: number;
  flipH: boolean;
  flipV: boolean;

  // --- Transform (advanced) ---
  scale: number;
  skewX: number;
  skewY: number;
  perspective: number;
  rotateX: number;
  rotateY: number;

  // --- Fill ---
  fillType: FillType;
  solidColor: string;
  gradientStops: GradientStop[];
  gradientAngle: number;

  // --- OKLCH Color (for glow) ---
  oklch: OklchColor;

  // --- Glow ---
  glowEnabled: boolean;
  glowIntensity: number;
  glowLayers: GlowLayer[];

  // --- Multi-Shadow ---
  shadows: ShadowLayer[];

  // --- Legacy shadow (kept for migration, components should use shadows[]) ---
  shadow: ShadowConfig;

  // --- Effects ---
  blur: number;
  backdropBlur: number;

  // --- CSS Filters ---
  filterBrightness: number;
  filterContrast: number;
  filterSaturate: number;
  filterHueRotate: number;
  filterGrayscale: number;

  // --- Stroke ---
  strokeWidth: number;
  strokeColor: string;

  // --- Texture ---
  noiseOpacity: number;

  // --- Text ---
  textContent: string;
  textFontSize: number;
  textFontWeight: number;
  textColor: string;
  textFontFamily: string;
  textLetterSpacing: number;
  textAlign: 'left' | 'center' | 'right';
  textItalic: boolean;
  textUnderline: boolean;
  textStrikethrough: boolean;

  // --- Animation ---
  animationEnabled: boolean;
  animationType: AnimationType;
  animationSpeed: number;
}

// ============================================================================
// LAYER SYSTEM
// ============================================================================

export interface Layer {
  id: string;
  name: string;
  type: LayerType;
  visible: boolean;
  locked: boolean;
  opacity: number;
  blendMode: BlendMode;
  active?: boolean;
}

// ============================================================================
// PRESETS & UI
// ============================================================================

export interface Preset {
  id: string;
  name: string;
  state: Partial<SuperellipseState>;
  thumbnail?: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  type: ToastType;
}

export interface ContextMenuAction {
  label: string;
  shortcut?: string;
  icon?: React.ReactNode;
  action: () => void;
  divider?: boolean;
  danger?: boolean;
}

export interface ExportOptions {
  format: ExportFormat;
  scale?: number;
  includeBackground?: boolean;
}

// ============================================================================
// MENU BAR ACTIONS
// ============================================================================

export interface MenuBarActions {
  // File menu
  onNewDesign: () => void;
  onSaveLocal: () => void;
  onSavePreset: () => void;
  onExportSVG: () => void;
  onExportPNG: (scale?: number) => void;
  onExportCSS: () => void;
  onExportJSON: () => void;
  onImportJSON: () => void;
  onShareURL: () => void;

  // Edit menu
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onCopySVG: () => void;
  onCopyCSS: () => void;
  onCopyProperties: () => void;
  onPasteProperties: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onResetDefaults: () => void;

  // View menu
  onToggleLeftPanel: () => void;
  onToggleRightPanel: () => void;
  onToggleCodePreview: () => void;
  onToggleAllUI: () => void;
  onShowShortcuts: () => void;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  codePreviewOpen: boolean;

  // Object menu (transforms)
  onFlipH: () => void;
  onFlipV: () => void;
  onRotate180: () => void;
  onRotate90CW: () => void;
  onRotate90CCW: () => void;
  onBringToFront: () => void;
  onSendToBack: () => void;
  onToggleVisibility: () => void;
  onToggleLock: () => void;

  // Text menu
  onToggleBold: () => void;
  onToggleItalic: () => void;
  onToggleUnderline: () => void;
  onToggleStrikethrough: () => void;
  onSetTextAlign: (align: 'left' | 'center' | 'right') => void;
  textIsBold: boolean;
  textIsItalic: boolean;
  textIsUnderline: boolean;
  textIsStrikethrough: boolean;
  textAlign: 'left' | 'center' | 'right';

  // Tab switching
  onSwitchTab: (tab: string) => void;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type DeepPartial<T> = { [P in
keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P] };


export type StateUpdate = Partial<SuperellipseState>;

// ============================================================================
// TYPE GUARDS
// ============================================================================

export function isGradientFill(state: SuperellipseState): boolean {
  return state.fillType !== 'solid';
}

export function hasText(state: SuperellipseState): boolean {
  return !!state.textContent && state.textContent.length > 0;
}

export function hasAnimation(state: SuperellipseState): boolean {
  return state.animationEnabled && state.animationType !== 'none';
}

export function hasGlow(state: SuperellipseState): boolean {
  return state.glowEnabled && state.glowLayers.some((layer) => layer.enabled);
}

export function hasShadow(state: SuperellipseState): boolean {
  return state.shadows.some((s) => s.enabled);
}

export function hasFilters(state: SuperellipseState): boolean {
  return (
    state.filterBrightness !== 100 ||
    state.filterContrast !== 100 ||
    state.filterSaturate !== 100 ||
    state.filterHueRotate !== 0 ||
    state.filterGrayscale !== 0);

}

export function hasAdvancedTransform(state: SuperellipseState): boolean {
  return (
    state.scale !== 1 ||
    state.skewX !== 0 ||
    state.skewY !== 0 ||
    state.perspective !== 0 ||
    state.rotateX !== 0 ||
    state.rotateY !== 0);

}

// ============================================================================
// DEFAULT CREATORS
// ============================================================================

export const createDefaultGlowLayer = (): GlowLayer => ({
  id: `l${Date.now()}`,
  blur: 20,
  opacity: 0.5,
  scale: 1.1,
  enabled: true
});

export const createDefaultShadowLayer = (): ShadowLayer => ({
  id: `s${Date.now()}`,
  enabled: true,
  color: '#000000',
  blur: 20,
  offsetX: 0,
  offsetY: 10,
  spread: 0,
  inset: false
});

/** @deprecated Use createDefaultShadowLayer */
export const createDefaultShadow = (): ShadowConfig => ({
  enabled: false,
  color: '#000000',
  blur: 20,
  offsetX: 0,
  offsetY: 10,
  spread: 0,
  inset: false
});

export const createDefaultGradientStop = (
position: number = 0,
color: string = '#000000')
: GradientStop => ({
  id: Date.now().toString(),
  color,
  position
});

export const createDefaultCornerExponents = (
value: number = 4)
: CornerExponents => ({
  tl: value,
  tr: value,
  br: value,
  bl: value
});

export const createDefaultOklchColor = (): OklchColor => ({
  lightness: 70,
  chroma: 0.18,
  hue: 264
});

export const createDefaultSuperellipseState = (): SuperellipseState => ({
  width: 200,
  height: 200,
  exponent: 4,
  cornerExponents: createDefaultCornerExponents(),
  lockAspectRatio: true,
  useIndividualCorners: false,
  rotation: 0,
  x: 0,
  y: 0,
  flipH: false,
  flipV: false,
  // Advanced transform
  scale: 1,
  skewX: 0,
  skewY: 0,
  perspective: 0,
  rotateX: 0,
  rotateY: 0,
  // Fill
  fillType: 'linear',
  solidColor: '#6366f1',
  gradientStops: [
  { id: '1', color: '#6366f1', position: 0 },
  { id: '2', color: '#7c3aed', position: 100 }],

  gradientAngle: 135,
  oklch: createDefaultOklchColor(),
  glowEnabled: true,
  glowIntensity: 0.6,
  glowLayers: [
  { id: 'l1', blur: 8, opacity: 0.6, scale: 1.05, enabled: true },
  { id: 'l2', blur: 20, opacity: 0.4, scale: 1.15, enabled: true }],

  // Multi-shadow (default: one disabled shadow)
  shadows: [
  {
    id: 's1',
    enabled: false,
    color: '#000000',
    blur: 20,
    offsetX: 0,
    offsetY: 10,
    spread: 0,
    inset: false
  }],

  // Legacy shadow (kept for backward compat)
  shadow: createDefaultShadow(),
  blur: 0,
  backdropBlur: 0,
  // CSS Filters (defaults = no effect)
  filterBrightness: 100,
  filterContrast: 100,
  filterSaturate: 100,
  filterHueRotate: 0,
  filterGrayscale: 0,
  // Stroke
  strokeWidth: 0,
  strokeColor: '#ffffff',
  noiseOpacity: 0,
  // Text
  textContent: '',
  textFontSize: 24,
  textFontWeight: 600,
  textColor: '#ffffff',
  textFontFamily: 'Inter, sans-serif',
  textLetterSpacing: 0,
  textAlign: 'center',
  textItalic: false,
  textUnderline: false,
  textStrikethrough: false,
  // Animation
  animationEnabled: false,
  animationType: 'none',
  animationSpeed: 5
});