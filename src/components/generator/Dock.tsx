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
  Type,
  Square } from
'lucide-react';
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
}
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
  canRedo
}: DockProps) {
  return (
    <div className="flex items-center gap-1 p-0.5">
      {/* Tools */}
      <div className="flex items-center gap-0.5 bg-white/5 rounded-full p-0.5">
        <button
          onClick={() => onSetTool('select')}
          className={`p-1.5 rounded-full transition-all duration-200 ${activeTool === 'select' ? 'bg-fuchsia-600 text-white shadow-sm' : 'text-neutral-400 hover:text-white hover:bg-white/10'}`}
          title="Select Tool (V)">

          <MousePointer2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onSetTool('hand')}
          className={`p-1.5 rounded-full transition-all duration-200 ${activeTool === 'hand' ? 'bg-fuchsia-600 text-white shadow-sm' : 'text-neutral-400 hover:text-white hover:bg-white/10'}`}
          title="Hand Tool (H / Space)">

          <Hand className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="w-px h-5 bg-neutral-700 mx-0.5" />

      {/* Zoom Controls */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={onZoomIn}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors"
          title="Zoom In (+)">

          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onFitToView}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors"
          title="Fit to View (Ctrl+0)">

          <Maximize2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onZoomOut}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors"
          title="Zoom Out (-)">

          <ZoomOut className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="w-px h-5 bg-neutral-700 mx-0.5" />

      {/* History */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`p-1.5 rounded transition-colors ${canUndo ? 'text-neutral-400 hover:text-white hover:bg-neutral-800' : 'text-neutral-700 cursor-not-allowed'}`}
          title="Undo (Ctrl+Z)">

          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={`p-1.5 rounded transition-colors ${canRedo ? 'text-neutral-400 hover:text-white hover:bg-neutral-800' : 'text-neutral-700 cursor-not-allowed'}`}
          title="Redo (Ctrl+Shift+Z)">

          <Redo2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="w-px h-5 bg-neutral-700 mx-0.5" />

      {/* Actions */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={onReset}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors"
          title="Reset to Defaults">

          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onCopySVG}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors"
          title="Copy SVG">

          <Copy className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onExportSVG}
          className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded transition-colors"
          title="Quick Export SVG">

          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>);

}