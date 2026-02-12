import { useState, useCallback } from 'react';
import { Layer } from '../types';

/**
 * Initial layer configuration for the generator.
 * Layers are rendered in order: glow → shape → effects → text.
 */
export const INITIAL_LAYERS: Layer[] = [{
  id: 'glow',
  name: 'Glow Layers',
  type: 'glow',
  visible: true,
  locked: true,
  opacity: 1,
  blendMode: 'normal',
  active: true
}, {
  id: 'shape',
  name: 'Superellipse',
  type: 'shape',
  visible: true,
  locked: false,
  opacity: 1,
  blendMode: 'normal'
}, {
  id: 'fx',
  name: 'Effects',
  type: 'group',
  visible: true,
  locked: false,
  opacity: 1,
  blendMode: 'normal'
}, {
  id: 'text',
  name: 'Text Label',
  type: 'text',
  visible: true,
  locked: false,
  opacity: 1,
  blendMode: 'normal'
}];

/**
 * Hook for managing layer state: selection, visibility, locking, opacity, reordering.
 * Separated from shape state for cleaner architecture.
 */
export function useLayerState() {
  const [layers, setLayers] = useState<Layer[]>(INITIAL_LAYERS);

  /** Select a layer by ID, deselecting all others */
  const selectLayer = useCallback((id: string) => {
    setLayers((prev) => prev.map((l) => ({
      ...l,
      active: l.id === id
    })));
  }, []);

  /** Toggle layer visibility on/off */
  const toggleLayerVisibility = useCallback((id: string) => {
    setLayers((prev) => prev.map((l) => l.id === id ? {
      ...l,
      visible: !l.visible
    } : l));
  }, []);

  /** Toggle layer lock state */
  const toggleLayerLock = useCallback((id: string) => {
    setLayers((prev) => prev.map((l) => l.id === id ? {
      ...l,
      locked: !l.locked
    } : l));
  }, []);

  /** Update a specific layer's opacity (0-1) */
  const updateLayerOpacity = useCallback((id: string, opacity: number) => {
    setLayers((prev) => prev.map((l) => l.id === id ? {
      ...l,
      opacity
    } : l));
  }, []);

  /** Move a layer up or down in the stack */
  const reorderLayer = useCallback((id: string, direction: 'up' | 'down') => {
    setLayers((prev) => {
      const idx = prev.findIndex((l) => l.id === id);
      if (idx === -1) return prev;
      const newIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const newLayers = [...prev];
      [newLayers[idx], newLayers[newIdx]] = [newLayers[newIdx], newLayers[idx]];
      return newLayers;
    });
  }, []);

  /** Get the currently active layer's ID */
  const getActiveLayerId = useCallback(() => {
    return layers.find((l) => l.active)?.id || 'shape';
  }, [layers]);
  return {
    layers,
    selectLayer,
    toggleLayerVisibility,
    toggleLayerLock,
    updateLayerOpacity,
    reorderLayer,
    getActiveLayerId
  };
}