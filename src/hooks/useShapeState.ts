import { useState, useCallback } from 'react';
import { SuperellipseState, ShadowLayer } from '../types';

/**
 * Initial default state for the superellipse shape.
 */
export const INITIAL_STATE: SuperellipseState = {
  width: 200,
  height: 200,
  exponent: 4,
  cornerExponents: { tl: 4, tr: 4, br: 4, bl: 4 },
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
  oklch: { lightness: 70, chroma: 0.18, hue: 264 },
  glowEnabled: true,
  glowIntensity: 0.6,
  glowLayers: [
  { id: 'l1', blur: 8, opacity: 0.6, scale: 1.05, enabled: true },
  { id: 'l2', blur: 20, opacity: 0.4, scale: 1.15, enabled: true }],

  // Multi-shadow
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

  // Legacy shadow (backward compat)
  shadow: {
    enabled: false,
    color: '#000000',
    blur: 20,
    offsetX: 0,
    offsetY: 10,
    spread: 0,
    inset: false
  },
  blur: 0,
  backdropBlur: 0,
  // CSS Filters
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
};

const STORAGE_KEY = 'superellipse-state';

/**
 * Loads previously saved state from localStorage, merging with defaults.
 * Handles migration from old single-shadow to multi-shadow format.
 */
export function loadSavedState(): SuperellipseState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);

      // Migration: old single shadow → multi-shadow array
      if (
      parsed.shadow && (
      !parsed.shadows || !Array.isArray(parsed.shadows)))
      {
        parsed.shadows = [
        {
          id: 's1',
          enabled: parsed.shadow.enabled ?? false,
          color: parsed.shadow.color ?? '#000000',
          blur: parsed.shadow.blur ?? 20,
          offsetX: parsed.shadow.offsetX ?? 0,
          offsetY: parsed.shadow.offsetY ?? 10,
          spread: parsed.shadow.spread ?? 0,
          inset: parsed.shadow.inset ?? false
        }];

      }

      return { ...INITIAL_STATE, ...parsed };
    }
  } catch (e) {
    console.error('Failed to load saved state:', e);
  }
  return INITIAL_STATE;
}

/**
 * Hook for managing the core shape state.
 */
