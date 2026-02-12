import React, { useMemo, useState, Component } from 'react';
import { Copy, Check, Code, FileCode, Braces, FileJson } from 'lucide-react';
import { SuperellipseState } from '../../types';
import { getPerCornerSuperellipsePath } from '../../utils/superellipse';
import {
  buildFilterCSS,
  buildTransformCSS,
  buildMultiShadowCSS,
  buildGradientCSS } from
'../../hooks/useExportActions';
import { generateReactComponent } from '../../utils/share';
type CodeTab = 'css' | 'svg' | 'react' | 'json';
interface CodePreviewProps {
  state: SuperellipseState;
  onCopySVG: () => void;
  onCopyCSS: () => void;
}
export function CodePreview({ state, onCopySVG, onCopyCSS }: CodePreviewProps) {
  const [tab, setTab] = useState<CodeTab>('css');
  const [copied, setCopied] = useState(false);
  const pathData = useMemo(
    () =>
    getPerCornerSuperellipsePath(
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
    ),
    [
    state.width,
    state.height,
    state.exponent,
    state.cornerExponents,
    state.useIndividualCorners]

  );
  const cssCode = useMemo(() => {
    const bg = buildGradientCSS(state);
    const filterCSS = buildFilterCSS(state);
    const transformCSS = buildTransformCSS(state);
    const shadowCSS = buildMultiShadowCSS(state);
    const lines = [
    `.superellipse {`,
    `  width: ${state.width}px;`,
    `  height: ${state.height}px;`,
    `  background: ${bg};`,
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
      `  /* Stroke: ${state.strokeWidth}px ${state.strokeColor} — use SVG */`
    );
    lines.push(`}`);
    return lines.join('\n');
  }, [state, pathData]);
  const svgCode = useMemo(() => {
    const stops = [...state.gradientStops].sort(
      (a, b) => a.position - b.position
    );
    let defs = '';
    let fill = `fill="${state.solidColor}"`;
    if (state.fillType === 'linear') {
      const stopsXml = stops.
      map(
        (s) => `    <stop offset="${s.position}%" stop-color="${s.color}"/>`
      ).
      join('\n');
      defs = `  <defs>\n    <linearGradient id="grad" gradientTransform="rotate(${state.gradientAngle})">\n${stopsXml}\n    </linearGradient>\n  </defs>`;
      fill = `fill="url(#grad)"`;
    } else if (state.fillType === 'radial') {
      const stopsXml = stops.
      map(
        (s) => `    <stop offset="${s.position}%" stop-color="${s.color}"/>`
      ).
      join('\n');
      defs = `  <defs>\n    <radialGradient id="grad" cx="50%" cy="50%" r="50%">\n${stopsXml}\n    </radialGradient>\n  </defs>`;
      fill = `fill="url(#grad)"`;
    }
    const stroke =
    state.strokeWidth > 0 ?
    ` stroke="${state.strokeColor}" stroke-width="${state.strokeWidth}"` :
    '';
    const lines = [
    `<svg xmlns="http://www.w3.org/2000/svg"`,
    `  width="${state.width}" height="${state.height}"`,
    `  viewBox="0 0 ${state.width} ${state.height}">`];

    if (defs) lines.push(defs);
    lines.push(`  <path d="${pathData}" ${fill}${stroke}/>`);
    if (state.textContent) {
      lines.push(`  <text x="50%" y="50%" dominant-baseline="middle"`);
      lines.push(`    text-anchor="middle" fill="${state.textColor}"`);
      lines.push(
        `    font-size="${state.textFontSize}" font-weight="${state.textFontWeight}">`
      );
      lines.push(`    ${state.textContent}`);
      lines.push(`  </text>`);
    }
    lines.push(`</svg>`);
    return lines.join('\n');
  }, [state, pathData]);
  const reactCode = useMemo(
    () => generateReactComponent(state, pathData),
    [state, pathData]
  );
  const jsonCode = useMemo(() => JSON.stringify(state, null, 2), [state]);
  const codeContent = useMemo(() => {
    switch (tab) {
      case 'css':
        return cssCode;
      case 'svg':
        return svgCode;
      case 'react':
        return reactCode;
      case 'json':
        return jsonCode;
      default:
        return cssCode;
    }
  }, [tab, cssCode, svgCode, reactCode, jsonCode]);
  const handleCopy = () => {
    if (tab === 'css') {
      onCopyCSS();
    } else if (tab === 'svg') {
      onCopySVG();
    } else {
      try {
        navigator.clipboard.writeText(codeContent);
      } catch (e) {}
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const tabs: {
    key: CodeTab;
    label: string;
    icon: React.ReactNode;
  }[] = [
  {
    key: 'css',
    label: 'CSS',
    icon: <Code className="w-3 h-3" />
  },
  {
    key: 'svg',
    label: 'SVG',
    icon: <FileCode className="w-3 h-3" />
  },
  {
    key: 'react',
    label: 'JSX',
    icon: <Braces className="w-3 h-3" />
  },
  {
    key: 'json',
    label: 'JSON',
    icon: <FileJson className="w-3 h-3" />
  }];

  return (
    <div className="w-[280px] bg-neutral-900 border-l border-neutral-800 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 shrink-0">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
          Code Preview
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[10px] text-neutral-400 hover:text-fuchsia-400 transition-colors">

          {copied ?
          <Check className="w-3 h-3 text-green-400" /> :

          <Copy className="w-3 h-3" />
          }
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-2 gap-1 border-b border-neutral-800 shrink-0">
        {tabs.map((t) =>
        <button
          key={t.key}
          onClick={() => setTab(t.key)}
          className={`flex-1 flex items-center justify-center gap-1 py-1.5 text-[10px] font-medium rounded transition-colors ${tab === t.key ? 'text-neutral-900 bg-neutral-200 shadow-sm' : 'text-neutral-500 hover:text-neutral-300'}`}>

            {t.icon} {t.label}
          </button>
        )}
      </div>

      {/* Code */}
      <div className="flex-1 overflow-auto custom-scroll p-4">
        <pre className="text-[10px] font-mono text-neutral-300 leading-relaxed whitespace-pre-wrap break-all">
          {codeContent}
        </pre>
      </div>
    </div>);

}