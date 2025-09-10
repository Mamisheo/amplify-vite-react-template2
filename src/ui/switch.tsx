"use client";

import * as React from "react";
// import * as SwitchPrimitive from "@radix-ui/react-switch@1.1.3";

import { cn } from "./utils";

interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

function Switch({
  className,
  checked,
  onCheckedChange,
  onChange,
  disabled,
  ...props
}: SwitchProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onCheckedChange?.(event.target.checked);
    onChange?.(event);
  };

  return (
    <label
      className={cn(
        "relative inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-all",
        checked ? "bg-primary" : "bg-switch-background dark:bg-input/80",
        disabled ? "cursor-not-allowed opacity-50" : "",
        className || "",
      )}
    >
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        {...props}
      />
      <span
        data-slot="switch"
        className={cn(
          "peer focus-visible:border-ring focus-visible:ring-ring/50 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent transition-all outline-none focus-visible:ring-[3px]",
        )}
      >
        <span
          data-slot="switch-thumb"
          className={cn(
            "bg-card dark:bg-card-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform",
            checked ? "translate-x-[calc(100%-2px)] dark:bg-primary-foreground" : "translate-x-0",
          )}
        />
      </span>
    </label>
  );
}

export { Switch };
