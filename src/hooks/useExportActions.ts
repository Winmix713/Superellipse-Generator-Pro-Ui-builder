import { useCallback, useMemo } from 'react';
import { SuperellipseState, ToastMessage } from '../types';
import { getPerCornerSuperellipsePath } from '../utils/superellipse';
import { generateReactComponent } from '../utils/share';

/**
 * Builds a CSS gradient string from the current state.
 */
export function buildGradientCSS(state: SuperellipseState): string {
  const stops = [...state.gradientStops].sort((a, b) => a.position - b.position);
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
}

/**
 * Builds a CSS filter string from the current state.
 */
export function buildFilterCSS(state: SuperellipseState): string {
  const parts: string[] = [];
  if (state.blur > 0) parts.push(`blur(${state.blur}px)`);
  if (state.filterBrightness !== 100)
  parts.push(`brightness(${state.filterBrightness}%)`);
  if (state.filterContrast !== 100)
  parts.push(`contrast(${state.filterContrast}%)`);
  if (state.filterSaturate !== 100)
  parts.push(`saturate(${state.filterSaturate}%)`);
  if (state.filterHueRotate !== 0)
  parts.push(`hue-rotate(${state.filterHueRotate}deg)`);
  if (state.filterGrayscale !== 0)
  parts.push(`grayscale(${state.filterGrayscale}%)`);
  return parts.length > 0 ? parts.join(' ') : '';
}

/**
 * Builds a CSS transform string from the current state.
 */
export function buildTransformCSS(state: SuperellipseState): string {
  const parts: string[] = [];
  if (state.rotation !== 0) parts.push(`rotate(${state.rotation}deg)`);
  if (state.flipH) parts.push('scaleX(-1)');
  if (state.flipV) parts.push('scaleY(-1)');
  if (state.scale !== 1) parts.push(`scale(${state.scale})`);
  if (state.skewX !== 0) parts.push(`skewX(${state.skewX}deg)`);
  if (state.skewY !== 0) parts.push(`skewY(${state.skewY}deg)`);
  if (state.rotateX !== 0) parts.push(`rotateX(${state.rotateX}deg)`);
  if (state.rotateY !== 0) parts.push(`rotateY(${state.rotateY}deg)`);
  return parts.length > 0 ? parts.join(' ') : '';
}

/**
 * Builds a CSS box-shadow string from multi-shadow layers.
 */
export function buildMultiShadowCSS(state: SuperellipseState): string {
  const enabled = state.shadows.filter((s) => s.enabled);
  if (enabled.length === 0) return '';
  return enabled.
  map(
    (s) =>
    `${s.inset ? 'inset ' : ''}${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px ${s.color}`
  ).
  join(', ');
}

/**
 * Hook for all export-related actions.
 */
