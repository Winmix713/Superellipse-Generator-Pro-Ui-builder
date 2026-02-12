import React from 'react';
import {
  MousePointer2,
  Hand,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  Copy,
  Download,
  Undo2,
  Redo2,
  Square,
  Type,
  Palette
} from 'lucide-react';

export interface DockProps {
  activeTool: 'select' | 'hand';
  onSetTool: (tool: 'select' | 'hand') => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitToView: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onCopySVG: () => void;
  onExportSVG: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onToggleQuickStyles?: () => void;
}

/**
 * Functional Toolbar (v8 Ultra)
 * Replaces the decorative v7 Dock with actual tools and actions.
 */
export function Dock({
  activeTool,
  onSetTool,
  onZoomIn,
  onZoomOut,
  onFitToView,
  onUndo,
  onRedo,
  onReset,
  onCopySVG,
  onExportSVG,
  canUndo,
  canRedo,
  onToggleQuickStyles
}: DockProps) {
  return (
    <div className="flex items-center gap-1.5 p-1.5 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl animate-fade-in">
      {/* Selection Tools */}
      <div className="flex items-center gap-1 bg-white/5 rounded-full p-1">
        <button
          onClick={onToggleQuickStyles}
          className="p-2 text-fuchsia-400 hover:text-white hover:bg-fuchsia-600 rounded-full transition-all duration-200"
          title="Quick Styles (P)"
        >
          <Palette className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-white/10 mx-0.5" />
        <button
          onClick={() => onSetTool('select')}
          className={`p-2 rounded-full transition-all duration-200 ${
            activeTool === 'select' 
              ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-900/40' 
              : 'text-neutral-400 hover:text-white hover:bg-white/10'
          }`}
          title="Select Tool (V)"
        >
          <MousePointer2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onSetTool('hand')}
          className={`p-2 rounded-full transition-all duration-200 ${
            activeTool === 'hand' 
              ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-900/40' 
              : 'text-neutral-400 hover:text-white hover:bg-white/10'
          }`}
          title="Hand Tool (H / Space)"
        >
          <Hand className="w-4 h-4" />
        </button>
      </div>

      <div className="w-px h-6 bg-white/10 mx-0.5" />

      {/* Creation Tools (Visual only for now, mapped to existing logic) */}
      <div className="flex items-center gap-1">
        <button
          className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Shape Presets (S)"
        >
          <Square className="w-4 h-4" />
        </button>
        <button
          className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Text Tool (T)"
        >
          <Type className="w-4 h-4" />
        </button>
      </div>

      <div className="w-px h-6 bg-white/10 mx-0.5" />

      {/* View Controls */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={onZoomIn}
          className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Zoom In (+)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={onFitToView}
          className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Fit to View (Ctrl+0)"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomOut}
          className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          title="Zoom Out (-)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
      </div>

      <div className="w-px h-6 bg-white/10 mx-0.5" />

      {/* History */}
      <div className="flex items-center gap-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`p-2 rounded-full transition-colors ${
            canUndo 
              ? 'text-neutral-400 hover:text-white hover:bg-white/10' 
              : 'text-neutral-700 cursor-not-allowed opacity-50'
          }`}
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="w-4 h-4" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={`p-2 rounded-full transition-colors ${
            canRedo 
              ? 'text-neutral-400 hover:text-white hover:bg-white/10' 
              : 'text-neutral-700 cursor-not-allowed opacity-50'
          }`}
          title="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 className="w-4 h-4" />
        </button>
      </div>

      <div className="w-px h-6 bg-white/10 mx-0.5" />

      {/* Quick Actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={onReset}
          className="p-2 text-neutral-400 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-colors"
          title="Reset to Defaults"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <button
          onClick={onCopySVG}
          className="p-2 text-neutral-400 hover:text-green-400 hover:bg-green-400/10 rounded-full transition-colors"
          title="Copy SVG"
        >
          <Copy className="w-4 h-4" />
        </button>
        <button
          onClick={onExportSVG}
          className="p-2 bg-fuchsia-600 text-white hover:bg-fuchsia-500 rounded-full transition-colors shadow-lg shadow-fuchsia-900/20"
          title="Quick Export SVG"
        >
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
