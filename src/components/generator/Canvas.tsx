import React, { useEffect, useState, useRef, memo } from 'react';
import { SuperellipseState, Layer, CanvasBgMode } from '../../types';
import { ZoomIn, ZoomOut, Maximize2, Sun, Moon } from 'lucide-react';
import { ShapeRenderer } from './canvas/ShapeRenderer';
import { GlowRenderer } from './canvas/GlowRenderer';
import { CanvasHUD } from './canvas/CanvasHUD';
export interface ViewState {
  x: number;
  y: number;
  scale: number;
}
interface CanvasProps {
  state: SuperellipseState;
  layers: Layer[];
  updateState: (updates: Partial<SuperellipseState>) => void;
  view: ViewState;
  onViewChange: (view: ViewState) => void;
  activeTool: 'select' | 'hand';
}
const BG_CONFIGS: Record<
  CanvasBgMode,
  {
    bg: string;
    gridOpacity: number;
  }> =
{
  dark: {
    bg: 'radial-gradient(ellipse at 30% 20%, rgba(30,30,40,0.8) 0%, rgba(10,10,15,0.95) 50%, #080810 100%)',
    gridOpacity: 0
  },
  light: {
    bg: 'radial-gradient(ellipse at center, rgba(200,200,255,0.2) 0%, #e8e8f0 70%, #f0f0f5 100%)',
    gridOpacity: 0.15
  },
  checkerboard: {
    bg: '#1a1a2e',
    gridOpacity: 0
  },
  custom: {
    bg: '#141420',
    gridOpacity: 0.1
  }
};
/**
 * Main canvas component for the Superellipse Generator.
 * Handles pan, zoom, drag interactions and delegates rendering to sub-components.
 */
