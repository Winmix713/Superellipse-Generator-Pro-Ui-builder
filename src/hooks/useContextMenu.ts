import { useState, useCallback } from 'react';
import { ContextMenuPosition } from '../types/shortcuts';
interface UseContextMenuReturn {
  position: ContextMenuPosition | null;
  isOpen: boolean;
  handleOpen: (e: React.MouseEvent) => void;
  handleClose: () => void;
}

/**
 * Hook for managing context menu state and position
 */
export function useContextMenu(): UseContextMenuReturn {
  const [position, setPosition] = useState<ContextMenuPosition | null>(null);
  const handleOpen = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setPosition({
      x: e.clientX,
      y: e.clientY
    });
  }, []);
  const handleClose = useCallback(() => {
    setPosition(null);
  }, []);
  return {
    position,
    isOpen: position !== null,
    handleOpen,
    handleClose
  };
}