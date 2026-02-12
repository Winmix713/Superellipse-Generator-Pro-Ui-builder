import React, { useEffect, useRef, Fragment } from 'react';
import { ContextMenuAction } from '../../types';
interface ContextMenuProps {
  x: number;
  y: number;
  actions: ContextMenuAction[];
  onClose: () => void;
}
export function ContextMenu({
  x,
  y,
  actions,
  onClose
}: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', keyHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', keyHandler);
    };
  }, [onClose]);
  // Ensure menu stays within viewport
  const menuStyle: React.CSSProperties = {
    position: 'fixed',
    left: Math.min(x, window.innerWidth - 200),
    top: Math.min(y, window.innerHeight - actions.length * 36 - 20),
    zIndex: 300
  };
  return <div ref={ref} style={menuStyle} className="w-48 bg-neutral-900/95 backdrop-blur-lg border border-neutral-700 rounded-lg shadow-2xl py-1 animate-fade-in">

      {actions.map((action, i) => <Fragment key={i}>
          {action.divider && <div className="h-px bg-neutral-800 my-1" />}
          <button onClick={() => {
        action.action();
        onClose();
      }} className={`w-full flex items-center justify-between px-3 py-1.5 text-xs transition-colors ${action.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'}`}>

            <div className="flex items-center gap-2.5">
              {action.icon && <span className="w-3.5 h-3.5 flex items-center justify-center">
                  {action.icon}
                </span>}
              <span>{action.label}</span>
            </div>
            {action.shortcut && <span className="text-[10px] text-neutral-600 font-mono">
                {action.shortcut}
              </span>}
          </button>
        </Fragment>)}
    </div>;
}