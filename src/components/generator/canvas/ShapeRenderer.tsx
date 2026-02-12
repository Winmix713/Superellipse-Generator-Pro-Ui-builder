import React, { useMemo, memo } from 'react';
import { SuperellipseState } from '../../../types';
import { getPerCornerSuperellipsePath } from '../../../utils/superellipse';
import {
  buildMultiShadowCSS,
  buildFilterCSS,
  buildTransformCSS } from
'../../../hooks/useExportActions';
interface ShapeRendererProps {
  state: SuperellipseState;
  textLayerVisible: boolean;
}
/**
 * Renders the main superellipse shape with fill, stroke, noise texture, and text overlay.
 * Memoized to prevent re-renders when only canvas view (pan/zoom) changes.
 */
export const ShapeRenderer = memo(function ShapeRenderer({
  state,
  textLayerVisible
}: ShapeRendererProps) {
  const pathData = useMemo(() => {
    return getPerCornerSuperellipsePath(
      state.width,
      state.height,
      state.useIndividualCorners ?
      state.cornerExponents :
      {
        tl: state.exponent,
        tr: state.exponent,
        br: state.exponent,
        bl: state.exponent
      }
    );
  }, [
  state.width,
  state.height,
  state.exponent,
  state.cornerExponents,
  state.useIndividualCorners]
  );
  const background = useMemo(() => {
    const stops = [...state.gradientStops].sort(
      (a, b) => a.position - b.position
    );
    const stopsStr = stops.map((s) => `${s.color} ${s.position}%`).join(', ');
    switch (state.fillType) {
      case 'solid':
        return state.solidColor;
      case 'linear':
        return `linear-gradient(${state.gradientAngle}deg, ${stopsStr})`;
      case 'radial':
        return `radial-gradient(circle at center, ${stopsStr})`;
      case 'conic':
        return `conic-gradient(from ${state.gradientAngle}deg at 50% 50%, ${stopsStr})`;
      default:
        return state.solidColor;
    }
  }, [
  state.fillType,
  state.solidColor,
  state.gradientStops,
  state.gradientAngle]
  );
  const shadowCSS = useMemo(() => buildMultiShadowCSS(state), [state.shadows]);
  const filterCSS = useMemo(
    () => buildFilterCSS(state),
    [
    state.blur,
    state.filterBrightness,
    state.filterContrast,
    state.filterSaturate,
    state.filterHueRotate,
    state.filterGrayscale]

  );
  const transformCSS = useMemo(
    () => buildTransformCSS(state),
    [
    state.rotation,
    state.flipH,
    state.flipV,
    state.scale,
    state.skewX,
    state.skewY,
    state.rotateX,
    state.rotateY]

  );
  const animationDuration = `${(11 - state.animationSpeed) * 0.5}s`;
  const animationStyle: React.CSSProperties = useMemo(() => {
    if (!state.animationEnabled || state.animationType === 'none') return {};
    const anims: Record<string, string> = {
      pulse: `se-pulse ${animationDuration} ease-in-out infinite`,
      rotate: `se-rotate ${animationDuration} linear infinite`,
      float: `se-float ${animationDuration} ease-in-out infinite`,
      bounce: `se-bounce ${animationDuration} ease-in-out infinite`,
      shake: `se-shake ${animationDuration} ease-in-out infinite`,
      'fade-in': `se-fade-in ${animationDuration} ease-in-out infinite`,
      'scale-up': `se-scale-up ${animationDuration} ease-in-out infinite`,
      'slide-in': `se-slide-in ${animationDuration} ease-in-out infinite`
    };
    return {
      animation: anims[state.animationType] || ''
    };
  }, [state.animationEnabled, state.animationType, animationDuration]);
  const shapeStyle: React.CSSProperties = useMemo(
    () => ({
      width: state.width,
      height: state.height,
      background,
      clipPath: `path('${pathData}')`,
      transform: transformCSS || 'none',
      filter: filterCSS || 'none',
      backdropFilter:
      state.backdropBlur > 0 ? `blur(${state.backdropBlur}px)` : 'none',
      boxShadow: shadowCSS || 'none',
      perspective: state.perspective > 0 ? `${state.perspective}px` : 'none',
      ...animationStyle
    }),
    [
    state.width,
    state.height,
    background,
    pathData,
    transformCSS,
    filterCSS,
    state.backdropBlur,
    shadowCSS,
    state.perspective,
    animationStyle]

  );
  const textDecoration = useMemo(() => {
    return (
      [
      state.textUnderline ? 'underline' : '',
      state.textStrikethrough ? 'line-through' : ''].

      filter(Boolean).
      join(' ') || 'none');

  }, [state.textUnderline, state.textStrikethrough]);
  return (
    <div
      className="relative z-20 shadow-2xl"
      style={{
        perspective: state.perspective > 0 ? `${state.perspective}px` : 'none'
      }}>

      <div style={shapeStyle}>
        {state.noiseOpacity > 0 &&
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: state.noiseOpacity,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px',
            mixBlendMode: 'overlay'
          }} />

        }
      </div>
      {state.strokeWidth > 0 &&
      <svg
        className="absolute inset-0 pointer-events-none overflow-visible"
        width={state.width}
        height={state.height}
        viewBox={`0 0 ${state.width} ${state.height}`}
        style={{
          transform: state.rotation ? `rotate(${state.rotation}deg)` : 'none'
        }}>

          <path
          d={pathData}
          fill="none"
          stroke={state.strokeColor}
          strokeWidth={state.strokeWidth} />

        </svg>
      }
      {textLayerVisible && state.textContent &&
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
        style={{
          transform: state.rotation ? `rotate(${state.rotation}deg)` : 'none'
        }}>

          <span
          style={{
            fontFamily: state.textFontFamily,
            fontSize: `${state.textFontSize}px`,
            fontWeight: state.textFontWeight,
            fontStyle: state.textItalic ? 'italic' : 'normal',
            textDecoration,
            color: state.textColor,
            letterSpacing: `${state.textLetterSpacing}px`,
            textAlign: state.textAlign,
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>

            {state.textContent}
          </span>
        </div>
      }
    </div>);

});