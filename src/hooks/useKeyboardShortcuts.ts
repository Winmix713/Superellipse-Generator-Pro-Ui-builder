import { useEffect, useMemo } from 'react';
import { isInputElement } from '../utils/keyboard';
import { KeyboardShortcut } from '../types/shortcuts';
interface ShortcutHandlers {
  // File operations
  onExportSVG: () => void;
  onExportPNG: (scale?: number) => void;
  onExportCSS: () => void;
  onCopySVG: () => void;
  onSaveLocal: () => void;

  // Edit operations
  onUndo: () => void;
  onRedo: () => void;
  onDuplicate: () => void;
  onCopyProperties: () => void;
  onPasteProperties: () => void;

  // Transform operations
  onFlipH: () => void;
  onFlipV: () => void;
  onResetRotation: () => void;
  onResetPosition: () => void;
  onNudge: (direction: 'up' | 'down' | 'left' | 'right', amount?: number) => void;

  // Layer operations
  onBringToFront: () => void;
  onSendToBack: () => void;
  onToggleVisibility: () => void;
  onToggleLock: () => void;

  // Text formatting
  onToggleBold: () => void;
  onToggleItalic: () => void;
  onToggleUnderline: () => void;
  onToggleStrikethrough: () => void;

  // View operations
  onToggleAllUI: () => void;
  onToggleShortcuts: () => void;
  onSwitchTab: (tab: string) => void;
  onCloseModals: () => void;
}
interface UseKeyboardShortcutsProps extends ShortcutHandlers {
  isShortcutsOpen: boolean;
  isContextMenuOpen: boolean;
}

/**
 * Hook that manages all keyboard shortcuts for the application
 */
