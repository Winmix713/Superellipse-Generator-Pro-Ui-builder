import React from 'react';
import { Palette, Sparkles, Wand2, X, Check } from 'lucide-react';
import { SuperellipseState } from '../../types';

interface QuickStyleModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: SuperellipseState;
  updateState: (updates: Partial<SuperellipseState>) => void;
}

const QUICK_FILLS = [
  { id: 'neon-blue', name: 'Neon Blue', color: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', stops: [{id: '1', color: '#00f2fe', position: 0}, {id: '2', color: '#4facfe', position: 100}] },
  { id: 'cyber-purple', name: 'Cyber Purple', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', stops: [{id: '1', color: '#667eea', position: 0}, {id: '2', color: '#764ba2', position: 100}] },
  { id: 'sunset-orange', name: 'Sunset', color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)', stops: [{id: '1', color: '#ff9a9e', position: 0}, {id: '2', color: '#fecfef', position: 100}] },
  { id: 'emerald-glass', name: 'Emerald', color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', stops: [{id: '1', color: '#11998e', position: 0}, {id: '2', color: '#38ef7d', position: 100}] },
  { id: 'gold-lux', name: 'Gold Lux', color: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', stops: [{id: '1', color: '#f6d365', position: 0}, {id: '2', color: '#fda085', position: 100}] },
  { id: 'midnight', name: 'Midnight', color: 'linear-gradient(135deg, #232526 0%, #414345 100%)', stops: [{id: '1', color: '#232526', position: 0}, {id: '2', color: '#414345', position: 100}] },
];

const QUICK_EFFECTS = [
  { name: 'Glass', apply: (update: any) => update({ backdropBlur: 12, fillType: 'solid', solidColor: 'rgba(255, 255, 255, 0.1)', strokeWidth: 1, strokeColor: 'rgba(255, 255, 255, 0.3)' }) },
  { name: 'Soft Shadow', apply: (update: any) => update({ shadows: [{ id: 's1', enabled: true, color: 'rgba(0,0,0,0.3)', blur: 40, offsetX: 0, offsetY: 20, spread: 0, inset: false }] }) },
  { name: 'Inner Glow', apply: (update: any) => update({ shadows: [{ id: 's1', enabled: true, color: 'rgba(255,255,255,0.4)', blur: 20, offsetX: 0, offsetY: 0, spread: 0, inset: true }] }) },
];

/**
 * QuickStyleModal (v8 Ultra)
 * A "Dockbar Modal" for rapid styling access.
 */
export function QuickStyleModal({ isOpen, onClose, state, updateState }: QuickStyleModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[200] w-[400px] animate-fade-in">
      <div className="glass-card bg-black/80 backdrop-blur-3xl border border-white/10 shadow-2xl p-6 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 text-neutral-500 hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-lg bg-fuchsia-600 flex items-center justify-center shadow-lg shadow-fuchsia-900/20">
            <Palette className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">Quick Styles</h2>
            <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-mono">Ultra Performance Presets</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Quick Fills */}
          <section>
            <h3 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> Rapid Fills
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {QUICK_FILLS.map((fill) => (
                <button
                  key={fill.id}
                  onClick={() => updateState({ fillType: 'linear', gradientStops: fill.stops as any, gradientAngle: 135 })}
                  className="group flex flex-col items-center gap-2 p-2 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10 transition-all"
                >
                  <div 
                    className="w-full h-10 rounded-lg shadow-inner group-hover:scale-105 transition-transform" 
                    style={{ background: fill.color }}
                  />
                  <span className="text-[10px] text-neutral-400 font-medium">{fill.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Quick Effects */}
          <section>
            <h3 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Wand2 className="w-3 h-3" /> Instant FX
            </h3>
            <div className="flex flex-wrap gap-2">
              {QUICK_EFFECTS.map((effect) => (
                <button
                  key={effect.name}
                  onClick={() => effect.apply(updateState)}
                  className="px-3 py-2 rounded-lg bg-white/5 border border-white/5 hover:bg-fuchsia-600 hover:text-white text-[11px] text-neutral-300 font-medium transition-all"
                >
                  {effect.name}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 flex justify-between items-center px-2 py-2 bg-black/40 rounded-lg border border-white/5">
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-500 animate-pulse" />
             <span className="text-[9px] text-neutral-500 font-mono">READY TO DEPLOY</span>
          </div>
          <button 
            onClick={onClose}
            className="flex items-center gap-1.5 text-[10px] font-bold text-fuchsia-400 hover:text-white transition-colors"
          >
            DONE <Check className="w-3 h-3" />
          </button>
        </div>
      </div>
      
      {/* Connector triangle */}
      <div className="w-4 h-4 bg-black/80 rotate-45 border-r border-b border-white/10 absolute -bottom-2 left-1/2 -translate-x-1/2 z-[-1]" />
    </div>
  );
}
