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
    <div className="w-[300px] bg-black/60 backdrop-blur-3xl border-l border-white/10 flex flex-col h-full animate-fade-in shadow-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-white/5 shrink-0 bg-white/5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse" />
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
            Inspector: Code
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 hover:bg-fuchsia-600 hover:text-white text-[10px] text-neutral-400 transition-all">

          {copied ?
          <Check className="w-3 h-3 text-white" /> :

          <Copy className="w-3 h-3" />
          }
          <span className="font-semibold">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex p-2 gap-1 border-b border-white/5 shrink-0 bg-black/20">
        {tabs.map((t) =>
        <button
          key={t.key}
          onClick={() => setTab(t.key)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-bold rounded-lg transition-all duration-200 ${tab === t.key ? 'text-white bg-white/10 shadow-inner' : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/5'}`}>

            {t.icon} {t.label}
          </button>
        )}
      </div>

      {/* Code Area */}
      <div className="flex-1 overflow-auto custom-scroll p-5 font-mono text-[11px] leading-relaxed relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-fuchsia-500/20" />
        <pre className="text-neutral-300 whitespace-pre-wrap break-all selection:bg-fuchsia-500/30">
          {codeContent}
        </pre>
      </div>

      <div className="px-4 py-2 border-t border-white/5 bg-black/40 text-[9px] text-neutral-600 font-mono flex justify-between">
        <span>MODE: READ_WRITE</span>
        <span>{tab.toUpperCase()} ENGINE v8</span>
      </div>
    </div>);

}
