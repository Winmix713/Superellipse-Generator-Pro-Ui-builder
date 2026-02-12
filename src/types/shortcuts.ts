export type ModifierKey = 'mod' | 'shift' | 'alt' | 'ctrl';
export type KeyCombo = string;
export interface KeyboardShortcut {
  key: KeyCombo;
  action: () => void;
  allowInInput?: boolean;
  description: string;
  category?: 'file' | 'edit' | 'view' | 'transform' | 'layer' | 'text';
}
export interface ShortcutConfig {
  [key: string]: Omit<KeyboardShortcut, 'key'>;
}
export interface PanelState {
  left: boolean;
  right: boolean;
  codePreview: boolean;
}
export interface ContextMenuPosition {
  x: number;
  y: number;
}