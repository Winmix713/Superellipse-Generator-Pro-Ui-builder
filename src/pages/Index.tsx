import React, {
  useCallback,
  useMemo,
  useState,
  createContext,
  useContext } from
'react';
import { useSuperellipse } from '../hooks/useSuperellipse';
import { useUIState } from '../hooks/useUIState';
import { useContextMenu } from '../hooks/useContextMenu';
import { useTransformActions } from '../hooks/useTransformActions';
import { useTextFormatting } from '../hooks/useTextFormatting';
import { useLayerActions } from '../hooks/useLayerActions';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useMenuBarActions } from '../hooks/useMenuBarActions';
import { createContextMenuActions } from '../utils/actions';
import { MenuBar } from '../components/generator/MenuBar';
import { TitleBar } from '../components/generator/TitleBar';
import { LayerPanel } from '../components/generator/LayerPanel';
import { Canvas, ViewState } from '../components/generator/Canvas';
import { ControlPanel } from '../components/generator/ControlPanel';
import { CodePreview } from '../components/generator/CodePreview';
import { Dock } from '../components/generator/Dock';
import { StatusBar } from '../components/generator/StatusBar';
import { QuickStyleModal } from '../components/generator/QuickStyleModal';
import { ShortcutsModal } from '../components/generator/ShortcutsModal';
import { ToastContainer } from '../components/generator/Toast';
import { ContextMenu } from '../components/generator/ContextMenu';
/**
 * Main application component for the Superellipse Generator
 */
