import { useCallback } from 'react';
interface UseLayerActionsProps {
  activeLayerId: string;
  toggleLayerVisibility: (id: string) => void;
  toggleLayerLock: (id: string) => void;
  reorderLayer: (id: string, direction: 'up' | 'down') => void;
}
interface UseLayerActionsReturn {
  toggleActiveVisibility: () => void;
  toggleActiveLock: () => void;
  bringToFront: () => void;
  sendToBack: () => void;
}

/**
 * Hook for layer management actions
 */
export function useLayerActions({
  activeLayerId,
  toggleLayerVisibility,
  toggleLayerLock,
  reorderLayer
}: UseLayerActionsProps): UseLayerActionsReturn {
  const toggleActiveVisibility = useCallback(() => {
    toggleLayerVisibility(activeLayerId);
  }, [toggleLayerVisibility, activeLayerId]);
  const toggleActiveLock = useCallback(() => {
    toggleLayerLock(activeLayerId);
  }, [toggleLayerLock, activeLayerId]);
  const bringToFront = useCallback(() => {
    reorderLayer(activeLayerId, 'up');
  }, [reorderLayer, activeLayerId]);
  const sendToBack = useCallback(() => {
    reorderLayer(activeLayerId, 'down');
  }, [reorderLayer, activeLayerId]);
  return {
    toggleActiveVisibility,
    toggleActiveLock,
    bringToFront,
    sendToBack
  };
}