import { ShortcutConfig } from '../types/shortcuts';
export const SHORTCUT_CONFIG: ShortcutConfig = {
  // File operations
  'mod+s': {
    action: () => {},
    // Will be filled in hook
    allowInInput: true,
    description: 'Save local copy',
    category: 'file'
  },
  'mod+e': {
    action: () => {},
    allowInInput: true,
    description: 'Export SVG',
    category: 'file'
  },
  'mod+shift+e': {
    action: () => {},
    allowInInput: true,
    description: 'Export PNG 2x',
    category: 'file'
  },
  'mod+shift+c': {
    action: () => {},
    allowInInput: true,
    description: 'Copy CSS',
    category: 'file'
  },
  'mod+shift+s': {
    action: () => {},
    allowInInput: true,
    description: 'Copy SVG',
    category: 'file'
  },
  // Edit operations
  'mod+z': {
    action: () => {},
    allowInInput: true,
    description: 'Undo',
    category: 'edit'
  },
  'mod+shift+z': {
    action: () => {},
    allowInInput: true,
    description: 'Redo',
    category: 'edit'
  },
  'mod+d': {
    action: () => {},
    allowInInput: true,
    description: 'Duplicate',
    category: 'edit'
  },
  'mod+alt+c': {
    action: () => {},
    allowInInput: true,
    description: 'Copy properties',
    category: 'edit'
  },
  'mod+alt+v': {
    action: () => {},
    allowInInput: true,
    description: 'Paste properties',
    category: 'edit'
  },
  // View operations
  'mod+\\': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle all UI',
    category: 'view'
  },
  '?': {
    action: () => {},
    allowInInput: false,
    description: 'Show shortcuts',
    category: 'view'
  },
  'escape': {
    action: () => {},
    allowInInput: false,
    description: 'Close modals',
    category: 'view'
  },
  '1': {
    action: () => {},
    allowInInput: false,
    description: 'Switch to Design tab',
    category: 'view'
  },
  '2': {
    action: () => {},
    allowInInput: false,
    description: 'Switch to Glow tab',
    category: 'view'
  },
  '3': {
    action: () => {},
    allowInInput: false,
    description: 'Switch to FX tab',
    category: 'view'
  },
  '4': {
    action: () => {},
    allowInInput: false,
    description: 'Switch to Text tab',
    category: 'view'
  },
  // Transform operations
  'shift+h': {
    action: () => {},
    allowInInput: false,
    description: 'Flip horizontal',
    category: 'transform'
  },
  'shift+v': {
    action: () => {},
    allowInInput: false,
    description: 'Flip vertical',
    category: 'transform'
  },
  'r': {
    action: () => {},
    allowInInput: false,
    description: 'Reset rotation',
    category: 'transform'
  },
  'delete': {
    action: () => {},
    allowInInput: false,
    description: 'Reset position',
    category: 'transform'
  },
  'backspace': {
    action: () => {},
    allowInInput: false,
    description: 'Reset position',
    category: 'transform'
  },
  // Layer operations
  ']': {
    action: () => {},
    allowInInput: false,
    description: 'Bring to front',
    category: 'layer'
  },
  '[': {
    action: () => {},
    allowInInput: false,
    description: 'Send to back',
    category: 'layer'
  },
  'mod+shift+h': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle visibility',
    category: 'layer'
  },
  'mod+shift+l': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle lock',
    category: 'layer'
  },
  // Text formatting
  'mod+b': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle bold',
    category: 'text'
  },
  'mod+i': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle italic',
    category: 'text'
  },
  'mod+u': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle underline',
    category: 'text'
  },
  'mod+shift+x': {
    action: () => {},
    allowInInput: true,
    description: 'Toggle strikethrough',
    category: 'text'
  },
  // Arrow keys for nudging
  'arrowup': {
    action: () => {},
    allowInInput: false,
    description: 'Move up',
    category: 'transform'
  },
  'arrowdown': {
    action: () => {},
    allowInInput: false,
    description: 'Move down',
    category: 'transform'
  },
  'arrowleft': {
    action: () => {},
    allowInInput: false,
    description: 'Move left',
    category: 'transform'
  },
  'arrowright': {
    action: () => {},
    allowInInput: false,
    description: 'Move right',
    category: 'transform'
  },
  'shift+arrowup': {
    action: () => {},
    allowInInput: false,
    description: 'Move up (10px)',
    category: 'transform'
  },
  'shift+arrowdown': {
    action: () => {},
    allowInInput: false,
    description: 'Move down (10px)',
    category: 'transform'
  },
  'shift+arrowleft': {
    action: () => {},
    allowInInput: false,
    description: 'Move left (10px)',
    category: 'transform'
  },
  'shift+arrowright': {
    action: () => {},
    allowInInput: false,
    description: 'Move right (10px)',
    category: 'transform'
  }
};