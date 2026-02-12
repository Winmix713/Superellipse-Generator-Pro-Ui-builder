import { SuperellipseState } from '../types';
import { INITIAL_STATE } from '../hooks/useShapeState';
import {
  buildGradientCSS,
  buildFilterCSS,
  buildTransformCSS } from
'../hooks/useExportActions';

/**
 * Generates a share URL by encoding only non-default state values.
 * Uses base64 encoding of a JSON diff for compact URLs.
 */
export function generateShareURL(state: SuperellipseState): string {
  const diff: Record<string, any> = {};
  const initial = INITIAL_STATE as Record<string, any>;
  const current = state as Record<string, any>;

  for (const key of Object.keys(current)) {
    const cur = current[key];
    const def = initial[key];

    if (typeof cur === 'object' && cur !== null) {
      const curStr = JSON.stringify(cur);
      const defStr = JSON.stringify(def);
      if (curStr !== defStr) {
        diff[key] = cur;
      }
    } else if (cur !== def) {
      diff[key] = cur;
    }
  }

  if (Object.keys(diff).length === 0) {
    return window.location.origin + window.location.pathname;
  }

  try {
    const json = JSON.stringify(diff);
    const encoded = btoa(unescape(encodeURIComponent(json)));
    return `${window.location.origin}${window.location.pathname}?s=${encoded}`;
  } catch (e) {
    console.error('Failed to generate share URL:', e);
    return window.location.origin + window.location.pathname;
  }
}

/**
 * Parses a share URL and returns partial state, or null if no share data.
 */
export function parseShareURL(): Partial<SuperellipseState> | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get('s');
    if (!encoded) return null;

    const json = decodeURIComponent(escape(atob(encoded)));
    const parsed = JSON.parse(json);

    if (parsed && typeof parsed === 'object') {
      return parsed as Partial<SuperellipseState>;
    }
  } catch (e) {
    console.error('Failed to parse share URL:', e);
  }
  return null;
}

/**
 * Exports state as a downloadable JSON file.
 */
export function exportJSON(state: SuperellipseState): void {
  const json = JSON.stringify(state, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'superellipse-design.json';
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Opens a file picker and imports JSON state.
 * Returns the parsed state or null on failure.
 */
export function importJSON(): Promise<Partial<SuperellipseState> | null> {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) {
        resolve(null);
        return;
      }
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (
        parsed &&
        typeof parsed === 'object' && (
        parsed.width || parsed.exponent))
        {
          resolve(parsed as Partial<SuperellipseState>);
        } else {
          resolve(null);
        }
      } catch {
        resolve(null);
      }
    };
    input.click();
  });
}

/**
 * Generates a React component string from the current state.
 */
export function generateReactComponent(
state: SuperellipseState,
pathData: string)
: string {
  const bg = buildGradientCSS(state);
  const transformParts: string[] = [];
  if (state.rotation !== 0) transformParts.push(`rotate(${state.rotation}deg)`);
  if (state.flipH) transformParts.push('scaleX(-1)');
  if (state.flipV) transformParts.push('scaleY(-1)');
  if (state.scale !== 1) transformParts.push(`scale(${state.scale})`);
  if (state.skewX !== 0) transformParts.push(`skewX(${state.skewX}deg)`);
  if (state.skewY !== 0) transformParts.push(`skewY(${state.skewY}deg)`);
  if (state.rotateX !== 0) transformParts.push(`rotateX(${state.rotateX}deg)`);
  if (state.rotateY !== 0) transformParts.push(`rotateY(${state.rotateY}deg)`);

  const filterParts: string[] = [];
  if (state.blur > 0) filterParts.push(`blur(${state.blur}px)`);
  if (state.filterBrightness !== 100)
  filterParts.push(`brightness(${state.filterBrightness}%)`);
  if (state.filterContrast !== 100)
  filterParts.push(`contrast(${state.filterContrast}%)`);
  if (state.filterSaturate !== 100)
  filterParts.push(`saturate(${state.filterSaturate}%)`);
  if (state.filterHueRotate !== 0)
  filterParts.push(`hue-rotate(${state.filterHueRotate}deg)`);
  if (state.filterGrayscale !== 0)
  filterParts.push(`grayscale(${state.filterGrayscale}%)`);

  const shadowParts = state.shadows.
  filter((s) => s.enabled).
  map(
    (s) =>
    `${s.inset ? 'inset ' : ''}${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px ${s.color}`
  ).
  join(', ');

  const styleLines: string[] = [
  `    width: size || ${state.width},`,
  `    height: size || ${state.height},`,
  `    background: '${bg}',`,
  `    clipPath: "path('${pathData}')",`];


  if (transformParts.length > 0) {
    styleLines.push(`    transform: '${transformParts.join(' ')}',`);
  }
  if (state.perspective > 0) {
    styleLines.push(`    perspective: ${state.perspective},`);
  }
  if (filterParts.length > 0) {
    styleLines.push(`    filter: '${filterParts.join(' ')}',`);
  }
  if (shadowParts) {
    styleLines.push(`    boxShadow: '${shadowParts}',`);
  }
  if (state.strokeWidth > 0) {
    styleLines.push(
      `    /* Stroke: use SVG overlay for ${state.strokeWidth}px ${state.strokeColor} */`
    );
  }

  let textJSX = '';
  if (state.textContent) {
    textJSX = `\n      <span style={{
        fontFamily: '${state.textFontFamily}',
        fontSize: ${state.textFontSize},
        fontWeight: ${state.textFontWeight},
        color: '${state.textColor}',
        letterSpacing: ${state.textLetterSpacing},
      }}>
        ${state.textContent}
      </span>`;
  }

  return `import React from 'react';

interface SuperellipseProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number | string;
}

export function Superellipse({ size, className = '', style = {}, ...props }: SuperellipseProps) {
  return (
    <div 
      className={className}
      style={{
${styleLines.join('\n')}
        ...style
      }}
      {...props}
    >
${textJSX ? `      ${textJSX}` : '      {/* Your content here */}'}
    </div>
  );
}`;
}

/**
 * Generates a mini SVG thumbnail for preset cards.
 */
export function generatePresetThumbnail(
state: SuperellipseState,
pathData: string)
: string {
  const stops = [...state.gradientStops].sort((a, b) => a.position - b.position);
  let fill = state.solidColor;
  let defs = '';

  if (state.fillType === 'linear') {
    defs = `<defs><linearGradient id="tg" gradientTransform="rotate(${state.gradientAngle})">${stops.map((s) => `<stop offset="${s.position}%" stop-color="${s.color}"/>`).join('')}</linearGradient></defs>`;
    fill = 'url(#tg)';
  } else if (state.fillType === 'radial') {
    defs = `<defs><radialGradient id="tg" cx="50%" cy="50%" r="50%">${stops.map((s) => `<stop offset="${s.position}%" stop-color="${s.color}"/>`).join('')}</radialGradient></defs>`;
    fill = 'url(#tg)';
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${state.width}" height="${state.height}" viewBox="0 0 ${state.width} ${state.height}">${defs}<path d="${pathData}" fill="${fill}"/></svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}