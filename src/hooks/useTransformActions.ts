import { useCallback } from 'react';
interface TransformState {
  rotation: number;
  x: number;
  y: number;
}
interface UseTransformActionsProps {
  state: TransformState;
  updateState: (updates: Partial<TransformState>) => void;
  flipHorizontal: () => void;
  flipVertical: () => void;
}
interface UseTransformActionsReturn {
  rotate: (degrees: number) => void;
  rotate90CW: () => void;
  rotate90CCW: () => void;
  rotate180: () => void;
  resetRotation: () => void;
  flipH: () => void;
  flipV: () => void;
  resetPosition: () => void;
  nudge: (direction: 'up' | 'down' | 'left' | 'right', amount?: number) => void;
}

/**
 * Hook for transform-related actions (rotation, flipping, nudging)
 */
export function useTransformActions({
  state,
  updateState,
  flipHorizontal,
  flipVertical
}: UseTransformActionsProps): UseTransformActionsReturn {
  // Generic rotation function
  const rotate = useCallback((degrees: number) => {
    updateState({
      rotation: (state.rotation + degrees) % 360
    });
  }, [updateState, state.rotation]);
  const rotate90CW = useCallback(() => rotate(90), [rotate]);
  const rotate90CCW = useCallback(() => rotate(270), [rotate]);
  const rotate180 = useCallback(() => rotate(180), [rotate]);
  const resetRotation = useCallback(() => {
    updateState({
      rotation: 0
    });
  }, [updateState]);
  const resetPosition = useCallback(() => {
    updateState({
      x: 0,
      y: 0
    });
  }, [updateState]);
  const nudge = useCallback((direction: 'up' | 'down' | 'left' | 'right', amount: number = 1) => {
    const deltas = {
      up: {
        y: -amount
      },
      down: {
        y: amount
      },
      left: {
        x: -amount
      },
      right: {
        x: amount
      }
    };
    const delta = deltas[direction];
    updateState({
      x: delta.x !== undefined ? state.x + delta.x : state.x,
      y: delta.y !== undefined ? state.y + delta.y : state.y
    });
  }, [updateState, state.x, state.y]);
  return {
    rotate,
    rotate90CW,
    rotate90CCW,
    rotate180,
    resetRotation,
    flipH: flipHorizontal,
    flipV: flipVertical,
    resetPosition,
    nudge
  };
}