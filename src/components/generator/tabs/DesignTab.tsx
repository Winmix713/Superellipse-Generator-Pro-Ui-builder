import React from 'react';
import { SuperellipseState, GradientStop } from '../../../types';
import { IOSSlider } from '../IOSSlider';
import { Lock, Unlock, Plus, X } from 'lucide-react';
interface DesignTabProps {
  state: SuperellipseState;
  updateState: (updates: Partial<SuperellipseState>) => void;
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
export function DesignTab({
  state,
  updateState,
  addGradientStop,
  removeGradientStop,
  updateGradientStop
}: DesignTabProps) {
  return (
    <div className="p-5 flex flex-col gap-8">
      <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
        Shape Dimensions
      </div>

      <div className="flex items-end gap-2">
        <div className="flex flex-col gap-1 flex-1">
          <label className="text-[10px] text-[#727272] uppercase">Width</label>
          <input
            type="number"
            value={state.width}
            onChange={(e) =>
            updateState({
              width: Number(e.target.value)
            })
            }
            className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-xs text-[#F1F1F1] focus:outline-none focus:border-[#7B7B7B]" />

        </div>
        <button
          onClick={() =>
          updateState({
            lockAspectRatio: !state.lockAspectRatio
          })
          }
          className={`p-1.5 rounded mb-0.5 transition-colors ${state.lockAspectRatio ? 'text-[#F1F1F1] bg-[#222222]' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}
          title="Lock Aspect Ratio">

          {state.lockAspectRatio ?
          <Lock className="w-3.5 h-3.5" /> :

          <Unlock className="w-3.5 h-3.5" />
          }
        </button>
        <div className="flex flex-col gap-1 flex-1">
          <label className="text-[10px] text-[#727272] uppercase">Height</label>
          <input
            type="number"
            value={state.height}
            onChange={(e) =>
            updateState({
              height: Number(e.target.value)
            })
            }
            className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-xs text-[#F1F1F1] focus:outline-none focus:border-[#7B7B7B]" />

        </div>
      </div>

      <IOSSlider
        label="Rotation"
        value={state.rotation}
        min={0}
        max={360}
        step={1}
        onChange={(val) =>
        updateState({
          rotation: val
        })
        }
        formatValue={(val) => `${val}°`}
        color="#7B7B7B" />


      <div className="h-px bg-[#1E1E1E] w-full"></div>

      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Curvature
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#727272]">Individual Corners</span>
          <button
            onClick={() =>
            updateState({
              useIndividualCorners: !state.useIndividualCorners
            })
            }
            className={`relative w-8 h-4 rounded-full transition-colors duration-200 ${state.useIndividualCorners ? 'bg-[#F1F1F1]' : 'bg-[#282828]'}`}>

            <span
              className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200 ${state.useIndividualCorners ? 'translate-x-4' : 'translate-x-0'}`} />

          </button>
        </div>
      </div>

      {!state.useIndividualCorners ?
      <IOSSlider
        label="Corner Smoothing"
        value={state.exponent}
        min={1}
        max={10}
        step={0.1}
        onChange={(val) =>
        updateState({
          exponent: val
        })
        }
        formatValue={(val) => {
          const percent = Math.round(((val - 1) / 9) * 100);
          return `${percent}%`;
        }}
        color="#d946ef" /> :


      <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          <IOSSlider
          label="Top Left"
          value={state.cornerExponents.tl}
          min={0.1}
          max={10}
          step={0.1}
          onChange={(val) =>
          updateState({
            cornerExponents: {
              ...state.cornerExponents,
              tl: val
            }
          })
          }
          formatValue={(val) => val.toFixed(1)}
          color="#7B7B7B" />


          <IOSSlider
          label="Top Right"
          value={state.cornerExponents.tr}
          min={0.1}
          max={10}
          step={0.1}
          onChange={(val) =>
          updateState({
            cornerExponents: {
              ...state.cornerExponents,
              tr: val
            }
          })
          }
          formatValue={(val) => val.toFixed(1)}
          color="#7B7B7B" />


          <IOSSlider
          label="Bottom Left"
          value={state.cornerExponents.bl}
          min={0.1}
          max={10}
          step={0.1}
          onChange={(val) =>
          updateState({
            cornerExponents: {
              ...state.cornerExponents,
              bl: val
            }
          })
          }
          formatValue={(val) => val.toFixed(1)}
          color="#7B7B7B" />


          <IOSSlider
          label="Bottom Right"
          value={state.cornerExponents.br}
          min={0.1}
          max={10}
          step={0.1}
          onChange={(val) =>
          updateState({
            cornerExponents: {
              ...state.cornerExponents,
              br: val
            }
          })
          }
          formatValue={(val) => val.toFixed(1)}
          color="#7B7B7B" />

        </div>
      }

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Fill Section */}
      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Fill
        </div>

        {/* Fill Presets */}
        <div className="grid grid-cols-6 gap-2">
          {[
            { id: 'indigo', color: '#6366f1', type: 'solid' },
            { id: 'fuchsia', color: '#d946ef', type: 'solid' },
            { id: 'indigo-purple', color: 'linear-gradient(135deg, #6366f1, #a855f7)', type: 'linear', stops: [{id: 's1', color: '#6366f1', position: 0}, {id: 's2', color: '#a855f7', position: 100}] },
            { id: 'cyan-blue', color: 'linear-gradient(180deg, #06b6d4, #3b82f6)', type: 'linear', stops: [{id: 's1', color: '#06b6d4', position: 0}, {id: 's2', color: '#3b82f6', position: 100}] },
            { id: 'pink-orange', color: 'radial-gradient(circle, #ec4899, #f97316)', type: 'radial', stops: [{id: 's1', color: '#ec4899', position: 0}, {id: 's2', color: '#f97316', position: 100}] },
            { id: 'neutral', color: '#404040', type: 'solid' }
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => {
                if (preset.type === 'solid') {
                  updateState({ fillType: 'solid', solidColor: preset.color as string });
                } else {
                  updateState({
                    fillType: preset.type as any,
                    gradientStops: preset.stops as any,
                    gradientAngle: preset.id === 'indigo-purple' ? 135 : 180
                  });
                }
              }}
              className="h-8 rounded-md border border-white/10 hover:border-white/30 transition-all overflow-hidden shadow-sm"
              title={`Apply ${preset.id} preset`}
              style={{ background: preset.color }}
            />
          ))}
        </div>

