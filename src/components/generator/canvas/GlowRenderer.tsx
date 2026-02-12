import React, { useMemo, memo } from 'react';
import { SuperellipseState } from '../../../types';
import { getPerCornerSuperellipsePath } from '../../../utils/superellipse';
interface GlowRendererProps {
  state: SuperellipseState;
}
/**
 * Renders all glow layers behind the main shape.
 * Each glow layer uses OKLCH color space for perceptually uniform color control.
 * Memoized to avoid re-renders when non-glow properties change.
 */
export const GlowRenderer = memo(function GlowRenderer({
  state
}: GlowRendererProps) {
  const pathData = useMemo(() => {
    return getPerCornerSuperellipsePath(state.width, state.height, state.useIndividualCorners ? state.cornerExponents : {
      tl: state.exponent,
      tr: state.exponent,
      br: state.exponent,
      bl: state.exponent
    });
  }, [state.width, state.height, state.exponent, state.cornerExponents, state.useIndividualCorners]);
  const animationDuration = `${(11 - state.animationSpeed) * 0.5}s`;
  if (!state.glowEnabled) return null;
  return <>
      {state.glowLayers.map((layer, index) => <div key={layer.id} className="absolute transition-all duration-500 top-0 left-0" style={{
      width: state.width,
      height: state.height,
      clipPath: `path('${pathData}')`,
      filter: `blur(${layer.blur}px)`,
      opacity: layer.enabled ? layer.opacity * state.glowIntensity : 0,
      transform: `scale(${layer.scale}) rotate(${state.rotation}deg)`,
      backgroundColor: `oklch(${state.oklch.lightness}% ${state.oklch.chroma} ${state.oklch.hue})`,
      zIndex: index,
      ...(state.animationEnabled && state.animationType === 'pulse' ? {
        animation: `se-glow-pulse ${animationDuration} ease-in-out infinite`
      } : {})
    }} />)}
    </>;
});