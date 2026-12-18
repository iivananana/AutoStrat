import React, { useId } from 'react';
import { soundEngine } from '../lib/sound';

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  subLabel?: string;
  onChange: (value: number) => void;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  label,
  value,
  min,
  max,
  step,
  displayValue,
  subLabel,
  onChange,
}) => {
  const inputId = useId();

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-[#A1A1AA] leading-tight"
        >
          {label}
        </label>
        <span className="font-mono text-xs font-semibold tabular-nums text-[#F5F5F7] whitespace-nowrap shrink-0">
          {displayValue}
        </span>
      </div>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          soundEngine.play('tick');
          onChange(parseFloat(e.target.value));
        }}
        className="terminal-slider"
      />
      {subLabel && (
        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#71717A]">
          <span>{subLabel}</span>
        </div>
      )}
    </div>
  );
};
