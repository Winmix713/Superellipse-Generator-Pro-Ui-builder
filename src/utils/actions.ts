import React from 'react';
import { Download, Clipboard, Copy, RotateCcw, Trash2 } from 'lucide-react';
import { ContextMenuAction } from '../types';

interface ActionDependencies {
  copySVG: () => void;
  exportCSS: () => void;
  exportSVG: () => void;
  exportPNG: (scale?: number) => void;
  duplicateAsPreset: () => void;
  flipHorizontal: () => void;
  flipVertical: () => void;
  resetPosition: () => void;
  resetState: () => void;
}

const icon = (component: React.ElementType) =>
React.createElement(component, { className: 'w-3.5 h-3.5' });

/**
 * Create context menu actions with proper icons and shortcuts
 */
export function createContextMenuActions(
deps: ActionDependencies)
: ContextMenuAction[] {
  return [
  {
    label: 'Copy SVG',
    shortcut: '⌘⇧S',
    icon: icon(Clipboard),
    action: deps.copySVG
  },
  {
    label: 'Copy CSS',
    shortcut: '⌘⇧C',
    icon: icon(Copy),
    action: deps.exportCSS
  },
  {
    label: 'Export SVG',
    shortcut: '⌘E',
    icon: icon(Download),
    action: deps.exportSVG
  },
  {
    label: 'Export PNG 2x',
    shortcut: '⌘⇧E',
    icon: icon(Download),
    action: () => deps.exportPNG(2)
  },
  {
    label: 'Duplicate',
    shortcut: '⌘D',
    icon: icon(Copy),
    action: deps.duplicateAsPreset,
    divider: true
  },
  {
    label: 'Flip Horizontal',
    shortcut: '⇧H',
    action: deps.flipHorizontal
  },
  {
    label: 'Flip Vertical',
    shortcut: '⇧V',
    action: deps.flipVertical
  },
  {
    label: 'Reset Position',
    icon: icon(RotateCcw),
    action: deps.resetPosition,
    divider: true
  },
  {
    label: 'Reset All',
    icon: icon(Trash2),
    action: deps.resetState,
    danger: true,
    divider: true
  }];

}

/**
 * Group actions by category for better organization
 */
export const ACTION_CATEGORIES = {
  COPY: ['Copy SVG', 'Copy CSS', 'Copy Properties'],
  EXPORT: ['Export SVG', 'Export PNG', 'Export CSS', 'Save Local'],
  EDIT: ['Undo', 'Redo', 'Duplicate', 'Paste Properties'],
  TRANSFORM: ['Flip Horizontal', 'Flip Vertical', 'Rotate', 'Reset Position'],
  LAYER: ['Bring to Front', 'Send to Back', 'Toggle Visibility', 'Toggle Lock'],
  VIEW: ['Toggle Panels', 'Toggle Code Preview', 'Show Shortcuts']
} as const;