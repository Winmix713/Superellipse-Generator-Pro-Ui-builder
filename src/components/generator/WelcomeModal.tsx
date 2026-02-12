import React, { useState } from 'react';
import { Layers, Sparkles, Download, Keyboard, Wand2, X, ChevronRight } from 'lucide-react';
interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const features = [{
  icon: <Layers className="w-5 h-5 text-fuchsia-400" />,
  title: 'Shape Design',
  desc: 'Create perfect superellipses with per-corner curvature control and multi-stop gradients.'
}, {
  icon: <Sparkles className="w-5 h-5 text-purple-400" />,
  title: 'Atmospheric Glow',
  desc: 'Add dynamic OKLCH-based glow layers with blur, opacity, and scale controls.'
}, {
  icon: <Wand2 className="w-5 h-5 text-blue-400" />,
  title: 'Effects & Animation',
  desc: 'Apply shadows, blur, noise textures, strokes, and live animation previews.'
}, {
  icon: <Download className="w-5 h-5 text-green-400" />,
  title: 'Export Anywhere',
  desc: 'Download as SVG, PNG (1x-4x), or copy CSS/SVG code to clipboard.'
}, {
  icon: <Keyboard className="w-5 h-5 text-amber-400" />,
  title: 'Pro Shortcuts',
  desc: 'Press ? anytime to see all keyboard shortcuts. Arrow keys nudge, 1-4 switch tabs.'
}];
export function WelcomeModal({
  isOpen,
  onClose
}: WelcomeModalProps) {
  const [step, setStep] = useState(0);
  if (!isOpen) return null;
  const isLastStep = step === features.length - 1;
  return <div className="fixed inset-0 z-[150] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl w-[440px] overflow-hidden">
        {/* Header */}
        <div className="relative px-8 pt-8 pb-4">
          <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded hover:bg-neutral-800 text-neutral-500 hover:text-white transition-colors">

            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Layers className="text-white w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Superellipse Generator
              </h2>
              <p className="text-[11px] text-neutral-500 uppercase tracking-widest font-mono">
                PRO v8 — Ultra Design Engine
              </p>
            </div>
          </div>
        </div>

        {/* Feature Card */}
        <div className="px-8 pb-4">
          <div className="bg-neutral-800/50 border border-neutral-700/50 rounded-xl p-5 min-h-[120px] flex flex-col gap-3">
            <div className="flex items-center gap-3">
              {features[step].icon}
              <h3 className="text-sm font-semibold text-white">
                {features[step].title}
              </h3>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              {features[step].desc}
            </p>
          </div>
        </div>

        {/* Progress & Actions */}
        <div className="px-8 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {features.map((_, i) => <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i === step ? 'bg-fuchsia-400' : 'bg-neutral-700'}`} />)}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white transition-colors">

              Skip
            </button>
            <button onClick={() => {
            if (isLastStep) onClose();else setStep((s) => s + 1);
          }} className="flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-4 py-1.5 rounded-lg text-xs font-medium transition-colors">

              {isLastStep ? 'Get Started' : 'Next'}
              {!isLastStep && <ChevronRight className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </div>
    </div>;
}
