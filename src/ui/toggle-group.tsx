"use client";

import * as React from "react";
// import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group@1.1.2";
// import { type VariantProps } from "class-variance-authority@0.7.1";

import { cn } from "./utils";
import { toggleVariants } from "./toggle";

// VariantProps not needed for this implementation

interface ToggleGroupContextType {
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  type?: "single" | "multiple";
}

const ToggleGroupContext = React.createContext<ToggleGroupContextType>({
  size: "default",
  variant: "default",
});

interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  value?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  type?: "single" | "multiple";
}

function ToggleGroup({
  className,
  variant = "default",
  size = "default",
  value,
  onValueChange,
  type = "single",
  children,
  ...props
}: ToggleGroupProps) {
  return (
    <div
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      role="group"
      className={cn(
        "group/toggle-group flex w-fit items-center rounded-md",
        variant === "outline" ? "shadow-xs" : "",
        className || "",
      )}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size, value, onValueChange, type }}>
        {children}
      </ToggleGroupContext.Provider>
    </div>
  );
}

interface ToggleGroupItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
  size?: "default" | "sm" | "lg";
  value: string;
  pressed?: boolean;
}

function ToggleGroupItem({
  className,
  children,
  variant,
  size,
  value: itemValue,
  pressed,
  onClick,
  ...props
}: ToggleGroupItemProps) {
  const context = React.useContext(ToggleGroupContext);
  
  const isPressed = pressed ?? (
    Array.isArray(context.value) 
      ? context.value.includes(itemValue)
      : context.value === itemValue
  );
  
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    
    if (context.onValueChange) {
      if (context.type === "multiple") {
        const currentValue = Array.isArray(context.value) ? context.value : [];
        const newValue = isPressed 
          ? currentValue.filter(v => v !== itemValue)
          : [...currentValue, itemValue];
        context.onValueChange(newValue);
      } else {
        context.onValueChange(isPressed ? "" : itemValue);
      }
    }
  };

  return (
    <button
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-state={isPressed ? "on" : "off"}
      aria-pressed={isPressed}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium hover:bg-muted hover:text-muted-foreground disabled:pointer-events-none disabled:opacity-50 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none transition-[color,box-shadow] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap",
        toggleVariants.variant[context.variant || variant || "default"],
        toggleVariants.size[context.size || size || "default"],
        "min-w-0 flex-1 shrink-0 rounded-none shadow-none first:rounded-l-md last:rounded-r-md focus:z-10 focus-visible:z-10",
        (context.variant || variant) === "outline" ? "border-l-0 first:border-l" : "",
        className || "",
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export { ToggleGroup, ToggleGroupItem };
