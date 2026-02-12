import React, { useCallback, useEffect, useState, useRef } from 'react';
import {
  oklchToHex,
  hexToOklch,
  isInGamut,
  clampToGamut,
  oklchToRgb } from
'../../utils/oklch';
import { AlertTriangle, RefreshCw } from 'lucide-react';
interface OklchPickerProps {
  oklch: {
    lightness: number;
    chroma: number;
    hue: number;
  };
  onChange: (oklch: {lightness: number;chroma: number;hue: number;}) => void;
}
export function OklchPicker({ oklch, onChange }: OklchPickerProps) {
  const [hexInput, setHexInput] = useState(
    oklchToHex(oklch.lightness, oklch.chroma, oklch.hue)
  );
  const [isDraggingHue, setIsDraggingHue] = useState(false);
  const [isDraggingLC, setIsDraggingLC] = useState(false);
  const hueRingRef = useRef<HTMLDivElement>(null);
  const lcRectRef = useRef<HTMLDivElement>(null);
  const lcCanvasRef = useRef<HTMLCanvasElement>(null);
  // Sync hex input when oklch changes externally
  useEffect(() => {
    if (
    !document.activeElement?.isSameNode(document.getElementById('hex-input')))
    {
      setHexInput(oklchToHex(oklch.lightness, oklch.chroma, oklch.hue));
    }
  }, [oklch]);
  // Draw L/C Canvas
  useEffect(() => {
    const canvas = lcCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const width = canvas.width;
    const height = canvas.height;
    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;
    // Draw grid of L/C values
    // X axis: Chroma 0 -> 0.4
    // Y axis: Lightness 100 -> 0 (Top to bottom)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const l = 100 - y / height * 100;
        const c = x / width * 0.4;
        const { r, g, b } = oklchToRgb(l, c, oklch.hue);
        const index = (y * width + x) * 4;
        // Check gamut
        const inGamut =
        r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255;
        if (inGamut) {
          data[index] = r;
          data[index + 1] = g;
          data[index + 2] = b;
          data[index + 3] = 255;
        } else {
          // Out of gamut visualization (desaturated/striped)
          data[index] = r;
          data[index + 1] = g;
          data[index + 2] = b;
          data[index + 3] = 100; // Transparent
        }
      }
    }
    ctx.putImageData(imageData, 0, 0);
  }, [oklch.hue]); // Redraw when hue changes
  // Hue Ring Interaction
  const handleHueInteraction = useCallback(
    (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
      if (!hueRingRef.current) return;
      const rect = hueRingRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const clientX =
      'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY =
      'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;
      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      if (angle < 0) angle += 360;
      // Adjust because 0deg in CSS conic gradient is usually top (or right depending on setup)
      // Math.atan2 0 is right (3 o'clock).
      // We want to match the visual representation.
      // Let's assume standard unit circle: 0 is Right, 90 is Bottom, 180 is Left, 270 is Top.
      onChange({
        ...oklch,
        hue: angle
      });
    },
    [oklch, onChange]
  );
  // L/C Rect Interaction
  const handleLCInteraction = useCallback(
    (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
      if (!lcRectRef.current) return;
      const rect = lcRectRef.current.getBoundingClientRect();
      const clientX =
      'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY =
      'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const newC = x * 0.4;
      const newL = 100 - y * 100;
      onChange({
        ...oklch,
        chroma: newC,
        lightness: newL
      });
    },
    [oklch, onChange]
  );
  // Global mouse up listeners
  useEffect(() => {
    const handleUp = () => {
      setIsDraggingHue(false);
      setIsDraggingLC(false);
    };
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (isDraggingHue) handleHueInteraction(e);
      if (isDraggingLC) handleLCInteraction(e);
    };
    if (isDraggingHue || isDraggingLC) {
      window.addEventListener('mouseup', handleUp);
      window.addEventListener('touchend', handleUp);
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('touchmove', handleMove);
    }
    return () => {
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchend', handleUp);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, [isDraggingHue, isDraggingLC, handleHueInteraction, handleLCInteraction]);
  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setHexInput(val);
    const newOklch = hexToOklch(val);
    if (newOklch) {
      onChange(newOklch);
    }
  };
  const handleGamutFix = () => {
    const fixed = clampToGamut(oklch.lightness, oklch.chroma, oklch.hue);
    onChange(fixed);
  };
  const inGamut = isInGamut(oklch.lightness, oklch.chroma, oklch.hue);
  // Calculate positions
  const hueAngleRad = oklch.hue * Math.PI / 180;
  const ringRadius = 70; // 160px width / 2 - padding
  const knobX = Math.cos(hueAngleRad) * ringRadius;
  const knobY = Math.sin(hueAngleRad) * ringRadius;
  const lcX = oklch.chroma / 0.4 * 100;
  const lcY = 100 - oklch.lightness;
  return (
    <div className="flex flex-col gap-4 select-none">
      {/* Hue Ring */}
      <div className="flex justify-center py-2">
        <div
          ref={hueRingRef}
          className="relative w-40 h-40 rounded-full cursor-pointer touch-none"
          style={{
            background: `conic-gradient(from 0deg, 
              oklch(0.7 0.2 0), 
              oklch(0.7 0.2 45), 
              oklch(0.7 0.2 90), 
              oklch(0.7 0.2 135), 
              oklch(0.7 0.2 180), 
              oklch(0.7 0.2 225), 
              oklch(0.7 0.2 270), 
              oklch(0.7 0.2 315), 
              oklch(0.7 0.2 360))`,
            // Mask to make it a ring
            mask: 'radial-gradient(transparent 55%, black 56%)',
            WebkitMask: 'radial-gradient(transparent 55%, black 56%)'
          }}
          onMouseDown={(e) => {
            setIsDraggingHue(true);
            handleHueInteraction(e);
          }}
          onTouchStart={(e) => {
            setIsDraggingHue(true);
            handleHueInteraction(e);
          }} />


        {/* Hue Knob Overlay (positioned absolutely relative to container) */}
        <div
          className="absolute w-40 h-40 pointer-events-none flex items-center justify-center"
          style={{
            transform: `translate(0, 0)`
          }}>

          <div
            className="w-4 h-4 bg-white rounded-full shadow-md border border-neutral-300"
            style={{
              transform: `translate(${knobX}px, ${knobY}px)`
            }} />

        </div>

        {/* Center Preview */}
        <div className="absolute w-40 h-40 flex items-center justify-center pointer-events-none">
          <div
            className="w-16 h-16 rounded-full shadow-inner"
            style={{
              backgroundColor: `oklch(${oklch.lightness}% ${oklch.chroma} ${oklch.hue})`,
              border: '1px solid rgba(255,255,255,0.1)'
            }} />

        </div>
      </div>

      {/* L/C Picker */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-[10px] text-neutral-500 px-1">
          <span>Lightness / Chroma</span>
          {!inGamut &&
          <span className="flex items-center gap-1 text-amber-500">
              <AlertTriangle className="w-3 h-3" /> Out of Gamut
            </span>
          }
        </div>
        <div
          ref={lcRectRef}
          className="relative w-full h-32 rounded-lg overflow-hidden cursor-crosshair touch-none border border-neutral-800 bg-neutral-900"
          onMouseDown={(e) => {
            setIsDraggingLC(true);
            handleLCInteraction(e);
          }}
          onTouchStart={(e) => {
            setIsDraggingLC(true);
            handleLCInteraction(e);
          }}>

          <canvas
            ref={lcCanvasRef}
            width={280}
            height={128}
            className="w-full h-full block" />


          {/* Crosshair */}
          <div
            className="absolute w-4 h-4 border-2 border-white rounded-full shadow-sm -ml-2 -mt-2 pointer-events-none"
            style={{
              left: `${lcX}%`,
              top: `${lcY}%`
            }} />

        </div>
      </div>

      {/* Hex Input & Gamut Fix */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-neutral-500 text-xs font-mono">
            #
          </span>
          <input
            id="hex-input"
            type="text"
            value={hexInput.replace('#', '')}
            onChange={handleHexChange}
            className="w-full bg-neutral-800 border border-neutral-700 rounded pl-6 pr-2 py-1.5 text-xs text-neutral-200 focus:outline-none focus:border-fuchsia-500 font-mono uppercase"
            maxLength={6} />

        </div>

        {!inGamut &&
        <button
          onClick={handleGamutFix}
          className="px-2 py-1 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 border border-amber-500/30 rounded text-xs flex items-center gap-1 transition-colors"
          title="Clamp to sRGB Gamut">

            <RefreshCw className="w-3 h-3" /> Fix
          </button>
        }
      </div>
    </div>);

}