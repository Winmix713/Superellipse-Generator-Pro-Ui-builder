import { useState, useCallback } from 'react';
import { PanelState } from '../types/shortcuts';
interface UseUIStateReturn {
  panels: PanelState;
  showShortcuts: boolean;
  showWelcome: boolean;
  setLeftPanelOpen: (open: boolean) => void;
  setRightPanelOpen: (open: boolean) => void;
  setCodePreviewOpen: (open: boolean) => void;
  toggleLeftPanel: () => void;
  toggleRightPanel: () => void;
  toggleCodePreview: () => void;
  toggleAllUI: () => void;
  toggleShortcuts: () => void;
  setShowShortcuts: (show: boolean) => void;
  dismissWelcome: () => void;
}

/**
 * Hook for managing UI panel states and modals
 */
export function useUIState(initialWelcome: boolean = false): UseUIStateReturn {
  const [panels, setPanels] = useState<PanelState>({
    left: true,
    right: true,
    codePreview: false
  });
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showWelcome, setShowWelcome] = useState(initialWelcome);
  const setLeftPanelOpen = useCallback((open: boolean) => {
    setPanels((prev) => ({
      ...prev,
      left: open
    }));
  }, []);
  const setRightPanelOpen = useCallback((open: boolean) => {
    setPanels((prev) => ({
      ...prev,
      right: open
    }));
  }, []);
  const setCodePreviewOpen = useCallback((open: boolean) => {
    setPanels((prev) => ({
      ...prev,
      codePreview: open
    }));
  }, []);
  const toggleLeftPanel = useCallback(() => {
    setPanels((prev) => ({
      ...prev,
      left: !prev.left
    }));
  }, []);
  const toggleRightPanel = useCallback(() => {
    setPanels((prev) => ({
      ...prev,
      right: !prev.right
    }));
  }, []);
  const toggleCodePreview = useCallback(() => {
    setPanels((prev) => ({
      ...prev,
      codePreview: !prev.codePreview
    }));
  }, []);
  const toggleAllUI = useCallback(() => {
    setPanels((prev) => {
      const allOpen = prev.left && prev.right;
      return {
        left: !allOpen,
        right: !allOpen,
        codePreview: false
      };
    });
  }, []);
  const toggleShortcuts = useCallback(() => {
    setShowShortcuts((prev) => !prev);
  }, []);
  const dismissWelcome = useCallback(() => {
    setShowWelcome(false);
  }, []);
  return {
    panels,
    showShortcuts,
    showWelcome,
    setLeftPanelOpen,
    setRightPanelOpen,
    setCodePreviewOpen,
    toggleLeftPanel,
    toggleRightPanel,
    toggleCodePreview,
    toggleAllUI,
    toggleShortcuts,
    setShowShortcuts,
    dismissWelcome
  };
}