export function useExportActions(
state: SuperellipseState,
addToast: (text: string, type?: ToastMessage['type']) => void)
{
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

  const svgString = useMemo(() => {
    const stops = [...state.gradientStops].sort(
      (a, b) => a.position - b.position
    );
    let fillContent = '';
    let defs = '';

    if (state.fillType === 'solid') {
      fillContent = `fill='${state.solidColor}'`;
    } else if (state.fillType === 'linear') {
      fillContent = `fill='url(#grad)'`;
      defs += `<linearGradient id='grad' gradientTransform='rotate(${state.gradientAngle})'>${stops.map((s) => `<stop offset='${s.position}%' stop-color='${s.color}'/>`).join('')}</linearGradient>`;
    } else if (state.fillType === 'radial') {
      fillContent = `fill='url(#grad)'`;
      defs += `<radialGradient id='grad' cx='50%' cy='50%' r='50%'>${stops.map((s) => `<stop offset='${s.position}%' stop-color='${s.color}'/>`).join('')}</radialGradient>`;
    } else {
      fillContent = `fill='${stops[0]?.color || state.solidColor}'`;
    }

    let textContent = '';
    if (state.textContent) {
      textContent = `<text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='${state.textColor}' font-family='${state.textFontFamily}' font-size='${state.textFontSize}' font-weight='${state.textFontWeight}' letter-spacing='${state.textLetterSpacing}'>${state.textContent}</text>`;
    }

    const filterCSS = buildFilterCSS(state);
    if (filterCSS) {
      defs += `<filter id='effects'>${state.blur > 0 ? `<feGaussianBlur in='SourceGraphic' stdDeviation='${state.blur / 2}' />` : ''}</filter>`;
    } else if (state.blur > 0) {
      defs += `<filter id='blur'><feGaussianBlur in='SourceGraphic' stdDeviation='${state.blur / 2}' /></filter>`;
    }

    // --- Multi-Shadow SVG Logic ---
    const enabledShadows = state.shadows.filter((s) => s.enabled);
    const insetShadows = enabledShadows.filter((s) => s.inset);
    const insetCount = insetShadows.length;

    // Filter out inset shadows for SVG rendering as they are not supported by simple feDropShadow/feMerge
    // (Complex inset shadow in SVG requires masking which is out of scope for this fix)
    const renderableShadows = enabledShadows.filter((s) => !s.inset);

    let shadowFilterId = '';

    if (renderableShadows.length > 0) {
      shadowFilterId = 'shadows';
      let filterContent = '';
      let mergeContent = '';

      // Generate primitives for each shadow
      renderableShadows.forEach((s, i) => {
        // 1. Blur alpha
        filterContent += `<feGaussianBlur in="SourceAlpha" stdDeviation="${s.blur / 2}" result="blur${i}"/>`;
        // 2. Offset
        filterContent += `<feOffset in="blur${i}" dx="${s.offsetX}" dy="${s.offsetY}" result="offset${i}"/>`;
        // 3. Color
        filterContent += `<feFlood flood-color="${s.color}" result="flood${i}"/>`;
        // 4. Composite (clip to shape)
        filterContent += `<feComposite in="flood${i}" in2="offset${i}" operator="in" result="shadow${i}"/>`;

        mergeContent += `<feMergeNode in="shadow${i}"/>`;
      });

      // Add SourceGraphic on top
      mergeContent += `<feMergeNode in="SourceGraphic"/>`;

      defs += `<filter id="${shadowFilterId}"><feMerge>${filterContent}${mergeContent}</feMerge></filter>`;
    }

    const filterAttr = [
    state.blur > 0 ? 'url(#blur)' : '',
    shadowFilterId ? `url(#${shadowFilterId})` : ''].

    filter(Boolean).
    join(' ');

    const transform =
    buildTransformCSS(state) ||
    `rotate(${state.rotation}, ${state.width / 2}, ${state.height / 2})`;

    const insetComment =
    insetCount > 0 ?
    `<!-- Note: ${insetCount} inset shadow(s) omitted — CSS-only feature -->\n` :
    '';

    return `${insetComment}<svg xmlns='http://www.w3.org/2000/svg' width='${state.width}' height='${state.height}' viewBox='0 0 ${state.width} ${state.height}'><defs>${defs}</defs><g transform='${transform}' ${filterAttr ? `filter='${filterAttr}'` : ''}><path d='${pathData}' ${fillContent} ${state.strokeWidth > 0 ? `stroke='${state.strokeColor}' stroke-width='${state.strokeWidth}'` : ''} />${textContent}</g></svg>`;
  }, [state, pathData]);

  const exportSVG = useCallback(() => {
    try {
      const blob = new Blob([svgString], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'superellipse.svg';
      a.click();
      URL.revokeObjectURL(url);

      // Check for inset shadows and warn user
      const hasInsetShadows = state.shadows.some((s) => s.enabled && s.inset);
      if (hasInsetShadows) {
        addToast('⚠️ Inset shadows are CSS-only — not rendered in SVG', 'info');
      } else {
        addToast('SVG downloaded', 'success');
      }
    } catch (error) {
      addToast('SVG export failed', 'error');
    }
  }, [svgString, addToast, state.shadows]);

  const copySVG = useCallback(() => {
    try {
      navigator.clipboard.writeText(svgString);

      // Check for inset shadows and warn user
      const hasInsetShadows = state.shadows.some((s) => s.enabled && s.inset);
      if (hasInsetShadows) {
        addToast('⚠️ Inset shadows are CSS-only — not rendered in SVG', 'info');
      } else {
        addToast('SVG copied to clipboard', 'success');
      }
    } catch (error) {
      addToast('Failed to copy SVG', 'error');
    }
  }, [svgString, addToast, state.shadows]);

  const exportPNG = useCallback(
    (scale: number = 2) => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        canvas.width = state.width * scale;
        canvas.height = state.height * scale;
        img.onload = () => {
          if (ctx) {
            ctx.scale(scale, scale);
            ctx.drawImage(img, 0, 0);
            canvas.toBlob((blob) => {
              if (blob) {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `superellipse-${scale}x.png`;
                a.click();
                URL.revokeObjectURL(url);
              }
            });
          }
        };
        img.onerror = () =>
        addToast('PNG export failed: image rendering error', 'error');
        img.src =
        'data:image/svg+xml;base64,' +
        btoa(unescape(encodeURIComponent(svgString)));
        addToast(`PNG (${scale}x) downloaded`, 'success');
      } catch (error) {
        addToast('PNG export failed', 'error');
      }
    },
    [svgString, state.width, state.height, addToast]
  );

  const exportCSS = useCallback(() => {
    try {
      const background = buildGradientCSS(state);
      const shadowCSS = buildMultiShadowCSS(state);
      const filterCSS = buildFilterCSS(state);
      const transformCSS = buildTransformCSS(state);

      const lines = [
      `/* Superellipse Generator PRO V7 */`,
      `.superellipse {`,
      `  width: ${state.width}px;`,
      `  height: ${state.height}px;`,
      `  background: ${background};`,
      `  clip-path: path('${pathData}');`];


      if (transformCSS) lines.push(`  transform: ${transformCSS};`);
      if (state.perspective > 0)
      lines.push(`  perspective: ${state.perspective}px;`);
      if (filterCSS) lines.push(`  filter: ${filterCSS};`);
      if (state.backdropBlur > 0)
      lines.push(`  backdrop-filter: blur(${state.backdropBlur}px);`);
      if (shadowCSS) lines.push(`  box-shadow: ${shadowCSS};`);
      if (state.strokeWidth > 0)
      lines.push(
        `  /* Stroke: ${state.strokeWidth}px ${state.strokeColor} — use SVG for accurate stroke */`
      );

      lines.push(`}`);

      const css = lines.join('\n');
      navigator.clipboard.writeText(css);
      addToast('CSS copied to clipboard', 'success');
    } catch (error) {
      addToast('Failed to copy CSS', 'error');
    }
  }, [state, pathData, addToast]);

  const copyProperties = useCallback(() => {
    try {
      navigator.clipboard.writeText(JSON.stringify(state));
      addToast('Properties copied to clipboard', 'success');
    } catch (error) {
      addToast('Failed to copy properties', 'error');
    }
  }, [state, addToast]);

  const pasteProperties = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === 'object' && parsed.width) {
        return parsed as Partial<SuperellipseState>;
      } else {
        addToast('Invalid properties data', 'error');
        return null;
      }
    } catch (error) {
      addToast('Failed to paste properties', 'error');
      return null;
    }
  }, [addToast]);

  const saveLocalCopy = useCallback(() => {
    try {
      localStorage.setItem('superellipse-state', JSON.stringify(state));
      addToast('Saved to local storage', 'success');
    } catch (error) {
      addToast('Failed to save', 'error');
    }
  }, [state, addToast]);

  return {
    pathData,
    svgString,
    exportSVG,
    copySVG,
    exportPNG,
    exportCSS,
    copyProperties,
    pasteProperties,
    saveLocalCopy
  };
}