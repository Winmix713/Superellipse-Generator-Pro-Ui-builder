import React from 'react';
import { SuperellipseState } from '../../../types';
import { IOSSlider } from '../IOSSlider';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Type,
  ChevronDown,
  Bold,
  Italic,
  Underline,
  Strikethrough } from
'lucide-react';
const FONT_OPTIONS = [
{
  label: 'Inter',
  value: 'Inter, sans-serif'
},
{
  label: 'System UI',
  value: 'system-ui, sans-serif'
},
{
  label: 'SF Pro',
  value: '-apple-system, BlinkMacSystemFont, sans-serif'
},
{
  label: 'Helvetica',
  value: 'Helvetica Neue, Helvetica, Arial, sans-serif'
},
{
  label: 'Georgia',
  value: 'Georgia, serif'
},
{
  label: 'Courier',
  value: 'Courier New, monospace'
},
{
  label: 'Menlo',
  value: 'Menlo, Monaco, monospace'
},
{
  label: 'Times',
  value: 'Times New Roman, serif'
},
{
  label: 'Verdana',
  value: 'Verdana, sans-serif'
},
{
  label: 'Trebuchet',
  value: 'Trebuchet MS, sans-serif'
}];

interface TextTabProps {
  state: SuperellipseState;
  updateState: (updates: Partial<SuperellipseState>) => void;
}
export function TextTab({ state, updateState }: TextTabProps) {
  const currentFont =
  FONT_OPTIONS.find((f) => f.value === state.textFontFamily)?.label ||
  'Custom';
  return (
    <div className="p-5 flex flex-col gap-6 overflow-y-auto custom-scroll">
      <div className="flex flex-col gap-2">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Content
        </div>
        <div className="flex items-center gap-2 bg-[#191919] border border-[#282828] rounded-lg px-3 py-2">
          <Type className="w-4 h-4 text-[#7B7B7B]" />
          <input
            type="text"
            value={state.textContent}
            onChange={(e) =>
            updateState({
              textContent: e.target.value
            })
            }
            placeholder="Enter text..."
            className="bg-transparent border-none text-sm text-[#F1F1F1] w-full focus:outline-none placeholder:text-[#727272]" />

        </div>
      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Typography
        </div>

        {/* Font Family */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] text-[#727272] uppercase">
            Font Family
          </span>
          <div className="relative">
            <select
              value={state.textFontFamily}
              onChange={(e) =>
              updateState({
                textFontFamily: e.target.value
              })
              }
              className="w-full bg-[#191919] border border-[#282828] rounded-lg px-3 py-2 text-xs text-[#F1F1F1] appearance-none cursor-pointer focus:outline-none focus:border-[#7B7B7B] pr-8"
              style={{
                fontFamily: state.textFontFamily
              }}>

              {FONT_OPTIONS.map((font) =>
              <option
                key={font.value}
                value={font.value}
                style={{
                  fontFamily: font.value
                }}>

                  {font.label}
                </option>
              )}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#7B7B7B] pointer-events-none" />
          </div>
        </div>

        <IOSSlider
          label="Size"
          value={state.textFontSize}
          min={8}
          max={200}
          onChange={(val) =>
          updateState({
            textFontSize: val
          })
          }
          formatValue={(val) => `${val}px`}
          color="#7B7B7B" />


        <IOSSlider
          label="Weight"
          value={state.textFontWeight}
          min={100}
          max={900}
          step={100}
          onChange={(val) =>
          updateState({
            textFontWeight: val
          })
          }
          formatValue={(val) => String(val)}
          color="#7B7B7B" />


        <IOSSlider
          label="Letter Spacing"
          value={state.textLetterSpacing}
          min={-5}
          max={20}
          step={0.5}
          onChange={(val) =>
          updateState({
            textLetterSpacing: val
          })
          }
          formatValue={(val) => `${val}px`}
          color="#7B7B7B" />

      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      {/* Text Style Buttons */}
      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Text Style
        </div>
        <div className="flex bg-[#222222] p-1 rounded-lg">
          <button
            onClick={() =>
            updateState({
              textFontWeight: state.textFontWeight >= 700 ? 400 : 700
            })
            }
            className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${state.textFontWeight >= 700 ? 'bg-[#282828] text-[#F1F1F1] shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}
            title="Bold (⌘B)">

            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
            updateState({
              textItalic: !state.textItalic
            })
            }
            className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${state.textItalic ? 'bg-[#282828] text-[#F1F1F1] shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}
            title="Italic (⌘I)">

            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
            updateState({
              textUnderline: !state.textUnderline
            })
            }
            className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${state.textUnderline ? 'bg-[#282828] text-[#F1F1F1] shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}
            title="Underline (⌘U)">

            <Underline className="w-4 h-4" />
          </button>
          <button
            onClick={() =>
            updateState({
              textStrikethrough: !state.textStrikethrough
            })
            }
            className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${state.textStrikethrough ? 'bg-[#282828] text-[#F1F1F1] shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}
            title="Strikethrough (⌘⇧X)">

            <Strikethrough className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="h-px bg-[#1E1E1E] w-full"></div>

      <div className="flex flex-col gap-4">
        <div className="text-xs font-semibold text-[#737373] uppercase tracking-wide">
          Color & Alignment
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-[#7B7B7B] font-medium">Color</span>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={state.textColor}
              onChange={(e) =>
              updateState({
                textColor: e.target.value
              })
              }
              className="w-6 h-6 rounded border border-[#282828] bg-transparent cursor-pointer p-0" />


            <input
              type="text"
              value={state.textColor}
              onChange={(e) =>
              updateState({
                textColor: e.target.value
              })
              }
              className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-[11px] text-[#F1F1F1] w-20 focus:outline-none focus:border-[#7B7B7B] font-mono" />

          </div>
        </div>
        <div className="flex bg-[#222222] p-1 rounded-lg">
          {(['left', 'center', 'right'] as const).map((align) =>
          <button
            key={align}
            onClick={() =>
            updateState({
              textAlign: align
            })
            }
            className={`flex-1 py-1.5 flex items-center justify-center rounded transition-colors ${state.textAlign === align ? 'bg-[#282828] text-[#F1F1F1] shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}>

              {align === 'left' ?
            <AlignLeft className="w-4 h-4" /> :
            align === 'center' ?
            <AlignCenter className="w-4 h-4" /> :

            <AlignRight className="w-4 h-4" />
            }
            </button>
          )}
        </div>
      </div>
    </div>);

}