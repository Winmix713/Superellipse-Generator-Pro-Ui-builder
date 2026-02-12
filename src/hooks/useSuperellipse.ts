import { useState, useCallback, useRef, useEffect } from 'react';
import { Preset, ToastMessage, ShadowLayer } from '../types';
import { useShapeState, INITIAL_STATE, loadSavedState } from './useShapeState';
import { useLayerState } from './useLayerState';
import { useHistoryState } from './useHistoryState';
import { useExportActions } from './useExportActions';
import {
  generateShareURL,
  parseShareURL,
  exportJSON as exportJSONFile,
  importJSON as importJSONFile,
  generatePresetThumbnail } from
'../utils/share';
import { getPerCornerSuperellipsePath } from '../utils/superellipse';

const PRESETS_KEY = 'superellipse-presets';
const WELCOME_KEY = 'superellipse-welcomed';
const STORAGE_KEY = 'superellipse-state';

/**
 * Main orchestrator hook for the Superellipse Generator.
 */
export function useSuperellipse() {
  // --- Sub-hooks ---
  const {
    state,
    setState,
    updateState,
    resetState,
    updateGlowLayer,
    addGlowLayer,
    removeGlowLayer,
    toggleGlow,
    updateShadowLayer,
    addShadowLayer,
    removeShadowLayer,
    reorderShadowLayer,
    flipHorizontal,
    flipVertical,
    addGradientStop,
    removeGradientStop,
    updateGradientStop
  } = useShapeState(loadSavedState());

  const {
    layers,
    selectLayer,
    toggleLayerVisibility,
    toggleLayerLock,
    updateLayerOpacity,
    reorderLayer,
    getActiveLayerId
  } = useLayerState();

  // --- Toast notifications ---
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const addToast = useCallback(
    (text: string, type: ToastMessage['type'] = 'success') => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, text, type }]);
    },
    []
  );
  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // --- History (undo/redo) ---
  const { undo, redo, canUndo, canRedo } = useHistoryState(
    state,
    setState,
    INITIAL_STATE
  );

  // --- Export actions ---
  const {
    exportSVG,
    copySVG,
    exportPNG,
    exportCSS,
    copyProperties,
    pasteProperties: pastePropertiesRaw,
    saveLocalCopy,
    pathData
  } = useExportActions(state, addToast);

  const pasteProperties = useCallback(async () => {
    const parsed = await pastePropertiesRaw();
    if (parsed) {
      updateState(parsed);
      addToast('Properties pasted', 'success');
    }
  }, [pastePropertiesRaw, updateState, addToast]);

  // --- Tab state ---
  const [activeTab, setActiveTab] = useState<'DESIGN' | 'GLOW' | 'FX' | 'TEXT'>(
    'GLOW'
  );

  // --- Presets ---
  const [presets, setPresets] = useState<Preset[]>([]);

  // --- Welcome modal ---
  const [showWelcome, setShowWelcome] = useState(false);

  // --- Auto-save (debounced) ---
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }, 1000);
  }, [state]);

  // --- Load presets + check welcome + parse share URL on mount ---
  useEffect(() => {
    // Load presets
    const savedPresets = localStorage.getItem(PRESETS_KEY);
    if (savedPresets) {
      try {
        setPresets(JSON.parse(savedPresets));
      } catch (e) {}
    }

    // Check welcome
    const welcomed = localStorage.getItem(WELCOME_KEY);
    if (!welcomed) {
      setShowWelcome(true);
      localStorage.setItem(WELCOME_KEY, 'true');
    }

    // Parse share URL
    const shared = parseShareURL();
    if (shared) {
      updateState(shared);
      // Clean URL without reload
      window.history.replaceState({}, '', window.location.pathname);
      addToast('Design loaded from shared link', 'info');
    }
  }, []);

  // --- Share URL ---
  const shareURL = useCallback(() => {
    try {
      const url = generateShareURL(state);
      navigator.clipboard.writeText(url);
      addToast('Share link copied to clipboard!', 'success');
    } catch (error) {
      addToast('Failed to generate share link', 'error');
    }
  }, [state, addToast]);

  // --- JSON Export/Import ---
  const exportJSON = useCallback(() => {
    try {
      exportJSONFile(state);
      addToast('JSON exported', 'success');
    } catch (error) {
      addToast('JSON export failed', 'error');
    }
  }, [state, addToast]);

  const importJSON = useCallback(async () => {
    try {
      const parsed = await importJSONFile();
      if (parsed) {
        updateState(parsed);
        addToast('Design imported from JSON', 'success');
      } else {
        addToast('Invalid JSON file', 'error');
      }
    } catch (error) {
      addToast('JSON import failed', 'error');
    }
  }, [updateState, addToast]);

  // --- Preset CRUD (with thumbnails) ---
  const savePreset = useCallback(
    (name: string) => {
      let thumbnail: string | undefined;
      try {
        const pd = getPerCornerSuperellipsePath(
          state.width,
          state.height,
          state.useIndividualCorners ?
          state.cornerExponents :
          {
            tl: state.exponent,
            tr: state.exponent,
            br: state.exponent,
            bl: state.exponent
          }
        );
        thumbnail = generatePresetThumbnail(state, pd);
      } catch (e) {}

      const newPreset: Preset = {
        id: Date.now().toString(),
        name,
        state: { ...state },
        thumbnail
      };
      const newPresets = [...presets, newPreset];
      setPresets(newPresets);
      localStorage.setItem(PRESETS_KEY, JSON.stringify(newPresets));
      addToast(`Preset "${name}" saved`, 'success');
    },
    [presets, state, addToast]
  );

  const deletePreset = useCallback(
    (id: string) => {
      const newPresets = presets.filter((p) => p.id !== id);
      setPresets(newPresets);
      localStorage.setItem(PRESETS_KEY, JSON.stringify(newPresets));
    },
    [presets]
  );

  const loadPreset = useCallback(
    (preset: Preset) => {
      updateState(preset.state as any);
      addToast(`Loaded "${preset.name}"`, 'info');
    },
    [updateState, addToast]
  );

  const duplicateAsPreset = useCallback(() => {
    const name = `Duplicate ${new Date().toLocaleTimeString()}`;
    let thumbnail: string | undefined;
    try {
      const pd = getPerCornerSuperellipsePath(
        state.width,
        state.height,
        state.useIndividualCorners ?
        state.cornerExponents :
        {
          tl: state.exponent,
          tr: state.exponent,
          br: state.exponent,
          bl: state.exponent
        }
      );
      thumbnail = generatePresetThumbnail(state, pd);
    } catch (e) {}

    const newPreset: Preset = {
      id: Date.now().toString(),
      name,
      state: { ...state },
      thumbnail
    };
    const newPresets = [...presets, newPreset];
    setPresets(newPresets);
    localStorage.setItem(PRESETS_KEY, JSON.stringify(newPresets));
    addToast('Duplicated as preset', 'success');
  }, [state, presets, addToast]);

  const dismissWelcome = useCallback(() => setShowWelcome(false), []);

  return {
    state,
    layers,
    activeTab,
    setActiveTab,
    updateState,
    updateGlowLayer,
    addGlowLayer,
    removeGlowLayer,
    toggleGlow,
    updateShadowLayer,
    addShadowLayer,
    removeShadowLayer,
    reorderShadowLayer,
    selectLayer,
    toggleLayerVisibility,
    toggleLayerLock,
    updateLayerOpacity,
    reorderLayer,
    getActiveLayerId,
    exportSVG,
    exportPNG,
    exportCSS,
    copySVG,
    undo,
    redo,
    canUndo,
    canRedo,
    presets,
    savePreset,
    deletePreset,
    loadPreset,
    resetState,
    duplicateAsPreset,
    flipHorizontal,
    flipVertical,
    copyProperties,
    pasteProperties,
    saveLocalCopy,
    addGradientStop,
    removeGradientStop,
    updateGradientStop,
    toasts,
    dismissToast,
    addToast,
    showWelcome,
    dismissWelcome,
    // New features
    shareURL,
    exportJSON,
    importJSON,
    pathData
  };
}