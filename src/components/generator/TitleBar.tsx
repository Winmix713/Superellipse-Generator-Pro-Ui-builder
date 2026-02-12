import React, { useEffect, useState, useRef } from 'react';
import {
  Layers,
  Download,
  PanelRightClose,
  PanelLeftClose,
  Image as ImageIcon,
  ChevronDown,
  FileCode,
  Code,
  Clipboard,
  Braces,
  Share2,
  FileJson } from
'lucide-react';
interface TitleBarProps {
  onExportSVG: () => void;
  onExportPNG: (scale?: number) => void;
  onExportCSS: () => void;
  onExportJSON: () => void;
  onShareURL: () => void;
  onCopySVG: () => void;
  canUndo: boolean;
  canRedo: boolean;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  codePreviewOpen: boolean;
  onToggleLeftPanel: () => void;
  onToggleRightPanel: () => void;
  onToggleCodePreview: () => void;
  toolbar?: React.ReactNode;
}
export function TitleBar({
  onExportSVG,
  onExportPNG,
  onExportCSS,
  onExportJSON,
  onShareURL,
  onCopySVG,
  canUndo,
  canRedo,
  leftPanelOpen,
  rightPanelOpen,
  codePreviewOpen,
  onToggleLeftPanel,
  onToggleRightPanel,
  onToggleCodePreview,
  toolbar
}: TitleBarProps) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
      exportMenuRef.current &&
      !exportMenuRef.current.contains(e.target as Node))

      setShowExportMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return (
    <div className="h-12 bg-black/40 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 shrink-0 select-none rounded-t-2xl">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 group">
          <button
            aria-label="Close"
            className="w-3 h-3 rounded-full bg-[#ff5f57] border border-[#e33e32]/20 flex items-center justify-center text-[8px] text-black/40 group-hover:text-black/60 font-bold cursor-pointer transition-colors">

            ×
          </button>
          <button
            aria-label="Minimize"
            className="w-3 h-3 rounded-full bg-[#febc2e] border border-[#e09e3e]/20 flex items-center justify-center text-[8px] text-black/40 group-hover:text-black/60 font-bold cursor-pointer transition-colors">

            -
          </button>
          <button
            aria-label="Maximize"
            className="w-3 h-3 rounded-full bg-[#28c840] border border-[#1c9c2b]/20 flex items-center justify-center text-[8px] text-black/40 group-hover:text-black/60 font-bold cursor-pointer transition-colors">

            +
          </button>
        </div>
        <div className="h-5 w-px bg-neutral-800"></div>
        <button
          onClick={onToggleLeftPanel}
          className={`p-1.5 rounded transition-colors ${leftPanelOpen ? 'text-neutral-400 hover:text-white hover:bg-neutral-800' : 'text-fuchsia-400 bg-fuchsia-400/10'}`}
          aria-label="Toggle layers panel">

          <PanelLeftClose className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center shadow-lg shadow-fuchsia-900/20">
            <Layers className="text-white w-3.5 h-3.5" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-neutral-200">
            SuperellipseGen
          </span>
          <span className="text-[10px] font-medium bg-fuchsia-500/10 text-fuchsia-400 px-1.5 py-0.5 rounded border border-fuchsia-500/20">
            v8 ULTRA
          </span>
        </div>
      </div>

      {/* Center - Toolbar */}
      <div className="flex items-center">{toolbar}</div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <button
          onClick={onShareURL}
          className="p-1.5 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          title="Share URL">

          <Share2 className="w-4 h-4" />
        </button>

        <button
          onClick={onToggleCodePreview}
          className={`p-1.5 rounded transition-colors ${codePreviewOpen ? 'text-fuchsia-400 bg-fuchsia-400/10' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          title="Toggle Code Preview"
          aria-label="Toggle code preview">

          <Braces className="w-4 h-4" />
        </button>

        <div className="relative" ref={exportMenuRef}>
          <button
            onClick={() => setShowExportMenu(!showExportMenu)}
            className="flex items-center gap-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors shadow-lg shadow-fuchsia-900/20 border border-fuchsia-500/50">

            <Download className="w-3.5 h-3.5" /> Export
            <ChevronDown
              className={`w-3 h-3 transition-transform ${showExportMenu ? 'rotate-180' : ''}`} />

          </button>
          {showExportMenu &&
          <div className="absolute right-0 top-full mt-1 w-52 bg-neutral-900 border border-neutral-700 rounded-lg shadow-2xl py-1 z-50 animate-fade-in">
              <button
              onClick={() => {
                onExportSVG();
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <FileCode className="w-3.5 h-3.5 text-fuchsia-400" /> Download
                SVG
              </button>
              <button
              onClick={() => {
                onExportPNG(1);
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <ImageIcon className="w-3.5 h-3.5 text-blue-400" /> Download PNG
                (1x)
              </button>
              <button
              onClick={() => {
                onExportPNG(2);
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <ImageIcon className="w-3.5 h-3.5 text-blue-400" /> Download PNG
                (2x)
              </button>
              <button
              onClick={() => {
                onExportPNG(4);
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <ImageIcon className="w-3.5 h-3.5 text-blue-400" /> Download PNG
                (4x)
              </button>
              <div className="h-px bg-neutral-800 my-1"></div>
              <button
              onClick={() => {
                onExportJSON();
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <FileJson className="w-3.5 h-3.5 text-yellow-400" /> Export JSON
              </button>
              <div className="h-px bg-neutral-800 my-1"></div>
              <button
              onClick={() => {
                onCopySVG();
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <Clipboard className="w-3.5 h-3.5 text-green-400" /> Copy SVG
              </button>
              <button
              onClick={() => {
                onExportCSS();
                setShowExportMenu(false);
              }}
              className="w-full flex items-center gap-3 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors">

                <Code className="w-3.5 h-3.5 text-orange-400" /> Copy CSS
              </button>
            </div>
          }
        </div>

        <div className="h-5 w-px bg-neutral-800 ml-1"></div>
        <button
          onClick={onToggleRightPanel}
          className={`p-1.5 rounded transition-colors ${rightPanelOpen ? 'text-neutral-400 hover:text-white hover:bg-neutral-800' : 'text-fuchsia-400 bg-fuchsia-400/10'}`}
          aria-label="Toggle controls panel">

          <PanelRightClose className="w-[18px] h-[18px]" />
        </button>
      </div>
    </div>);

}