export const Canvas = memo(function Canvas({
  state,
  layers,
  updateState,
  view,
  onViewChange,
  activeTool
}: CanvasProps) {
  const [bgMode, setBgMode] = useState<CanvasBgMode>('dark');
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingView = useRef(false);
  const isDraggingShape = useRef(false);
  const lastMousePos = useRef({
    x: 0,
    y: 0
  });
  const spaceHeld = useRef(false);
  // Layer visibility lookups
  const glowLayerVisible = layers.find((l) => l.id === 'glow')?.visible ?? true;
  const shapeLayerVisible =
  layers.find((l) => l.id === 'shape')?.visible ?? true;
  const textLayerVisible = layers.find((l) => l.id === 'text')?.visible ?? true;
  // --- Interaction handlers ---
  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const newScale = Math.min(Math.max(0.1, view.scale - e.deltaY * 0.001), 5);
      onViewChange({
        ...view,
        scale: newScale
      });
    } else {
      onViewChange({
        ...view,
        x: view.x - e.deltaX,
        y: view.y - e.deltaY
      });
    }
  };
  const handlePointerDown = (e: React.PointerEvent) => {
    lastMousePos.current = {
      x: e.clientX,
      y: e.clientY
    };
    // Drag view if middle mouse, or space held, or Hand tool active
    if (
    e.button === 1 ||
    e.buttons === 4 ||
    spaceHeld.current ||
    activeTool === 'hand')
    {
      isDraggingView.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      document.body.style.cursor = 'grabbing';
    }
  };
  const handleShapePointerDown = (e: React.PointerEvent) => {
    // Only allow shape dragging if NOT in hand mode/space held
    if (activeTool === 'hand' || spaceHeld.current) return;
    e.stopPropagation();
    if (e.button === 0 && !isDraggingView.current) {
      isDraggingShape.current = true;
      lastMousePos.current = {
        x: e.clientX,
        y: e.clientY
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    lastMousePos.current = {
      x: e.clientX,
      y: e.clientY
    };
    if (isDraggingView.current) {
      onViewChange({
        ...view,
        x: view.x + dx,
        y: view.y + dy
      });
    } else if (isDraggingShape.current) {
      updateState({
        x: state.x + dx / view.scale,
        y: state.y + dy / view.scale
      });
    }
  };
  const handlePointerUp = () => {
    isDraggingView.current = false;
    isDraggingShape.current = false;
    document.body.style.cursor =
    activeTool === 'hand' || spaceHeld.current ? 'grab' : 'default';
  };
  const resetView = () =>
  onViewChange({
    x: 0,
    y: 0,
    scale: 1
  });
  // Space key for pan mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
      e.code === 'Space' &&
      !e.repeat &&
      !(e.target instanceof HTMLInputElement))
      {
        spaceHeld.current = true;
        document.body.style.cursor = 'grab';
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        spaceHeld.current = false;
        if (activeTool !== 'hand') {
          document.body.style.cursor = 'default';
        }
        isDraggingView.current = false;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [activeTool]);
  // Update cursor when tool changes
  useEffect(() => {
    if (activeTool === 'hand') {
      document.body.style.cursor = 'grab';
    } else {
      document.body.style.cursor = 'default';
    }
  }, [activeTool]);
  const bgConfig = BG_CONFIGS[bgMode];
  return (
    <div
      ref={containerRef}
      className={`flex-1 relative flex items-center justify-center overflow-hidden ${activeTool === 'hand' ? 'cursor-grab' : 'cursor-default'} ${bgMode === 'light' ? 'bg-[#f0f0f5]' : 'bg-[#141420]'}`}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}>

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: bgConfig.bg
        }} />


      {/* Checkerboard */}
      {bgMode === 'checkerboard' &&
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(45deg, #333 25%, transparent 25%), linear-gradient(-45deg, #333 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #333 75%), linear-gradient(-45deg, transparent 75%, #333 75%)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
        }} />

      }

      {/* Grid */}
      {bgConfig.gridOpacity > 0 &&
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: bgConfig.gridOpacity,
          backgroundImage: `linear-gradient(to right, ${bgMode === 'light' ? '#000' : '#fff'} 1px, transparent 1px), linear-gradient(to bottom, ${bgMode === 'light' ? '#000' : '#fff'} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          transformOrigin: 'center center'
        }} />

      }

      {/* Top-Left: Badge + BG Mode */}
      <div className="absolute top-4 left-4 flex items-center gap-2 z-50">
        <div className="text-[10px] font-mono text-neutral-600 border border-neutral-800 bg-neutral-900/50 px-2 py-0.5 rounded select-none">
          ULTRA PRO UX v7
        </div>
        <div className="flex items-center gap-0.5 bg-neutral-900/80 backdrop-blur border border-neutral-800 rounded-lg p-0.5">
          <button
            onClick={() => setBgMode('dark')}
            className={`p-1 rounded transition-colors ${bgMode === 'dark' ? 'bg-neutral-700 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
            title="Dark background">

            <Moon className="w-3 h-3" />
          </button>
          <button
            onClick={() => setBgMode('light')}
            className={`p-1 rounded transition-colors ${bgMode === 'light' ? 'bg-neutral-700 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
            title="Light background">

            <Sun className="w-3 h-3" />
          </button>
          <button
            onClick={() => setBgMode('checkerboard')}
            className={`p-1 rounded transition-colors ${bgMode === 'checkerboard' ? 'bg-neutral-700 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
            title="Checkerboard">

            <div className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Zoom Controls (Internal - kept for fallback or top-right quick access) */}
      <div className="absolute top-4 right-4 flex items-center gap-1 bg-neutral-900/80 backdrop-blur border border-neutral-800 rounded-lg p-1 z-50">
        <button
          onClick={() =>
          onViewChange({
            ...view,
            scale: Math.min(5, view.scale * 1.25)
          })
          }
          className="p-1 text-neutral-400 hover:text-white rounded hover:bg-neutral-800 transition-colors"
          aria-label="Zoom in">

          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <span className="text-[10px] font-mono text-neutral-400 px-1 min-w-[36px] text-center">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          onClick={() =>
          onViewChange({
            ...view,
            scale: Math.max(0.1, view.scale * 0.8)
          })
          }
          className="p-1 text-neutral-400 hover:text-white rounded hover:bg-neutral-800 transition-colors"
          aria-label="Zoom out">

          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-neutral-700 mx-0.5" />
        <button
          onClick={resetView}
          className="p-1 text-neutral-400 hover:text-white rounded hover:bg-neutral-800 transition-colors"
          aria-label="Fit to view">

          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Viewport */}
      <div
        className="relative group z-10 flex items-center justify-center"
        style={{
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          transformOrigin: 'center center',
          transition:
          isDraggingView.current || isDraggingShape.current ?
          'none' :
          'transform 0.1s ease-out'
        }}>

        <div
          className="relative"
          style={{
            transform: `translate(${state.x}px, ${state.y}px)`,
            cursor: isDraggingShape.current ?
            'grabbing' :
            activeTool === 'hand' ?
            'grab' :
            'grab'
          }}
          onPointerDown={handleShapePointerDown}>

          {/* Glow layers */}
          {glowLayerVisible && <GlowRenderer state={state} />}
          {/* Main shape */}
          {shapeLayerVisible &&
          <ShapeRenderer state={state} textLayerVisible={textLayerVisible} />
          }
        </div>
      </div>

      {/* HUD */}
      <CanvasHUD state={state} />
    </div>);

});