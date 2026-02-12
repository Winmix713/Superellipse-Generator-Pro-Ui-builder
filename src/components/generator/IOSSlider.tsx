import React, { useCallback, useEffect, useState, useRef } from 'react';
interface IOSSliderProps {
  label?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string | number;
  color?: string;
  trackBackground?: string;
}
export function IOSSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue,
  color = '#007AFF',
  trackBackground
}: IOSSliderProps) {
  const [isActive, setIsActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const percentage = (value - min) / (max - min) * 100;
  const handlePointerDown = useCallback(() => setIsActive(true), []);
  const handlePointerUp = useCallback(() => setIsActive(false), []);
  const isGradientTrack = !!trackBackground;
  const handleValueClick = useCallback(() => {
    const displayVal = formatValue ? formatValue(value) : value;
    // Strip units for editing (px, %, °, etc.)
    const numStr = String(displayVal).replace(/[^0-9.\-]/g, '');
    setEditValue(numStr);
    setIsEditing(true);
  }, [value, formatValue]);
  const commitEdit = useCallback(() => {
    const parsed = parseFloat(editValue);
    if (!isNaN(parsed)) {
      const clamped = Math.max(min, Math.min(max, parsed));
      // Snap to step
      const snapped = Math.round(clamped / step) * step;
      onChange(Number(snapped.toFixed(10)));
    }
    setIsEditing(false);
  }, [editValue, min, max, step, onChange]);
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') {
        commitEdit();
      } else if (e.key === 'Escape') {
        setIsEditing(false);
      }
    },
    [commitEdit]
  );
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);
  return (
    <div className="flex flex-col gap-1">
      {label &&
      <div className="flex justify-between text-[11px]">
          <span className="text-[#7B7B7B] font-medium">{label}</span>
          {isEditing ?
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          className="font-mono text-[#F1F1F1] bg-[#191919] border border-[#282828] rounded px-1 py-0 text-[11px] w-16 text-right focus:outline-none" /> :


        <span
          className="font-mono text-[#F1F1F1] cursor-text hover:text-white hover:bg-[#282828] rounded px-1 -mr-1 transition-colors"
          onClick={handleValueClick}
          title="Click to edit value">

              {formatValue ? formatValue(value) : value}
            </span>
        }
        </div>
      }

      <div className="relative w-full h-11 flex items-center select-none touch-none">
        {/* Track */}
        <div
          className="absolute w-full h-[3px] rounded-full"
          style={{
            background: isGradientTrack ? trackBackground : '#282828'
          }} />


        {/* Progress fill (hidden for gradient tracks like Hue) */}
        {!isGradientTrack &&
        <div
          className="absolute h-[3px] rounded-full pointer-events-none"
          style={{
            width: `${Math.max(0, Math.min(100, percentage))}%`,
            backgroundColor: color === '#007AFF' ? '#7B7B7B' : color,
            transition: 'width 0.05s ease-out'
          }} />

        }

        {/* Native input (invisible, handles all interaction) */}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onMouseDown={handlePointerDown}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchEnd={handlePointerUp}
          className="absolute w-full h-full opacity-0 cursor-pointer z-10 m-0 p-0"
          style={{
            WebkitAppearance: 'none',
            appearance: 'none'
          }}
          aria-label={label || 'Slider'}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={
          formatValue ? String(formatValue(value)) : String(value)
          } />


        {/* Thumb */}
        <div
          className="absolute w-7 h-7 bg-white rounded-full pointer-events-none z-[5]"
          style={{
            left: `${Math.max(0, Math.min(100, percentage))}%`,
            top: '50%',
            transform: `translate(-50%, -50%) scale(${isActive ? 1.1 : 1})`,
            transition: 'transform 0.1s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow:
            '0 3px 8px rgba(0, 0, 0, 0.15), 0 1px 1px rgba(0, 0, 0, 0.16)'
          }} />

      </div>
    </div>);

}