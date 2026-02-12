import React, { useState, memo } from 'react';
import {
  Sparkles,
  Wand2,
  Type,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Circle,
  Square,
  Diamond,
  Smartphone,
  Plus,
  Trash2,
  Save,
  Hexagon,
  ChevronUp,
  ChevronDown,
  Palette,
  Search } from
'lucide-react';
import { Layer, SuperellipseState, Preset } from '../../types';
interface LayerPanelProps {
  layers: Layer[];
  state: SuperellipseState;
  onSelectLayer: (id: string) => void;
  onToggleVisibility: (id: string) => void;
  onReorderLayer: (id: string, direction: 'up' | 'down') => void;
  onUpdateLayerOpacity: (id: string, opacity: number) => void;
  updateState: (updates: Partial<SuperellipseState>) => void;
  presets: Preset[];
  savePreset: (name: string) => void;
  deletePreset: (id: string) => void;
  loadPreset: (preset: Preset) => void;
}
export const LayerPanel = memo(function LayerPanel({
  layers,
  state,
  onSelectLayer,
  onToggleVisibility,
  onReorderLayer,
  onUpdateLayerOpacity,
  updateState,
  presets,
  savePreset,
  deletePreset,
  loadPreset
}: LayerPanelProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  const [presetCategory, setPresetCategory] = useState<
    'shapes' | 'icons' | 'effects' | 'custom'>(
    'shapes');
  const [expandedLayer, setExpandedLayer] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLayers = layers.filter(layer =>
    layer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLayerIcon = (type: string) => {
    switch (type) {
      case 'glow':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'shape':
        return <Square className="w-3.5 h-3.5" />;
      case 'group':
        return <Wand2 className="w-3.5 h-3.5" />;
      case 'text':
        return <Type className="w-3.5 h-3.5" />;
      default:
        return <div className="w-3.5 h-3.5" />;
    }
  };
  const handleSavePreset = () => {
    if (newPresetName.trim()) {
      savePreset(newPresetName);
      setNewPresetName('');
      setIsSaving(false);
    }
  };
  const shapePresets = [
  {
    name: 'Circle',
    icon: <Circle className="w-5 h-5 text-blue-400" />,
    exponent: 2
  },
  {
    name: 'Squircle',
    icon: <Square className="w-5 h-5 text-fuchsia-400 rounded-md" />,
    exponent: 4
  },
  {
    name: 'Soft Sq',
    icon: <Square className="w-5 h-5 text-green-400 rounded-lg" />,
    exponent: 3
  },
  {
    name: 'Diamond',
    icon: <Diamond className="w-5 h-5 text-orange-400" />,
    exponent: 1
  },
  {
    name: 'Pill',
    icon: <div className="w-6 h-3 bg-blue-400 rounded-full" />,
    exponent: 2,
    width: 300,
    height: 100
  },
  {
    name: 'Blob',
    icon:
    <div className="w-5 h-5 bg-pink-400 rounded-[40%_60%_70%_30%/40%_50%_60%_50%]" />,

    exponent: 1.5
  }];

  const iconPresets = [
  {
    name: 'iOS Icon',
    icon: <Smartphone className="w-5 h-5 text-blue-400" />,
    exponent: 5
  },
  {
    name: 'Badge',
    icon: <Hexagon className="w-5 h-5 text-amber-400" />,
    exponent: 2.5,
    width: 120,
    height: 120
  },
  {
    name: 'Button',
    icon: <div className="w-7 h-3 bg-fuchsia-500 rounded-md" />,
    exponent: 4,
    width: 240,
    height: 60
  },
  {
    name: 'Avatar',
    icon: <Circle className="w-5 h-5 text-cyan-400" />,
    exponent: 2,
    width: 80,
    height: 80
  },
  {
    name: 'Card',
    icon: <Square className="w-6 h-4 text-violet-400 rounded" />,
    exponent: 4,
    width: 320,
    height: 200
  },
  {
    name: 'Tag',
    icon: <div className="w-5 h-3 bg-emerald-400 rounded-sm" />,
    exponent: 3,
    width: 100,
    height: 36
  }];

  const effectPresets = [
  {
    name: 'Glass',
    icon:
    <div className="w-5 h-5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-md" />,

    apply: () =>
    updateState({
      backdropBlur: 12,
      fillType: 'solid',
      solidColor: 'rgba(255, 255, 255, 0.1)',
      strokeWidth: 1,
      strokeColor: 'rgba(255, 255, 255, 0.3)',
      shadows: [
      {
        id: 'glass-shadow',
        enabled: true,
        color: 'rgba(0,0,0,0.1)',
        blur: 20,
        offsetX: 0,
        offsetY: 10,
        spread: 0,
        inset: false
      }]

    })
  },
  {
    name: 'Frosted',
    icon: <div className="w-5 h-5 bg-white/10 backdrop-blur-md rounded-md" />,
    apply: () =>
    updateState({
      backdropBlur: 24,
      fillType: 'solid',
      solidColor: 'rgba(255, 255, 255, 0.05)',
      noiseOpacity: 0.15,
      strokeWidth: 0
    })
  },
  {
    name: 'Neon',
    icon:
    <div className="w-5 h-5 border-2 border-fuchsia-500 rounded-md shadow-[0_0_10px_#d946ef]" />,

    apply: () =>
    updateState({
      fillType: 'solid',
      solidColor: 'transparent',
      strokeWidth: 2,
      strokeColor: '#d946ef',
      glowEnabled: true,
      glowIntensity: 1.5,
      glowLayers: [
      {
        id: 'neon1',
        blur: 5,
        opacity: 0.8,
        scale: 1,
        enabled: true
      },
      {
        id: 'neon2',
        blur: 15,
        opacity: 0.5,
        scale: 1,
        enabled: true
      }]

    })
  },
  {
    name: 'Hologram',
    icon:
    <div className="w-5 h-5 bg-gradient-to-br from-cyan-400/30 to-fuchsia-400/30 rounded-md" />,

    apply: () =>
    updateState({
      fillType: 'linear',
      gradientAngle: 135,
      gradientStops: [
      {
        id: 'h1',
        color: 'rgba(34, 211, 238, 0.4)',
        position: 0
      },
      {
        id: 'h2',
        color: 'rgba(232, 121, 249, 0.4)',
        position: 100
      }],

      backdropBlur: 4,
      filterHueRotate: 45
    })
  },
  {
    name: 'Clay',
    icon:
    <div className="w-5 h-5 bg-blue-400 rounded-md shadow-[inset_2px_2px_4px_rgba(255,255,255,0.5),inset_-2px_-2px_4px_rgba(0,0,0,0.2)]" />,

    apply: () =>
    updateState({
      fillType: 'solid',
      solidColor: '#60a5fa',
      shadows: [
      {
        id: 'clay1',
        enabled: true,
        color: 'rgba(255,255,255,0.5)',
        blur: 16,
        offsetX: 8,
        offsetY: 8,
        spread: 0,
        inset: true
      },
      {
        id: 'clay2',
        enabled: true,
        color: 'rgba(0,0,0,0.2)',
        blur: 16,
        offsetX: -8,
        offsetY: -8,
        spread: 0,
        inset: true
      },
      {
        id: 'clay3',
        enabled: true,
        color: 'rgba(0,0,0,0.3)',
        blur: 20,
        offsetX: 10,
        offsetY: 10,
        spread: -5,
        inset: false
      }]

    })
  },
  {
    name: 'Outline',
    icon: <div className="w-5 h-5 border border-white rounded-md" />,
    apply: () =>
    updateState({
      fillType: 'solid',
      solidColor: 'transparent',
      strokeWidth: 1.5,
      strokeColor: '#ffffff',
      shadows: []
    })
  }];

  const activePresets =
  presetCategory === 'shapes' ?
  shapePresets :
  presetCategory === 'icons' ?
  iconPresets :
  presetCategory === 'effects' ?
  effectPresets :
  [];
  return (
    <div className="w-[240px] bg-[#141414] border-r border-[#282828] flex flex-col h-full animate-fade-in shadow-xl">
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Search Bar */}
        <div className="px-3 pt-4 pb-2">
          <div className="relative group">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500 group-focus-within:text-fuchsia-500 transition-colors" />
            <input
              type="text"
              placeholder="Search layers & presets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/40 border border-white/5 focus:border-fuchsia-500/50 rounded-lg pl-8 pr-3 py-1.5 text-[11px] text-neutral-200 outline-none transition-all placeholder:text-neutral-600"
            />
          </div>
        </div>

        <div className="h-8 flex items-center px-4 text-[10px] font-bold text-neutral-500 uppercase tracking-widest select-none mt-2">
          Layers
        </div>
        <div className="overflow-y-auto px-2 space-y-0.5 custom-scroll">
          {filteredLayers.map((layer, idx) =>
          <div key={layer.id}>
              <div
              className={`flex items-center justify-between px-2 py-2 rounded-xl transition-colors group select-none ${layer.active ? 'bg-[#222222] text-[#F1F1F1] border border-[#282828]' : 'text-[#7B7B7B] hover:bg-[#222222] hover:text-[#F1F1F1] border border-transparent'}`}>

                <button
                onClick={() => {
                  onSelectLayer(layer.id);
                  setExpandedLayer(
                    expandedLayer === layer.id ? null : layer.id
                  );
                }}
                className="flex items-center gap-2 flex-1 text-left"
                aria-label={`Select layer ${layer.name}`}>

                  {getLayerIcon(layer.type)}
                  <span className="text-xs font-medium truncate">
                    {layer.name}
                  </span>
                </button>
                <div
                className={`flex items-center gap-0.5 ${layer.active ? 'text-[#F1F1F1]/70' : 'opacity-0 group-hover:opacity-60'}`}>

                  <button
                  onClick={() => onReorderLayer(layer.id, 'up')}
                  disabled={idx === 0}
                  className="p-0.5 rounded hover:bg-white/10 disabled:opacity-20">

                    <ChevronUp className="w-2.5 h-2.5" />
                  </button>
                  <button
                  onClick={() => onReorderLayer(layer.id, 'down')}
                  disabled={idx === layers.length - 1}
                  className="p-0.5 rounded hover:bg-white/10 disabled:opacity-20">

                    <ChevronDown className="w-2.5 h-2.5" />
                  </button>
                  <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleVisibility(layer.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.stopPropagation();
                      onToggleVisibility(layer.id);
                    }
                  }}
                  className="p-0.5"
                  aria-label={`Toggle visibility for ${layer.name}`}>

                    {layer.visible ?
                  <Eye className="w-3 h-3" /> :

                  <EyeOff className="w-3 h-3 opacity-50" />
                  }
                  </div>
                </div>
              </div>
              {/* Expanded: Opacity slider */}
              {expandedLayer === layer.id &&
            <div className="px-3 py-2 bg-[#222222] rounded-b-xl mx-1 mb-0.5 border border-t-0 border-[#282828]">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-[#7B7B7B]">Opacity</span>
                    <span className="text-[#F1F1F1] font-mono">
                      {Math.round(layer.opacity * 100)}%
                    </span>
                  </div>
                  <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={layer.opacity}
                onChange={(e) =>
                onUpdateLayerOpacity(layer.id, Number(e.target.value))
                }
                className="w-full h-1 bg-[#282828] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow" />

                </div>
            }
            </div>
          )}
        </div>
        <div className="h-8 flex items-center px-4 text-[10px] text-[#727272] select-none mt-2">
          {layers.filter((l) => l.visible).length}/{layers.length} visible
        </div>
      </div>

      <div className="p-4 border-t border-[#1E1E1E] flex flex-col gap-3 overflow-y-auto max-h-[55%] custom-scroll">
        <div className="flex items-center justify-between">
          <div className="text-[11px] font-semibold text-[#737373] tracking-wider select-none">
            PRESETS
          </div>
          <button
            onClick={() => setIsSaving(!isSaving)}
            className="text-[#7B7B7B] hover:text-[#F1F1F1] transition-colors"
            title="Save preset">

            <Plus className="w-4 h-4" />
          </button>
        </div>

        {isSaving &&
        <div className="flex gap-2">
            <input
            type="text"
            value={newPresetName}
            onChange={(e) => setNewPresetName(e.target.value)}
            placeholder="Preset Name"
            className="bg-[#191919] border border-[#282828] rounded px-2 py-1 text-xs text-[#F1F1F1] flex-1 focus:outline-none focus:border-[#7B7B7B]"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleSavePreset()} />


            <button
            onClick={handleSavePreset}
            className="bg-[#282828] hover:bg-[#333333] text-white p-1 rounded transition-colors">

              <Save className="w-3.5 h-3.5" />
            </button>
          </div>
        }

        <div className="flex bg-[#222222] p-0.5 rounded-lg">
          {(['shapes', 'icons', 'effects', 'custom'] as const).map((cat) =>
          <button
            key={cat}
            onClick={() => setPresetCategory(cat)}
            className={`flex-1 py-1 text-[10px] font-medium rounded capitalize transition-colors ${presetCategory === cat ? 'bg-[#282828] text-white shadow-sm' : 'text-[#7B7B7B] hover:text-[#F1F1F1]'}`}>

              {cat === 'effects' ?
            <Palette className="w-3 h-3 mx-auto" /> :

            cat
            }
            </button>
          )}
        </div>

        {presetCategory !== 'custom' &&
        <div className="grid grid-cols-2 gap-2">
            {activePresets.
          filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase())).
          map((preset) =>
          <button
            key={preset.name}
            onClick={() => {
              if ('apply' in preset) {
                ;(preset as any).apply();
              } else {
                updateState({
                  exponent: (preset as any).exponent,
                  ...((preset as any).width ?
                  {
                    width: (preset as any).width,
                    height: (preset as any).height
                  } :
                  {
                    width: 200,
                    height: 200
                  })
                });
              }
            }}
            className="flex flex-col items-start gap-2 p-2.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-200 group text-left relative overflow-hidden">

                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/40 shadow-inner group-hover:scale-110 transition-transform">
                  {preset.icon}
                </div>
                <div>
                  <span className="text-[10px] text-neutral-300 font-semibold truncate block">
                    {preset.name}
                  </span>
                  {'exponent' in preset &&
                <span className="text-[8px] text-neutral-500 font-mono">
                      n = {(preset as any).exponent.toFixed(1)}
                    </span>
                }
                </div>
                <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
          )}
          </div>
        }

        {presetCategory === 'custom' && (
        presets.length === 0 ?
        <p className="text-[10px] text-[#727272] text-center py-4">
              No saved presets yet.
              <br />
              Click + to save one.
            </p> :

        <div className="flex flex-col gap-2">
              {presets.map((preset) =>
          <div
            key={preset.id}
            className="group relative rounded-xl overflow-hidden border border-[#282828] bg-[#222222] hover:border-[#333333] transition-colors">

                  <button
              onClick={() => loadPreset(preset)}
              className="w-full text-left">

                    {preset.thumbnail ?
              <div className="w-full h-16 bg-[#191919] flex items-center justify-center overflow-hidden">
                        <img
                  src={preset.thumbnail}
                  alt={preset.name}
                  className="w-full h-full object-contain p-2 opacity-80 group-hover:opacity-100 transition-opacity" />

                      </div> :

              <div className="w-full h-16 bg-[#191919] flex items-center justify-center">
                        <Square className="w-6 h-6 text-[#7B7B7B]" />
                      </div>
              }
                    <div className="px-2 py-1.5 bg-[#222222] backdrop-blur-sm border-t border-[#282828]">
                      <span className="text-[10px] text-[#F1F1F1] font-medium truncate block">
                        {preset.name}
                      </span>
                    </div>
                  </button>
                  <button
              onClick={() => deletePreset(preset.id)}
              className="absolute top-1 right-1 p-1 rounded bg-black/50 text-white/50 hover:text-red-400 hover:bg-black/80 opacity-0 group-hover:opacity-100 transition-all">

                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
          )}
            </div>)
        }
      </div>
    </div>);

});