export function useShapeState(initialState: SuperellipseState) {
  const [state, setState] = useState<SuperellipseState>(initialState);

  const updateState = useCallback((updates: Partial<SuperellipseState>) => {
    setState((prev) => {
      const newState = { ...prev, ...updates };
      if (prev.lockAspectRatio && updates.width && !updates.height) {
        newState.height = Math.round(updates.width * (prev.height / prev.width));
      } else if (prev.lockAspectRatio && updates.height && !updates.width) {
        newState.width = Math.round(updates.height * (prev.width / prev.height));
      }
      // Keep legacy shadow in sync with first shadow layer
      if (updates.shadows && updates.shadows.length > 0) {
        const first = updates.shadows[0];
        newState.shadow = {
          enabled: first.enabled,
          color: first.color,
          blur: first.blur,
          offsetX: first.offsetX,
          offsetY: first.offsetY,
          spread: first.spread,
          inset: first.inset
        };
      }
      return newState;
    });
  }, []);

  const resetState = useCallback(() => {
    setState(INITIAL_STATE);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // --- Glow layer CRUD ---
  const updateGlowLayer = useCallback(
    (id: string, updates: Partial<SuperellipseState['glowLayers'][0]>) => {
      setState((prev) => ({
        ...prev,
        glowLayers: prev.glowLayers.map((l) =>
        l.id === id ? { ...l, ...updates } : l
        )
      }));
    },
    []
  );

  const addGlowLayer = useCallback(() => {
    setState((prev) => {
      if (prev.glowLayers.length >= 5) return prev;
      return {
        ...prev,
        glowLayers: [
        ...prev.glowLayers,
        {
          id: `l${Date.now()}`,
          blur: 15,
          opacity: 0.5,
          scale: 1.1,
          enabled: true
        }]

      };
    });
  }, []);

  const removeGlowLayer = useCallback((id: string) => {
    setState((prev) => {
      if (prev.glowLayers.length <= 1) return prev;
      return { ...prev, glowLayers: prev.glowLayers.filter((l) => l.id !== id) };
    });
  }, []);

  const toggleGlow = useCallback(() => {
    setState((prev) => ({ ...prev, glowEnabled: !prev.glowEnabled }));
  }, []);

  // --- Shadow layer CRUD ---
  const updateShadowLayer = useCallback(
    (id: string, updates: Partial<ShadowLayer>) => {
      setState((prev) => {
        const newShadows = prev.shadows.map((s) =>
        s.id === id ? { ...s, ...updates } : s
        );
        const first = newShadows[0];
        return {
          ...prev,
          shadows: newShadows,
          shadow: first ?
          {
            enabled: first.enabled,
            color: first.color,
            blur: first.blur,
            offsetX: first.offsetX,
            offsetY: first.offsetY,
            spread: first.spread,
            inset: first.inset
          } :
          prev.shadow
        };
      });
    },
    []
  );

  const addShadowLayer = useCallback(() => {
    setState((prev) => {
      if (prev.shadows.length >= 5) return prev;
      return {
        ...prev,
        shadows: [
        ...prev.shadows,
        {
          id: `s${Date.now()}`,
          enabled: true,
          color: '#000000',
          blur: 15,
          offsetX: 0,
          offsetY: 5,
          spread: 0,
          inset: false
        }]

      };
    });
  }, []);

  const removeShadowLayer = useCallback((id: string) => {
    setState((prev) => {
      if (prev.shadows.length <= 1) return prev;
      return { ...prev, shadows: prev.shadows.filter((s) => s.id !== id) };
    });
  }, []);

  const reorderShadowLayer = useCallback(
    (id: string, direction: 'up' | 'down') => {
      setState((prev) => {
        const index = prev.shadows.findIndex((s) => s.id === id);
        if (index === -1) return prev;

        const newShadows = [...prev.shadows];
        if (direction === 'up' && index > 0) {
          ;[newShadows[index], newShadows[index - 1]] = [
          newShadows[index - 1],
          newShadows[index]];

        } else if (direction === 'down' && index < newShadows.length - 1) {
          ;[newShadows[index], newShadows[index + 1]] = [
          newShadows[index + 1],
          newShadows[index]];

        } else {
          return prev;
        }

        // Sync legacy shadow
        const first = newShadows[0];
        return {
          ...prev,
          shadows: newShadows,
          shadow: first ?
          {
            enabled: first.enabled,
            color: first.color,
            blur: first.blur,
            offsetX: first.offsetX,
            offsetY: first.offsetY,
            spread: first.spread,
            inset: first.inset
          } :
          prev.shadow
        };
      });
    },
    []
  );

  // --- Flip ---
  const flipHorizontal = useCallback(() => {
    setState((prev) => ({ ...prev, flipH: !prev.flipH }));
  }, []);

  const flipVertical = useCallback(() => {
    setState((prev) => ({ ...prev, flipV: !prev.flipV }));
  }, []);

  // --- Gradient stops ---
  const addGradientStop = useCallback(() => {
    setState((prev) => {
      const stops = [...prev.gradientStops];
      const firstPos = stops[0]?.position ?? 0;
      const lastPos = stops[stops.length - 1]?.position ?? 100;
      const mid = Math.round((firstPos + lastPos) / 2);
      return {
        ...prev,
        gradientStops: [
        ...stops,
        {
          id: Date.now().toString(),
          color: '#a855f7',
          position: mid
        }].
        sort((a, b) => a.position - b.position)
      };
    });
  }, []);

  const removeGradientStop = useCallback((id: string) => {
    setState((prev) =>
    prev.gradientStops.length <= 2 ?
    prev :
    {
      ...prev,
      gradientStops: prev.gradientStops.filter((s) => s.id !== id)
    }
    );
  }, []);

  const updateGradientStop = useCallback(
    (id: string, updates: Partial<{color: string;position: number;}>) => {
      setState((prev) => ({
        ...prev,
        gradientStops: prev.gradientStops.map((s) =>
        s.id === id ? { ...s, ...updates } : s
        )
      }));
    },
    []
  );

  return {
    state,
    setState,
    updateState,
    resetState,
    updateGlowLayer,
    addGlowLayer,
    removeGlowLayer,
    toggleGlow,
    updateShadowLayer,
    addShadowLayer,
    removeShadowLayer,
    reorderShadowLayer,
    flipHorizontal,
    flipVertical,
    addGradientStop,
    removeGradientStop,
    updateGradientStop
  };
}