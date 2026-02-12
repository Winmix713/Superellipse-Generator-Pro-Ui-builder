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
    <div className="w-[280px] bg-[#191919] border-l border-[#282828] flex flex-col custom-scroll overflow-y-auto">
      <div
        className="flex p-2 gap-1 border-b border-[#1E1E1E] shrink-0"
        role="tablist">

        {(['DESIGN', 'GLOW', 'FX', 'TEXT'] as ControlTab[]).map((tab) =>
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          role="tab"
          aria-selected={activeTab === tab}
          className={`flex-1 py-1.5 text-[11px] font-medium rounded-full transition-colors ${activeTab === tab ? 'text-[#191919] bg-[#F1F1F1] shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}>

            {tab}
          </button>
        )}
      </div>
      {renderTabContent()}
    </div>);

});