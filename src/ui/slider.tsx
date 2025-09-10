"use client";

import * as React from "react";
// import * as SliderPrimitive from "@radix-ui/react-slider@1.2.3";

import { cn } from "./utils";

interface SliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  orientation?: "horizontal" | "vertical";
}

function Slider({
  className,
  defaultValue,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  orientation = "horizontal",
  disabled,
  ...props
}: SliderProps) {
  const [internalValue, setInternalValue] = React.useState(
    value || defaultValue || [min]
  );
  
  const currentValue = value || internalValue;
  
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = [Number(event.target.value)];
    setInternalValue(newValue);
    onValueChange?.(newValue);
  };

  return (
    <div
      data-slot="slider"
      className={cn(
        "relative flex w-full touch-none items-center select-none",
        disabled && "opacity-50",
        orientation === "vertical" && "h-full min-h-44 w-auto flex-col",
        className || "",
      )}
      {...props}
    >
      <div
        data-slot="slider-track"
        className={cn(
          "bg-muted relative grow overflow-hidden rounded-full",
          orientation === "horizontal" ? "h-4 w-full" : "h-full w-1.5",
        )}
      >
        <div
          data-slot="slider-range"
          className={cn(
            "bg-primary absolute",
            orientation === "horizontal" ? "h-full" : "w-full",
          )}
          style={{
            [orientation === "horizontal" ? "width" : "height"]: `${((currentValue[0] - min) / (max - min)) * 100}%`,
          }}
        />
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={currentValue[0]}
        onChange={handleChange}
        disabled={disabled}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div
        data-slot="slider-thumb"
        className="border-primary bg-background ring-ring/50 block size-4 shrink-0 rounded-full border shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50 absolute"
        style={{
          [orientation === "horizontal" ? "left" : "bottom"]: `${((currentValue[0] - min) / (max - min)) * 100}%`,
          transform: orientation === "horizontal" ? "translateX(-50%)" : "translateY(50%)",
        }}
      />
    </div>
  );
}

export { Slider };
