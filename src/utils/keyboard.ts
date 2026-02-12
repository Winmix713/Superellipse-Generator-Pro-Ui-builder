/**
 * Check if the event target is an input element
 */
export function isInputElement(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  return tagName === 'INPUT' || tagName === 'TEXTAREA' || target.isContentEditable;
}

/**
 * Get key combination string from keyboard event
 * Examples: 'mod+z', 'shift+h', 'mod+shift+e'
 */
export function getKeyCombo(e: KeyboardEvent): string {
  const parts: string[] = [];
  const mod = e.metaKey || e.ctrlKey;
  if (mod) parts.push('mod');
  if (e.shiftKey && !mod) parts.push('shift');
  if (e.altKey) parts.push('alt');

  // Handle special cases for shifted keys
  const key = e.key.toLowerCase();

  // For shift+letter combinations when mod is present
  if (e.shiftKey && mod && /^[a-z]$/i.test(e.key)) {
    parts.push(e.key.toUpperCase());
  } else {
    parts.push(key);
  }
  return parts.join('+');
}

/**
 * Normalize key combo for comparison
 */
export function normalizeKeyCombo(combo: string): string {
  return combo.toLowerCase().replace(/\s+/g, '');
}

/**
 * Check if two key combos match
 */
export function matchesKeyCombo(event: KeyboardEvent, targetCombo: string): boolean {
  const eventCombo = getKeyCombo(event);
  const normalized = normalizeKeyCombo(targetCombo);
  return eventCombo === normalized;
}