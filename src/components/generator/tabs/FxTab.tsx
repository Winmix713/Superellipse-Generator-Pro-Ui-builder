import React from 'react';
import { SuperellipseState, ShadowLayer } from '../../../types';
import { IOSSlider } from '../IOSSlider';
import { Plus, Trash2, ChevronUp, ChevronDown, Wand2 } from 'lucide-react';
const FILTER_PRESETS = [
{
  name: 'Vintage',
  icon: '🎞',
  values: {
    filterBrightness: 90,
    filterContrast: 110,
    filterSaturate: 60,
    filterHueRotate: 15,
    filterGrayscale: 20,
    blur: 0
  }
},
{
  name: 'Hi-Con',
  icon: '⚡',
  values: {
    filterBrightness: 110,
    filterContrast: 180,
    filterSaturate: 120,
    filterHueRotate: 0,
    filterGrayscale: 0,
    blur: 0
  }
},
{
  name: 'Dreamy',
  icon: '☁️',
  values: {
    filterBrightness: 115,
    filterContrast: 90,
    filterSaturate: 80,
    filterHueRotate: 0,
    filterGrayscale: 0,
    blur: 3
  }
},
{
  name: 'Noir',
  icon: '🖤',
  values: {
    filterBrightness: 90,
    filterContrast: 140,
    filterSaturate: 0,
    filterHueRotate: 0,
    filterGrayscale: 100,
    blur: 0
  }
},
{
  name: 'Warm',
  icon: '🔥',
  values: {
    filterBrightness: 110,
    filterContrast: 105,
    filterSaturate: 130,
    filterHueRotate: 15,
    filterGrayscale: 0,
    blur: 0
  }
},
{
  name: 'Cool',
  icon: '❄️',
  values: {
    filterBrightness: 100,
    filterContrast: 105,
    filterSaturate: 90,
    filterHueRotate: 200,
    filterGrayscale: 0,
    blur: 0
  }
},
{
  name: 'Fade',
  icon: '🌫',
  values: {
    filterBrightness: 120,
    filterContrast: 80,
    filterSaturate: 70,
    filterHueRotate: 0,
    filterGrayscale: 10,
    blur: 1
  }
},
{
  name: 'Reset',
  icon: '↺',
  values: {
    filterBrightness: 100,
    filterContrast: 100,
    filterSaturate: 100,
    filterHueRotate: 0,
    filterGrayscale: 0,
    blur: 0,
    backdropBlur: 0
  }
}];

