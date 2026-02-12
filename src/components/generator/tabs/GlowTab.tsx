import React from 'react';
import { SuperellipseState } from '../../../types';
import { IOSSlider } from '../IOSSlider';
import { Plus, Trash2 } from 'lucide-react';
import { OklchPicker } from '../OklchPicker';
interface GlowTabProps {
  state: SuperellipseState;
  updateState: (updates: Partial<SuperellipseState>) => void;
  updateGlowLayer: (id: string, updates: any) => void;
  toggleGlow: () => void;
  addGlowLayer: () => void;
  removeGlowLayer: (id: string) => void;
}
export function GlowTab({
  state,
  updateState,
  updateGlowLayer,
  toggleGlow,
  addGlowLayer,
  removeGlowLayer
}: GlowTabProps) {
  return (
    <div className="p-5 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Atmospheric Glow
        </span>
        <button
          onClick={toggleGlow}
          className={`relative w-11 h-6 rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#282828] focus:ring-offset-2 focus:ring-offset-[#191919] ${state.glowEnabled ? 'bg-[#F1F1F1]' : 'bg-[#282828]'}`}
          aria-label="Toggle atmospheric glow">

          <span
            className={`inline-block w-5 h-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out mt-0.5 ${state.glowEnabled ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />

        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          OKLCH Color
        </div>

        <OklchPicker
          oklch={state.oklch}
          onChange={(newOklch) =>
          updateState({
            oklch: newOklch
          })
          } />


        <div className="h-px bg-[#1E1E1E] w-full my-2"></div>

        {/* Fine-tuning sliders */}
        <div className="flex flex-col gap-2">
          <div className="text-[10px] font-semibold text-[#727272] uppercase tracking-wide mb-1">
            Fine Tuning
          </div>
          <IOSSlider
            label="Lightness (L)"
            value={state.oklch.lightness}
            min={0}
            max={100}
            onChange={(val) =>
            updateState({
              oklch: {
                ...state.oklch,
                lightness: val
              }
            })
            }
            formatValue={(val) => `${val.toFixed(1)}%`}
            color="#7B7B7B" />


          <IOSSlider
            label="Chroma (C)"
            value={state.oklch.chroma}
            min={0}
            max={0.4}
            step={0.001}
            onChange={(val) =>
            updateState({
              oklch: {
                ...state.oklch,
                chroma: val
              }
            })
            }
            formatValue={(val) => val.toFixed(3)}
            color="#7B7B7B" />


          <IOSSlider
            label="Hue (H)"
            value={state.oklch.hue}
            min={0}
            max={360}
            onChange={(val) =>
            updateState({
              oklch: {
                ...state.oklch,
                hue: val
              }
            })
            }
            formatValue={(val) => `${val.toFixed(1)}°`}
            trackBackground="linear-gradient(to right, #ef4444, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ef4444)" />

        </div>

        <div className="h-px bg-[#1E1E1E] w-full my-2"></div>

        <IOSSlider
          label="Global Intensity"
          value={state.glowIntensity}
          min={0}
          max={2}
          step={0.01}
          onChange={(val) =>
          updateState({
            glowIntensity: val
          })
          }
          formatValue={(val) => val.toFixed(2)}
          color="#7B7B7B" />

      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
            Glow Layers ({state.glowLayers.length})
          </div>
          <button
            onClick={addGlowLayer}
            disabled={state.glowLayers.length >= 5}
            className="text-[#7B7B7B] hover:text-[#F1F1F1] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Add glow layer (max 5)">

            <Plus className="w-4 h-4" />
          </button>
        </div>

        {state.glowLayers.map((layer, index) =>
        <div
          key={layer.id}
          className="flex flex-col gap-1 bg-[#222222] rounded-lg p-3 border border-[#282828]">

            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#7B7B7B]">
                  Layer {index + 1}
                </span>
                <button
                onClick={() =>
                updateGlowLayer(layer.id, {
                  enabled: !layer.enabled
                })
                }
                className={`text-[9px] px-1.5 py-0.5 rounded font-medium transition-colors border ${layer.enabled ? 'bg-[rgba(0,166,86,0.05)] text-[#00A656] border-[rgba(0,166,86,0.15)]' : 'bg-[#282828] text-[#727272] border-transparent'}`}>

                  {layer.enabled ? 'ON' : 'OFF'}
                </button>
              </div>
              {state.glowLayers.length > 1 &&
            <button
              onClick={() => removeGlowLayer(layer.id)}
              className="text-[#7B7B7B] hover:text-red-400 transition-colors">

                  <Trash2 className="w-3 h-3" />
                </button>
            }
            </div>
            <IOSSlider
            label="Blur"
            value={layer.blur}
            min={0}
            max={100}
            onChange={(val) =>
            updateGlowLayer(layer.id, {
              blur: val
            })
            }
            formatValue={(val) => `${val}px`}
            color="#7B7B7B" />


            <IOSSlider
            label="Opacity"
            value={layer.opacity}
            min={0}
            max={1}
            step={0.01}
            onChange={(val) =>
            updateGlowLayer(layer.id, {
              opacity: val
            })
            }
            formatValue={(val) => val.toFixed(2)}
            color="#7B7B7B" />


            <IOSSlider
            label="Scale"
            value={layer.scale}
            min={0.5}
            max={2}
            step={0.01}
            onChange={(val) =>
            updateGlowLayer(layer.id, {
              scale: val
            })
            }
            formatValue={(val) => val.toFixed(2)}
            color="#7B7B7B" />

          </div>
        )}
      </div>
    </div>);

}