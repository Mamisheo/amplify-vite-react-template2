"use client";

import * as React from "react";
// import * as RadioGroupPrimitive from "@radix-ui/react-radio-group@1.2.3";
// import { CircleIcon } from "lucide-react@0.487.0";

import { cn } from "./utils";

interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onValueChange?: (value: string) => void;
}

function RadioGroup({
  className,
  value,
  onValueChange,
  children,
  ...props
}: RadioGroupProps) {
  return (
    <div
      data-slot="radio-group"
      className={cn("grid gap-3", className || "")}
      role="radiogroup"
      {...props}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            ...child.props,
            name: child.props.name || "radio-group",
            checked: child.props.value === value,
            onChange: () => onValueChange?.(child.props.value),
          });
        }
        return child;
      })}
    </div>
  );
}

interface RadioGroupItemProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
}

function RadioGroupItem({
  className,
  value,
  checked,
  onChange,
  ...props
}: RadioGroupItemProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <div className="relative">
        <input
          type="radio"
          value={value}
          checked={checked}
          onChange={onChange}
          className="sr-only"
          {...props}
        />
        <div
          data-slot="radio-group-item"
          className={cn(
            "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
            className || "",
          )}
        >
          {checked && (
            <div
              data-slot="radio-group-indicator"
              className="relative flex items-center justify-center"
            >
              <div className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 bg-current rounded-full" />
            </div>
          )}
        </div>
      </div>
    </label>
  );
}

export { RadioGroup, RadioGroupItem };
