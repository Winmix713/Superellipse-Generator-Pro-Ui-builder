import { useCallback, useRef, useState, useEffect } from 'react';
import { SuperellipseState } from '../types';

/**
 * Hook for managing undo/redo history.
 * Debounces state snapshots to avoid excessive history entries during slider drags.
 * Maintains a maximum of 50 history entries.
 *
 * @param state - Current shape state to track
 * @param setState - State setter for applying undo/redo
 * @param initialState - Initial state for the first history entry
 */
export function useHistoryState(state: SuperellipseState, setState: React.Dispatch<React.SetStateAction<SuperellipseState>>, initialState: SuperellipseState) {
  const [history, setHistory] = useState<SuperellipseState[]>([initialState]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const isUndoRedoAction = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Track state changes with debounce to avoid flooding history during slider drags
  useEffect(() => {
    if (isUndoRedoAction.current) {
      isUndoRedoAction.current = false;
      return;
    }
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setHistory((prev) => {
        const newHistory = prev.slice(0, historyIndex + 1);
        newHistory.push(state);
        if (newHistory.length > 50) newHistory.shift();
        return newHistory;
      });
      setHistoryIndex((prev) => Math.min(prev + 1, 49));
    }, 500);
  }, [state]);

  /** Undo: revert to previous state in history */
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      isUndoRedoAction.current = true;
      setHistoryIndex(historyIndex - 1);
      setState(history[historyIndex - 1]);
    }
  }, [history, historyIndex, setState]);

  /** Redo: advance to next state in history */
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      isUndoRedoAction.current = true;
      setHistoryIndex(historyIndex + 1);
      setState(history[historyIndex + 1]);
    }
  }, [history, historyIndex, setState]);
  return {
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1
  };
}