import React, { memo } from 'react';
import {
  SuperellipseState,
  ControlTab,
  ShadowLayer,
  GlowLayer } from
'../../types';
import { GlowTab } from './tabs/GlowTab';
import { DesignTab } from './tabs/DesignTab';
import { FxTab } from './tabs/FxTab';
import { TextTab } from './tabs/TextTab';
interface ControlPanelProps {
  state: SuperellipseState;
  activeTab: ControlTab;
  setActiveTab: (tab: ControlTab) => void;
  updateState: (updates: Partial<SuperellipseState>) => void;
  updateGlowLayer: (id: string, updates: Partial<GlowLayer>) => void;
  addGlowLayer: () => void;
  removeGlowLayer: (id: string) => void;
  toggleGlow: () => void;
  updateShadowLayer: (id: string, updates: Partial<ShadowLayer>) => void;
  addShadowLayer: () => void;
  removeShadowLayer: (id: string) => void;
  reorderShadowLayer: (id: string, direction: 'up' | 'down') => void;
  addGradientStop: () => void;
  removeGradientStop: (id: string) => void;
  updateGradientStop: (
  id: string,
  updates: Partial<{
    color: string;
    position: number;
  }>)
  => void;
}
export const ControlPanel = memo(function ControlPanel({
  state,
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
  addGradientStop,
  removeGradientStop,
  updateGradientStop
}: ControlPanelProps) {
  const renderTabContent = () => {
    switch (activeTab) {
      case 'GLOW':
        return (
          <GlowTab
            state={state}
            updateState={updateState}
            updateGlowLayer={updateGlowLayer}
            addGlowLayer={addGlowLayer}
            removeGlowLayer={removeGlowLayer}
            toggleGlow={toggleGlow} />);


      case 'DESIGN':
        return (
          <DesignTab
            state={state}
            updateState={updateState}
            addGradientStop={addGradientStop}
            removeGradientStop={removeGradientStop}
            updateGradientStop={updateGradientStop} />);


      case 'FX':
        return (
          <FxTab
            state={state}
            updateState={updateState}
            updateShadowLayer={updateShadowLayer}
            addShadowLayer={addShadowLayer}
            removeShadowLayer={removeShadowLayer}
            reorderShadowLayer={reorderShadowLayer} />);


      case 'TEXT':
        return <TextTab state={state} updateState={updateState} />;
      default:
        return (
          <GlowTab
            state={state}
            updateState={updateState}
            updateGlowLayer={updateGlowLayer}
            addGlowLayer={addGlowLayer}
            removeGlowLayer={removeGlowLayer}
            toggleGlow={toggleGlow} />);


    }
  };
  return (
    <div className="w-[280px] bg-black/40 backdrop-blur-2xl border-l border-white/10 flex flex-col custom-scroll overflow-y-auto animate-fade-in shadow-2xl">
      <div
        className="flex p-2 gap-1 border-b border-white/5 shrink-0 bg-white/5"
        role="tablist">

        {(['DESIGN', 'GLOW', 'FX', 'TEXT'] as ControlTab[]).map((tab) =>
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          role="tab"
          aria-selected={activeTab === tab}
          className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all duration-200 uppercase tracking-widest ${activeTab === tab ? 'text-white bg-fuchsia-600 shadow-lg shadow-fuchsia-900/20' : 'text-neutral-500 hover:text-neutral-300 hover:bg-white/5'}`}>

            {tab}
          </button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto custom-scroll">
        {renderTabContent()}
      </div>
    </div>);

});
