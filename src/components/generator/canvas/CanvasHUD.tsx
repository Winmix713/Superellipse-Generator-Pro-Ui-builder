import React, { memo } from 'react';
import { SuperellipseState } from '../../../types';
interface CanvasHUDProps {
  state: SuperellipseState;
}
/**
 * Heads-Up Display showing shape dimensions, position, rotation, and animation status.
 * Positioned at the bottom center of the canvas.
 * Memoized since it only depends on a few state properties.
 */
export const CanvasHUD = memo(function CanvasHUD({
  state
}: CanvasHUDProps) {
  return <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-neutral-900/90 backdrop-blur border border-neutral-800 rounded-xl px-4 py-2 flex items-center gap-6 shadow-2xl min-w-max z-50 pointer-events-none">
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">
          Size
        </span>
        <span className="text-xs font-mono text-neutral-200">
          {state.width} × {state.height}
        </span>
      </div>
      <div className="w-px h-6 bg-neutral-800" />
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">
          Pos
        </span>
        <span className="text-xs font-mono text-neutral-200">
          {Math.round(state.x)}, {Math.round(state.y)}
        </span>
      </div>
      <div className="w-px h-6 bg-neutral-800" />
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">
          Rot
        </span>
        <span className="text-xs font-mono text-neutral-200">
          {state.rotation}°
        </span>
      </div>
      {(state.flipH || state.flipV) && <>
          <div className="w-px h-6 bg-neutral-800" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-blue-400 font-medium">
              {state.flipH && 'H'}
              {state.flipH && state.flipV && '+'}
              {state.flipV && 'V'} Flip
            </span>
          </div>
        </>}
      {state.animationEnabled && <>
          <div className="w-px h-6 bg-neutral-800" />
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400 font-medium capitalize">
              {state.animationType}
            </span>
          </div>
        </>}
    </div>;
});