interface FxTabProps {
  state: SuperellipseState;
  updateState: (updates: Partial<SuperellipseState>) => void;
  updateShadowLayer: (id: string, updates: Partial<ShadowLayer>) => void;
  addShadowLayer: () => void;
  removeShadowLayer: (id: string) => void;
  reorderShadowLayer: (id: string, direction: 'up' | 'down') => void;
}
export function FxTab({
  state,
  updateState,
  updateShadowLayer,
  addShadowLayer,
  removeShadowLayer,
  reorderShadowLayer
}: FxTabProps) {
  return (
    <div className="p-5 flex flex-col gap-8">
      {/* Filter Presets */}
      <div className="flex flex-col gap-2">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-1 flex items-center gap-2">
          <Wand2 className="w-3 h-3" /> Quick Filters
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {FILTER_PRESETS.map((preset) =>
          <button
            key={preset.name}
            onClick={() => updateState(preset.values)}
            className="flex flex-col items-center gap-0.5 p-1.5 rounded-lg border border-transparent bg-[#222222] hover:bg-[#282828] hover:border-[#282828] transition-all duration-200">

              <span className="text-sm leading-none">{preset.icon}</span>
              <span className="text-[8px] text-[#7B7B7B] font-medium">
                {preset.name}
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* CSS Filters */}
      <div className="flex flex-col gap-2">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">
          Filters & Blur
        </div>
        <IOSSlider
          label="Blur"
          value={state.blur}
          min={0}
          max={50}
          onChange={(val) =>
          updateState({
            blur: val
          })
          }
          formatValue={(val) => `${val}px`}
          color="#7B7B7B" />


        <IOSSlider
          label="Backdrop Blur"
          value={state.backdropBlur}
          min={0}
          max={50}
          onChange={(val) =>
          updateState({
            backdropBlur: val
          })
          }
          formatValue={(val) => `${val}px`}
          color="#7B7B7B" />


        <div className="h-px bg-[#1E1E1E] w-full my-2"></div>

        <IOSSlider
          label="Brightness"
          value={state.filterBrightness}
          min={0}
          max={200}
          onChange={(val) =>
          updateState({
            filterBrightness: val
          })
          }
          formatValue={(val) => `${val}%`}
          color="#7B7B7B" />


        <IOSSlider
          label="Contrast"
          value={state.filterContrast}
          min={0}
          max={200}
          onChange={(val) =>
          updateState({
            filterContrast: val
          })
          }
          formatValue={(val) => `${val}%`}
          color="#7B7B7B" />


        <IOSSlider
          label="Saturate"
          value={state.filterSaturate}
          min={0}
          max={200}
          onChange={(val) =>
          updateState({
            filterSaturate: val
          })
          }
          formatValue={(val) => `${val}%`}
          color="#7B7B7B" />


        <IOSSlider
          label="Hue Rotate"
          value={state.filterHueRotate}
          min={-180}
          max={360}
          onChange={(val) =>
          updateState({
            filterHueRotate: val
          })
          }
          formatValue={(val) => `${val}°`}
          trackBackground="linear-gradient(to right, #ef4444, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ef4444)" />


        <IOSSlider
          label="Grayscale"
          value={state.filterGrayscale}
          min={0}
          max={100}
          onChange={(val) =>
          updateState({
            filterGrayscale: val
          })
          }
          formatValue={(val) => `${val}%`}
          color="#7B7B7B" />

      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Multi-Shadow */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
            Shadows ({state.shadows.length})
          </div>
          <button
            onClick={addShadowLayer}
            disabled={state.shadows.length >= 5}
            className="text-[#7B7B7B] hover:text-[#F1F1F1] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="Add shadow layer (max 5)">

            <Plus className="w-4 h-4" />
          </button>
        </div>

        {state.shadows.map((layer, index) =>
        <div
          key={layer.id}
          className="flex flex-col gap-1 bg-[#222222] rounded-lg p-3 border border-[#282828]">

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#7B7B7B]">
                  Shadow {index + 1}
                </span>
                <button
                onClick={() =>
                updateShadowLayer(layer.id, {
                  enabled: !layer.enabled
                })
                }
                className={`text-[9px] px-1.5 py-0.5 rounded font-medium transition-colors border ${layer.enabled ? 'bg-[rgba(0,166,86,0.05)] text-[#00A656] border-[rgba(0,166,86,0.15)]' : 'bg-[#282828] text-[#727272] border-transparent'}`}>

                  {layer.enabled ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                onClick={() => reorderShadowLayer(layer.id, 'up')}
                disabled={index === 0}
                className="p-1 text-[#7B7B7B] hover:text-[#F1F1F1] disabled:opacity-30"
                title="Move Up">

                  <ChevronUp className="w-3 h-3" />
                </button>
                <button
                onClick={() => reorderShadowLayer(layer.id, 'down')}
                disabled={index === state.shadows.length - 1}
                className="p-1 text-[#7B7B7B] hover:text-[#F1F1F1] disabled:opacity-30"
                title="Move Down">

                  <ChevronDown className="w-3 h-3" />
                </button>
                {state.shadows.length > 1 &&
              <button
                onClick={() => removeShadowLayer(layer.id)}
                className="p-1 text-[#7B7B7B] hover:text-red-400 transition-colors ml-1"
                title="Remove">

                    <Trash2 className="w-3 h-3" />
                  </button>
              }
              </div>
            </div>

            {layer.enabled &&
          <>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] text-[#7B7B7B] font-medium">
                    Color
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                  type="color"
                  value={layer.color}
                  onChange={(e) =>
                  updateShadowLayer(layer.id, {
                    color: e.target.value
                  })
                  }
                  className="w-5 h-5 rounded border border-[#282828] bg-transparent cursor-pointer p-0" />

                    <input
                  type="text"
                  value={layer.color}
                  onChange={(e) =>
                  updateShadowLayer(layer.id, {
                    color: e.target.value
                  })
                  }
                  className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-[11px] text-[#F1F1F1] w-20 focus:outline-none focus:border-[#7B7B7B] font-mono" />

                  </div>
                </div>

                <IOSSlider
              label="Blur"
              value={layer.blur}
              min={0}
              max={100}
              onChange={(val) =>
              updateShadowLayer(layer.id, {
                blur: val
              })
              }
              formatValue={(val) => `${val}px`}
              color="#7B7B7B" />


                <IOSSlider
              label="Offset X"
              value={layer.offsetX}
              min={-50}
              max={50}
              onChange={(val) =>
              updateShadowLayer(layer.id, {
                offsetX: val
              })
              }
              formatValue={(val) => `${val}px`}
              color="#7B7B7B" />


                <IOSSlider
              label="Offset Y"
              value={layer.offsetY}
              min={-50}
              max={50}
              onChange={(val) =>
              updateShadowLayer(layer.id, {
                offsetY: val
              })
              }
              formatValue={(val) => `${val}px`}
              color="#7B7B7B" />


                <IOSSlider
              label="Spread"
              value={layer.spread}
              min={-20}
              max={50}
              onChange={(val) =>
              updateShadowLayer(layer.id, {
                spread: val
              })
              }
              formatValue={(val) => `${val}px`}
              color="#7B7B7B" />


                <div className="flex items-center justify-between mt-1">
                  <span className="text-[11px] text-[#7B7B7B] font-medium">
                    Inset
                  </span>
                  <button
                onClick={() =>
                updateShadowLayer(layer.id, {
                  inset: !layer.inset
                })
                }
                className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${layer.inset ? 'bg-[#F1F1F1]' : 'bg-[#282828]'}`}>

                    <span
                  className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200 ${layer.inset ? 'translate-x-4' : 'translate-x-0'}`} />

                  </button>
                </div>
              </>
          }
          </div>
        )}
      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Transform */}
      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Transform 3D
        </div>

        <IOSSlider
          label="Scale"
          value={state.scale}
          min={0.1}
          max={3}
          step={0.01}
          onChange={(val) =>
          updateState({
            scale: val
          })
          }
          formatValue={(val) => val.toFixed(2)}
          color="#7B7B7B" />


        <IOSSlider
          label="Skew X"
          value={state.skewX}
          min={-45}
          max={45}
          onChange={(val) =>
          updateState({
            skewX: val
          })
          }
          formatValue={(val) => `${val}°`}
          color="#7B7B7B" />


        <IOSSlider
          label="Skew Y"
          value={state.skewY}
          min={-45}
          max={45}
          onChange={(val) =>
          updateState({
            skewY: val
          })
          }
          formatValue={(val) => `${val}°`}
          color="#7B7B7B" />


        <IOSSlider
          label="Perspective"
          value={state.perspective}
          min={0}
          max={2000}
          step={10}
          onChange={(val) =>
          updateState({
            perspective: val
          })
          }
          formatValue={(val) => `${val}px`}
          color="#7B7B7B" />


        <IOSSlider
          label="Rotate X"
          value={state.rotateX}
          min={-180}
          max={180}
          onChange={(val) =>
          updateState({
            rotateX: val
          })
          }
          formatValue={(val) => `${val}°`}
          color="#7B7B7B" />


        <IOSSlider
          label="Rotate Y"
          value={state.rotateY}
          min={-180}
          max={180}
          onChange={(val) =>
          updateState({
            rotateY: val
          })
          }
          formatValue={(val) => `${val}°`}
          color="#7B7B7B" />

      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Stroke */}
      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Stroke
        </div>
        <IOSSlider
          label="Width"
          value={state.strokeWidth}
          min={0}
          max={20}
          step={0.5}
          onChange={(val) =>
          updateState({
            strokeWidth: val
          })
          }
          formatValue={(val) => `${val}px`}
          color="#7B7B7B" />


        <div className="flex items-center justify-between">
          <span className="text-[11px] text-[#7B7B7B] font-medium">Color</span>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={state.strokeColor}
              onChange={(e) =>
              updateState({
                strokeColor: e.target.value
              })
              }
              className="w-5 h-5 rounded border border-[#282828] bg-transparent cursor-pointer p-0" />


            <input
              type="text"
              value={state.strokeColor}
              onChange={(e) =>
              updateState({
                strokeColor: e.target.value
              })
              }
              className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-[11px] text-[#F1F1F1] w-20 focus:outline-none focus:border-[#7B7B7B] font-mono" />

          </div>
        </div>
      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Texture */}
      <div className="flex flex-col gap-2">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide mb-2">
          Texture
        </div>
        <IOSSlider
          label="Noise Opacity"
          value={state.noiseOpacity}
          min={0}
          max={1}
          step={0.01}
          onChange={(val) =>
          updateState({
            noiseOpacity: val
          })
          }
          formatValue={(val) => val.toFixed(2)}
          color="#7B7B7B" />

      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Animation */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
            Animation
          </div>
          <button
            onClick={() =>
            updateState({
              animationEnabled: !state.animationEnabled
            })
            }
            className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${state.animationEnabled ? 'bg-[#F1F1F1]' : 'bg-[#282828]'}`}>

            <span
              className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200 ${state.animationEnabled ? 'translate-x-4' : 'translate-x-0'}`} />

          </button>
        </div>
        {state.animationEnabled &&
        <>
            <div className="grid grid-cols-4 gap-1 bg-[#222222] p-1 rounded-lg">
              {(
            [
            'pulse',
            'rotate',
            'float',
            'bounce',
            'shake',
            'fade-in',
            'scale-up',
            'slide-in'] as
            const).
            map((type) =>
            <button
              key={type}
              onClick={() =>
              updateState({
                animationType: type
              })
              }
              className={`py-1 text-[9px] font-medium rounded capitalize transition-colors ${state.animationType === type ? 'bg-[#282828] text-white shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}>

                  {type}
                </button>
            )}
            </div>
            <IOSSlider
            label="Speed"
            value={state.animationSpeed}
            min={1}
            max={10}
            step={1}
            onChange={(val) =>
            updateState({
              animationSpeed: val
            })
            }
            formatValue={(val) => `${val}`}
            color="#7B7B7B" />

          </>
        }
      </div>
    </div>);

}