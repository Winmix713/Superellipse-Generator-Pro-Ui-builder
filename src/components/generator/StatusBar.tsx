import React from 'react';
import { Settings, Activity, ShieldCheck, Zap } from 'lucide-react';
import { SuperellipseState } from '../../types';

interface StatusBarProps {
  state: SuperellipseState;
  version?: string;
}

/**
 * Status Bar (v8 Ultra)
 * Provides real-time information and system status.
 */
export function StatusBar({ state, version = "PRO v8 ULTRA" }: StatusBarProps) {
  // Calculate smoothing percentage
  const smoothing = Math.round(((state.exponent - 1) / 9) * 100);
  
  return (
    <footer className="h-6 w-full bg-black/60 backdrop-blur-xl border-t border-white/5 flex items-center justify-between px-4 text-[10px] text-neutral-500 fixed bottom-0 left-0 z-[100] select-none">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
          <span className="font-bold text-fuchsia-400 tracking-tighter">{version}</span>
        </div>
        
        <div className="h-3 w-px bg-white/10" />
        
        <div className="flex items-center gap-1.5 hover:text-neutral-300 transition-colors cursor-default">
          <ShieldCheck className="w-3 h-3 text-blue-400" />
          <span>System Encryption Active</span>
        </div>
        
        <div className="flex items-center gap-1.5 hover:text-neutral-300 transition-colors cursor-default">
          <Zap className="w-3 h-3 text-yellow-400" />
          <span>High Performance Mode</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 font-mono uppercase tracking-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-600">Size:</span>
            <span className="text-neutral-300">{state.width} × {state.height} px</span>
          </div>
          
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-600">Curve:</span>
            <span className="text-neutral-300">{smoothing}%</span>
          </div>
          
          <div className="flex items-center gap-1.5">
            <span className="text-neutral-600">Rot:</span>
            <span className="text-neutral-300">{state.rotation}°</span>
          </div>
        </div>
        
        <div className="h-3 w-px bg-white/10" />
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-neutral-500" />
            <span className="text-neutral-600">60 FPS</span>
          </div>
          <button className="hover:text-white transition-colors">
            <Settings className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