export function useKeyboardShortcuts(props: UseKeyboardShortcutsProps) {
  const shortcuts = useMemo<KeyboardShortcut[]>(() => [
  // File operations (work in inputs)
  {
    key: 'mod+e',
    action: props.onExportSVG,
    allowInInput: true,
    description: 'Export SVG',
    category: 'file'
  }, {
    key: 'mod+shift+e',
    action: () => props.onExportPNG(2),
    allowInInput: true,
    description: 'Export PNG 2x',
    category: 'file'
  }, {
    key: 'mod+shift+c',
    action: props.onExportCSS,
    allowInInput: true,
    description: 'Copy CSS',
    category: 'file'
  }, {
    key: 'mod+shift+s',
    action: props.onCopySVG,
    allowInInput: true,
    description: 'Copy SVG',
    category: 'file'
  }, {
    key: 'mod+s',
    action: props.onSaveLocal,
    allowInInput: true,
    description: 'Save local copy',
    category: 'file'
  },
  // Edit operations (work in inputs)
  {
    key: 'mod+z',
    action: props.onUndo,
    allowInInput: true,
    description: 'Undo',
    category: 'edit'
  }, {
    key: 'mod+shift+z',
    action: props.onRedo,
    allowInInput: true,
    description: 'Redo',
    category: 'edit'
  }, {
    key: 'mod+d',
    action: props.onDuplicate,
    allowInInput: true,
    description: 'Duplicate',
    category: 'edit'
  }, {
    key: 'mod+alt+c',
    action: props.onCopyProperties,
    allowInInput: true,
    description: 'Copy properties',
    category: 'edit'
  }, {
    key: 'mod+alt+v',
    action: props.onPasteProperties,
    allowInInput: true,
    description: 'Paste properties',
    category: 'edit'
  },
  // Text formatting (work in inputs)
  {
    key: 'mod+b',
    action: props.onToggleBold,
    allowInInput: true,
    description: 'Toggle bold',
    category: 'text'
  }, {
    key: 'mod+i',
    action: props.onToggleItalic,
    allowInInput: true,
    description: 'Toggle italic',
    category: 'text'
  }, {
    key: 'mod+u',
    action: props.onToggleUnderline,
    allowInInput: true,
    description: 'Toggle underline',
    category: 'text'
  }, {
    key: 'mod+shift+x',
    action: props.onToggleStrikethrough,
    allowInInput: true,
    description: 'Toggle strikethrough',
    category: 'text'
  },
  // Layer operations (work in inputs)
  {
    key: 'mod+shift+h',
    action: props.onToggleVisibility,
    allowInInput: true,
    description: 'Toggle visibility',
    category: 'layer'
  }, {
    key: 'mod+shift+l',
    action: props.onToggleLock,
    allowInInput: true,
    description: 'Toggle lock',
    category: 'layer'
  },
  // View operations
  {
    key: 'mod+\\',
    action: props.onToggleAllUI,
    allowInInput: true,
    description: 'Toggle all UI',
    category: 'view'
  }, {
    key: '?',
    action: props.onToggleShortcuts,
    allowInInput: false,
    description: 'Show shortcuts',
    category: 'view'
  }, {
    key: 'escape',
    action: props.onCloseModals,
    allowInInput: false,
    description: 'Close modals',
    category: 'view'
  },
  // Tab switching (don't work in inputs)
  {
    key: '1',
    action: () => props.onSwitchTab('DESIGN'),
    allowInInput: false,
    description: 'Switch to Design tab',
    category: 'view'
  }, {
    key: '2',
    action: () => props.onSwitchTab('GLOW'),
    allowInInput: false,
    description: 'Switch to Glow tab',
    category: 'view'
  }, {
    key: '3',
    action: () => props.onSwitchTab('FX'),
    allowInInput: false,
    description: 'Switch to FX tab',
    category: 'view'
  }, {
    key: '4',
    action: () => props.onSwitchTab('TEXT'),
    allowInInput: false,
    description: 'Switch to Text tab',
    category: 'view'
  },
  // Transform operations (don't work in inputs)
  {
    key: 'shift+h',
    action: props.onFlipH,
    allowInInput: false,
    description: 'Flip horizontal',
    category: 'transform'
  }, {
    key: 'shift+v',
    action: props.onFlipV,
    allowInInput: false,
    description: 'Flip vertical',
    category: 'transform'
  }, {
    key: 'r',
    action: props.onResetRotation,
    allowInInput: false,
    description: 'Reset rotation',
    category: 'transform'
  }, {
    key: 'delete',
    action: props.onResetPosition,
    allowInInput: false,
    description: 'Reset position',
    category: 'transform'
  }, {
    key: 'backspace',
    action: props.onResetPosition,
    allowInInput: false,
    description: 'Reset position',
    category: 'transform'
  },
  // Layer reordering (don't work in inputs)
  {
    key: ']',
    action: props.onBringToFront,
    allowInInput: false,
    description: 'Bring to front',
    category: 'layer'
  }, {
    key: '[',
    action: props.onSendToBack,
    allowInInput: false,
    description: 'Send to back',
    category: 'layer'
  },
  // Arrow key nudging (don't work in inputs)
  {
    key: 'arrowup',
    action: () => props.onNudge('up', 1),
    allowInInput: false,
    description: 'Move up',
    category: 'transform'
  }, {
    key: 'arrowdown',
    action: () => props.onNudge('down', 1),
    allowInInput: false,
    description: 'Move down',
    category: 'transform'
  }, {
    key: 'arrowleft',
    action: () => props.onNudge('left', 1),
    allowInInput: false,
    description: 'Move left',
    category: 'transform'
  }, {
    key: 'arrowright',
    action: () => props.onNudge('right', 1),
    allowInInput: false,
    description: 'Move right',
    category: 'transform'
  }, {
    key: 'shift+arrowup',
    action: () => props.onNudge('up', 10),
    allowInInput: false,
    description: 'Move up (10px)',
    category: 'transform'
  }, {
    key: 'shift+arrowdown',
    action: () => props.onNudge('down', 10),
    allowInInput: false,
    description: 'Move down (10px)',
    category: 'transform'
  }, {
    key: 'shift+arrowleft',
    action: () => props.onNudge('left', 10),
    allowInInput: false,
    description: 'Move left (10px)',
    category: 'transform'
  }, {
    key: 'shift+arrowright',
    action: () => props.onNudge('right', 10),
    allowInInput: false,
    description: 'Move right (10px)',
    category: 'transform'
  }], [props.onExportSVG, props.onExportPNG, props.onExportCSS, props.onCopySVG, props.onSaveLocal, props.onUndo, props.onRedo, props.onDuplicate, props.onCopyProperties, props.onPasteProperties, props.onToggleBold, props.onToggleItalic, props.onToggleUnderline, props.onToggleStrikethrough, props.onToggleVisibility, props.onToggleLock, props.onToggleAllUI, props.onToggleShortcuts, props.onSwitchTab, props.onFlipH, props.onFlipV, props.onResetRotation, props.onResetPosition, props.onBringToFront, props.onSendToBack, props.onNudge, props.onCloseModals]);
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      const inInput = isInputElement(target);

      // Build key combination string
      const mod = e.metaKey || e.ctrlKey;
      const parts: string[] = [];
      if (mod) parts.push('mod');
      if (e.shiftKey && !mod) parts.push('shift');
      if (e.altKey) parts.push('alt');
      const key = e.key.toLowerCase();

      // Handle special shift combinations
      if (e.shiftKey && mod && /^[a-z]$/i.test(e.key)) {
        parts.push(e.key.toLowerCase());
      } else {
        parts.push(key);
      }
      const keyCombo = parts.join('+');

      // Find matching shortcut
      const shortcut = shortcuts.find((s) => s.key === keyCombo);
      if (shortcut) {
        // Check if shortcut is allowed in current context
        if (inInput && !shortcut.allowInInput) {
          return;
        }
        e.preventDefault();
        shortcut.action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
  return shortcuts;
}