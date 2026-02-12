import { useMemo, useCallback } from 'react';
import { MenuBarActions } from '../types';

interface MenuBarActionsProps {
  // File operations
  resetState: () => void;
  saveLocalCopy: () => void;
  savePreset: (name: string) => void;
  exportSVG: () => void;
  exportPNG: (scale?: number) => void;
  exportCSS: () => void;
  exportJSON: () => void;
  importJSON: () => void;
  shareURL: () => void;
  copySVG: () => void;

  // Edit operations
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  copyProperties: () => void;
  pasteProperties: () => void;
  duplicateAsPreset: () => void;

  // Transform operations
  flipHorizontal: () => void;
  flipVertical: () => void;
  rotate180: () => void;
  rotate90CW: () => void;
  rotate90CCW: () => void;
  resetPosition: () => void;

  // Layer operations
  bringToFront: () => void;
  sendToBack: () => void;
  toggleActiveVisibility: () => void;
  toggleActiveLock: () => void;

  // Text formatting
  toggleBold: () => void;
  toggleItalic: () => void;
  toggleUnderline: () => void;
  toggleStrikethrough: () => void;
  setTextAlign: (align: 'left' | 'center' | 'right') => void;
  textIsBold: boolean;
  textIsItalic: boolean;
  textIsUnderline: boolean;
  textIsStrikethrough: boolean;
  textAlign: 'left' | 'center' | 'right';

  // View operations
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  codePreviewOpen: boolean;
  toggleLeftPanel: () => void;
  toggleRightPanel: () => void;
  toggleCodePreview: () => void;
  toggleAllUI: () => void;
  setActiveTab: (tab: string) => void;
  showShortcuts: () => void;
}

export function useMenuBarActions(props: MenuBarActionsProps): MenuBarActions {
  const handleSavePreset = useCallback(() => {
    const name = prompt('Preset name:');
    if (name?.trim()) {
      props.savePreset(name.trim());
    }
  }, [props.savePreset]);

  return useMemo(
    () => ({
      // File menu
      onNewDesign: props.resetState,
      onSaveLocal: props.saveLocalCopy,
      onSavePreset: handleSavePreset,
      onExportSVG: props.exportSVG,
      onExportPNG: props.exportPNG,
      onExportCSS: props.exportCSS,
      onExportJSON: props.exportJSON,
      onImportJSON: props.importJSON,
      onShareURL: props.shareURL,

      // Edit menu
      onUndo: props.undo,
      onRedo: props.redo,
      canUndo: props.canUndo,
      canRedo: props.canRedo,
      onCopySVG: props.copySVG,
      onCopyCSS: props.exportCSS,
      onCopyProperties: props.copyProperties,
      onPasteProperties: props.pasteProperties,
      onDuplicate: props.duplicateAsPreset,
      onDelete: props.resetPosition,
      onResetDefaults: props.resetState,

      // View menu
      onToggleLeftPanel: props.toggleLeftPanel,
      onToggleRightPanel: props.toggleRightPanel,
      onToggleCodePreview: props.toggleCodePreview,
      onToggleAllUI: props.toggleAllUI,
      onShowShortcuts: props.showShortcuts,
      leftPanelOpen: props.leftPanelOpen,
      rightPanelOpen: props.rightPanelOpen,
      codePreviewOpen: props.codePreviewOpen,

      // Transform menu
      onFlipH: props.flipHorizontal,
      onFlipV: props.flipVertical,
      onRotate180: props.rotate180,
      onRotate90CW: props.rotate90CW,
      onRotate90CCW: props.rotate90CCW,

      // Layer menu
      onBringToFront: props.bringToFront,
      onSendToBack: props.sendToBack,
      onToggleVisibility: props.toggleActiveVisibility,
      onToggleLock: props.toggleActiveLock,

      // Text formatting
      onToggleBold: props.toggleBold,
      onToggleItalic: props.toggleItalic,
      onToggleUnderline: props.toggleUnderline,
      onToggleStrikethrough: props.toggleStrikethrough,
      onSetTextAlign: props.setTextAlign,
      textIsBold: props.textIsBold,
      textIsItalic: props.textIsItalic,
      textIsUnderline: props.textIsUnderline,
      textIsStrikethrough: props.textIsStrikethrough,
      textAlign: props.textAlign,

      // Tab switching
      onSwitchTab: props.setActiveTab
    }),
    [
    props.resetState,
    props.saveLocalCopy,
    handleSavePreset,
    props.exportSVG,
    props.exportPNG,
    props.exportCSS,
    props.exportJSON,
    props.importJSON,
    props.shareURL,
    props.undo,
    props.redo,
    props.canUndo,
    props.canRedo,
    props.copySVG,
    props.copyProperties,
    props.pasteProperties,
    props.duplicateAsPreset,
    props.resetPosition,
    props.toggleLeftPanel,
    props.toggleRightPanel,
    props.toggleCodePreview,
    props.toggleAllUI,
    props.showShortcuts,
    props.leftPanelOpen,
    props.rightPanelOpen,
    props.codePreviewOpen,
    props.flipHorizontal,
    props.flipVertical,
    props.rotate180,
    props.rotate90CW,
    props.rotate90CCW,
    props.bringToFront,
    props.sendToBack,
    props.toggleActiveVisibility,
    props.toggleActiveLock,
    props.toggleBold,
    props.toggleItalic,
    props.toggleUnderline,
    props.toggleStrikethrough,
    props.setTextAlign,
    props.textIsBold,
    props.textIsItalic,
    props.textIsUnderline,
    props.textIsStrikethrough,
    props.textAlign,
    props.setActiveTab]

  );
}