        <div className="flex bg-[#222222] p-1 rounded-lg">
          {(['solid', 'linear', 'radial', 'conic'] as const).map((type) =>
          <button
            key={type}
            onClick={() =>
            updateState({
              fillType: type
            })
            }
            className={`flex-1 py-1 text-[10px] font-medium rounded capitalize transition-colors ${state.fillType === type ? 'bg-[#282828] text-white shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}>

              {type}
            </button>
          )}
        </div>

        {state.fillType === 'solid' ?
        <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#7B7B7B] font-medium">
              Color
            </span>
            <div className="flex items-center gap-2">
              <input
              type="color"
              value={state.solidColor}
              onChange={(e) =>
              updateState({
                solidColor: e.target.value
              })
              }
              className="w-5 h-5 rounded border border-[#282828] bg-transparent cursor-pointer p-0" />


              <input
              type="text"
              value={state.solidColor}
              onChange={(e) =>
              updateState({
                solidColor: e.target.value
              })
              }
              className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-[11px] text-[#F1F1F1] w-20 focus:outline-none focus:border-[#7B7B7B] font-mono" />

            </div>
          </div> :

        <div className="flex flex-col gap-4">
            {(state.fillType === 'linear' || state.fillType === 'conic') &&
          <IOSSlider
            label="Angle"
            value={state.gradientAngle}
            min={0}
            max={360}
            step={1}
            onChange={(val) =>
            updateState({
              gradientAngle: val
            })
            }
            formatValue={(val) => `${val}°`}
            color="#7B7B7B" />

          }

            {/* Gradient Preview */}
            <div
            className="h-6 rounded-lg border border-[#282828] overflow-hidden"
            style={{
              background:
              state.fillType === 'linear' ?
              `linear-gradient(90deg, ${[...state.gradientStops].
              sort((a, b) => a.position - b.position).
              map((s) => `${s.color} ${s.position}%`).
              join(', ')})` :
              state.fillType === 'radial' ?
              `radial-gradient(circle, ${[...state.gradientStops].
              sort((a, b) => a.position - b.position).
              map((s) => `${s.color} ${s.position}%`).
              join(', ')})` :
              `conic-gradient(${[...state.gradientStops].
              sort((a, b) => a.position - b.position).
              map((s) => `${s.color} ${s.position}%`).
              join(', ')})`
            }} />


            {/* Stops */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[#727272] uppercase">
                  Stops ({state.gradientStops.length})
                </span>
                <button
                onClick={addGradientStop}
                className="text-[#7B7B7B] hover:text-[#F1F1F1] transition-colors"
                title="Add stop">

                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              {[...state.gradientStops].
            sort((a, b) => a.position - b.position).
            map((stop) =>
            <div
              key={stop.id}
              className="flex items-center gap-2 bg-[#222222] p-2 rounded border border-[#282828]">

                    <input
                type="color"
                value={stop.color}
                onChange={(e) =>
                updateGradientStop(stop.id, {
                  color: e.target.value
                })
                }
                className="w-5 h-5 rounded border border-[#282828] bg-transparent cursor-pointer p-0 shrink-0" />


                    <input
                type="text"
                value={stop.color}
                onChange={(e) =>
                updateGradientStop(stop.id, {
                  color: e.target.value
                })
                }
                className="bg-transparent border-none text-[11px] text-[#F1F1F1] w-16 focus:outline-none font-mono" />


                    <input
                type="number"
                value={stop.position}
                min={0}
                max={100}
                onChange={(e) =>
                updateGradientStop(stop.id, {
                  position: Number(e.target.value)
                })
                }
                className="bg-[#191919] border border-[#282828] rounded px-1.5 py-0.5 text-[10px] text-[#F1F1F1] w-12 focus:outline-none focus:border-[#7B7B7B] font-mono" />


                    <span className="text-[10px] text-[#727272]">%</span>
                    {state.gradientStops.length > 2 &&
              <button
                onClick={() => removeGradientStop(stop.id)}
                className="text-[#7B7B7B] hover:text-red-400 transition-colors shrink-0 ml-auto">

                        <X className="w-3 h-3" />
                      </button>
              }
                  </div>
            )}
            </div>
          </div>
        }
      </div>
    </div>);

}