export function Index() {
  // Core application state
  const superellipse = useSuperellipse();
  const {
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
    exportJSON,
    importJSON,
    shareURL,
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
    showWelcome,
    dismissWelcome
  } = superellipse;
  // UI state management
  const uiState = useUIState(showWelcome);
  const {
    panels,
    showShortcuts,
    toggleShortcuts,
    setShowShortcuts,
    toggleLeftPanel,
    toggleRightPanel,
    toggleCodePreview,
    toggleAllUI
  } = uiState;
  // Canvas View State (Lifted from Canvas)
  const [view, setView] = useState<ViewState>({
    x: 0,
    y: 0,
    scale: 1
  });
  // Tool State
  const [activeTool, setActiveTool] = useState<'select' | 'hand'>('select');
  const [showQuickStyles, setShowQuickStyles] = useState(false);

  // View Actions
  const handleZoomIn = useCallback(() => {
    setView((prev) => ({
      ...prev,
      scale: Math.min(5, prev.scale * 1.25)
    }));
  }, []);
  const handleZoomOut = useCallback(() => {
    setView((prev) => ({
      ...prev,
      scale: Math.max(0.1, prev.scale * 0.8)
    }));
  }, []);
  const handleFitToView = useCallback(() => {
    setView({
      x: 0,
      y: 0,
      scale: 1
    });
  }, []);
  // Context menu state
  const contextMenu = useContextMenu();
  // Get active layer ID
  const activeLayerId = getActiveLayerId();
  // Transform actions
  const transformActions = useTransformActions({
    state,
    updateState,
    flipHorizontal,
    flipVertical
  });
  // Text formatting actions
  const textFormatting = useTextFormatting({
    state,
    updateState
  });
  // Layer management actions
  const layerActions = useLayerActions({
    activeLayerId,
    toggleLayerVisibility,
    toggleLayerLock,
    reorderLayer
  });
  // Close all modals
  const handleCloseModals = useCallback(() => {
    if (showShortcuts) {
      setShowShortcuts(false);
    }
    if (contextMenu.isOpen) {
      contextMenu.handleClose();
    }
  }, [
  showShortcuts,
  contextMenu.isOpen,
  setShowShortcuts,
  contextMenu.handleClose]
  );
  // Keyboard shortcuts
  useKeyboardShortcuts({
    onExportSVG: exportSVG,
    onExportPNG: exportPNG,
    onExportCSS: exportCSS,
    onCopySVG: copySVG,
    onSaveLocal: saveLocalCopy,
    onUndo: undo,
    onRedo: redo,
    onDuplicate: duplicateAsPreset,
    onCopyProperties: copyProperties,
    onPasteProperties: pasteProperties,
    onFlipH: transformActions.flipH,
    onFlipV: transformActions.flipV,
    onResetRotation: transformActions.resetRotation,
    onResetPosition: transformActions.resetPosition,
    onNudge: transformActions.nudge,
    onBringToFront: layerActions.bringToFront,
    onSendToBack: layerActions.sendToBack,
    onToggleVisibility: layerActions.toggleActiveVisibility,
    onToggleLock: layerActions.toggleActiveLock,
    onToggleBold: textFormatting.toggleBold,
    onToggleItalic: textFormatting.toggleItalic,
    onToggleUnderline: textFormatting.toggleUnderline,
    onToggleStrikethrough: textFormatting.toggleStrikethrough,
    onToggleAllUI: toggleAllUI,
    onToggleShortcuts: toggleShortcuts,
    onSwitchTab: setActiveTab,
    onCloseModals: handleCloseModals,
    isShortcutsOpen: showShortcuts,
    isContextMenuOpen: contextMenu.isOpen
  });
  // Menu bar actions
  const menuBarActions = useMenuBarActions({
    resetState,
    saveLocalCopy,
    savePreset,
    exportSVG,
    exportPNG,
    exportCSS,
    exportJSON,
    importJSON: importJSON,
    shareURL,
    copySVG,
    undo,
    redo,
    canUndo,
    canRedo,
    copyProperties,
    pasteProperties,
    duplicateAsPreset,
    flipHorizontal,
    flipVertical,
    rotate180: transformActions.rotate180,
    rotate90CW: transformActions.rotate90CW,
    rotate90CCW: transformActions.rotate90CCW,
    resetPosition: transformActions.resetPosition,
    bringToFront: layerActions.bringToFront,
    sendToBack: layerActions.sendToBack,
    toggleActiveVisibility: layerActions.toggleActiveVisibility,
    toggleActiveLock: layerActions.toggleActiveLock,
    toggleBold: textFormatting.toggleBold,
    toggleItalic: textFormatting.toggleItalic,
    toggleUnderline: textFormatting.toggleUnderline,
    toggleStrikethrough: textFormatting.toggleStrikethrough,
    setTextAlign: textFormatting.setTextAlign,
    textIsBold: textFormatting.isBold,
    textIsItalic: textFormatting.isItalic,
    textIsUnderline: textFormatting.isUnderline,
    textIsStrikethrough: textFormatting.isStrikethrough,
    textAlign: textFormatting.textAlign,
    leftPanelOpen: panels.left,
    rightPanelOpen: panels.right,
    codePreviewOpen: panels.codePreview,
    toggleLeftPanel,
    toggleRightPanel,
    toggleCodePreview,
    toggleAllUI,
    setActiveTab,
    showShortcuts: () => setShowShortcuts(true)
  });
  // Context menu actions
  const contextMenuActions = useMemo(
    () =>
    createContextMenuActions({
      copySVG,
      exportCSS,
      exportSVG,
      exportPNG,
      duplicateAsPreset,
      flipHorizontal: transformActions.flipH,
      flipVertical: transformActions.flipV,
      resetPosition: transformActions.resetPosition,
      resetState
    }),
    [
    copySVG,
    exportCSS,
    exportSVG,
    exportPNG,
    duplicateAsPreset,
    transformActions.flipH,
    transformActions.flipV,
    transformActions.resetPosition,
    resetState]

  );
  return (
    <div
      className="h-screen w-screen overflow-hidden text-neutral-200 relative select-none font-normal bg-[#0a1628]"
      onContextMenu={contextMenu.handleOpen}>

      {/* Background - Desktop wallpaper */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(https://cdn.magicpatterns.com/uploads/e5X59rd45kejKzMXXuoj4a/Desktop_Wallpaper.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }} />


      {/* Main menu bar */}
      <MenuBar actions={menuBarActions} />

      {/* Main application content */}
      <main className="w-full h-full pt-7 pb-6 relative z-0 flex items-center justify-center">
        <div className="w-[98%] max-w-[1600px] h-[88vh] max-h-[900px] rounded-2xl flex flex-col overflow-hidden relative animate-fade-in ring-1 ring-white/10 shadow-2xl bg-black/60 backdrop-blur-3xl border border-white/5">
          {/* Title bar with integrated toolbar */}
          <TitleBar
            onExportSVG={exportSVG}
            onExportPNG={exportPNG}
            onExportCSS={exportCSS}
            onExportJSON={exportJSON}
            onShareURL={shareURL}
            onCopySVG={copySVG}
            canUndo={canUndo}
            canRedo={canRedo}
            leftPanelOpen={panels.left}
            rightPanelOpen={panels.right}
            codePreviewOpen={panels.codePreview}
            onToggleLeftPanel={toggleLeftPanel}
            onToggleRightPanel={toggleRightPanel}
            onToggleCodePreview={toggleCodePreview}
            toolbar={
            <Dock
              activeTool={activeTool}
              onSetTool={setActiveTool}
              onZoomIn={handleZoomIn}
              onZoomOut={handleZoomOut}
              onFitToView={handleFitToView}
              onUndo={undo}
              onRedo={redo}
              onReset={resetState}
              onCopySVG={copySVG}
              onExportSVG={exportSVG}
              canUndo={canUndo}
              canRedo={canRedo}
              onToggleQuickStyles={() => setShowQuickStyles(!showQuickStyles)} />

            } />


          {/* Main workspace */}
          <div className="flex flex-1 overflow-hidden">
            {/* Left panel - Layers */}
            {panels.left &&
            <LayerPanel
              layers={layers}
              state={state}
              onSelectLayer={selectLayer}
              onToggleVisibility={toggleLayerVisibility}
              onReorderLayer={reorderLayer}
              onUpdateLayerOpacity={updateLayerOpacity}
              updateState={updateState}
              presets={presets}
              savePreset={savePreset}
              deletePreset={deletePreset}
              loadPreset={loadPreset} />

            }

            {/* Center - Canvas */}
            <Canvas
              state={state}
              layers={layers}
              updateState={updateState}
              view={view}
              onViewChange={setView}
              activeTool={activeTool} />


            {/* Code preview panel */}
            {panels.codePreview &&
            <CodePreview
              state={state}
              onCopySVG={copySVG}
              onCopyCSS={exportCSS} />

            }

            {/* Right panel - Controls */}
            {panels.right &&
            <ControlPanel
              state={state}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              updateState={updateState}
              updateGlowLayer={updateGlowLayer}
              addGlowLayer={addGlowLayer}
              removeGlowLayer={removeGlowLayer}
              toggleGlow={toggleGlow}
              updateShadowLayer={updateShadowLayer}
              addShadowLayer={addShadowLayer}
              removeShadowLayer={removeShadowLayer}
              reorderShadowLayer={reorderShadowLayer}
              addGradientStop={addGradientStop}
              removeGradientStop={removeGradientStop}
              updateGradientStop={updateGradientStop} />

            }
          </div>
        </div>
      </main>

      {/* Modals */}
      <ShortcutsModal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)} />

      {/* Status bar */}
      <StatusBar state={state} />

      {/* Quick Styles Modal */}
      <QuickStyleModal
        isOpen={showQuickStyles}
        onClose={() => setShowQuickStyles(false)}
        state={state}
        updateState={updateState}
      />

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Context menu */}
      {contextMenu.isOpen && contextMenu.position &&
      <ContextMenu
        x={contextMenu.position.x}
        y={contextMenu.position.y}
        actions={contextMenuActions}
        onClose={contextMenu.handleClose} />

      }
    </div>);

}
