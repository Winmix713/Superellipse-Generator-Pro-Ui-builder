import React, { Fragment } from 'react';
import { X } from 'lucide-react';
interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const shortcuts = [{
  category: 'General',
  items: [{
    keys: ['Ctrl', 'Z'],
    desc: 'Undo'
  }, {
    keys: ['Ctrl', 'Shift', 'Z'],
    desc: 'Redo'
  }, {
    keys: ['Ctrl', 'D'],
    desc: 'Duplicate as preset'
  }, {
    keys: ['?'],
    desc: 'Toggle shortcuts'
  }, {
    keys: ['Escape'],
    desc: 'Close modal'
  }]
}, {
  category: 'Export',
  items: [{
    keys: ['Ctrl', 'E'],
    desc: 'Export SVG'
  }, {
    keys: ['Ctrl', 'Shift', 'E'],
    desc: 'Export PNG 2x'
  }, {
    keys: ['Ctrl', 'Shift', 'C'],
    desc: 'Copy CSS'
  }, {
    keys: ['Right-click'],
    desc: 'Context menu'
  }]
}, {
  category: 'Canvas',
  items: [{
    keys: ['Scroll'],
    desc: 'Pan canvas'
  }, {
    keys: ['Ctrl', 'Scroll'],
    desc: 'Zoom in/out'
  }, {
    keys: ['Space', 'Drag'],
    desc: 'Pan canvas'
  }, {
    keys: ['Ctrl', '0'],
    desc: 'Reset zoom'
  }, {
    keys: ['Click', 'Drag'],
    desc: 'Move shape'
  }]
}, {
  category: 'Shape',
  items: [{
    keys: ['↑ ↓ ← →'],
    desc: 'Nudge 1px'
  }, {
    keys: ['Shift', '↑ ↓ ← →'],
    desc: 'Nudge 10px'
  }, {
    keys: ['R'],
    desc: 'Reset rotation'
  }, {
    keys: ['Delete'],
    desc: 'Reset position'
  }]
}, {
  category: 'Tabs',
  items: [{
    keys: ['1'],
    desc: 'Design tab'
  }, {
    keys: ['2'],
    desc: 'Glow tab'
  }, {
    keys: ['3'],
    desc: 'FX tab'
  }, {
    keys: ['4'],
    desc: 'Text tab'
  }]
}];
export function ShortcutsModal({
  isOpen,
  onClose
}: ShortcutsModalProps) {
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-neutral-900 border border-neutral-700 rounded-2xl shadow-2xl w-[560px] max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800">
          <div>
            <h2 className="text-sm font-semibold text-neutral-200">
              Keyboard Shortcuts
            </h2>
            <p className="text-[10px] text-neutral-500 mt-0.5">
              Press ? to toggle this panel
            </p>
          </div>
          <button onClick={onClose} className="p-1 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors">

            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[60vh] custom-scroll">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            {shortcuts.map((group) => <div key={group.category}>
                <h3 className="text-[10px] font-semibold text-fuchsia-400 uppercase tracking-wider mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-col gap-2">
                  {group.items.map((item, i) => <div key={i} className="flex items-center justify-between">
                      <span className="text-[11px] text-neutral-400">
                        {item.desc}
                      </span>
                      <div className="flex items-center gap-1">
                        {item.keys.map((key, j) => <Fragment key={j}>
                            {j > 0 && <span className="text-[9px] text-neutral-600">
                                +
                              </span>}
                            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-neutral-800 border border-neutral-700 rounded text-neutral-300 min-w-[20px] text-center">
                              {key}
                            </kbd>
                          </Fragment>)}
                      </div>
                    </div>)}
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </div>;
}