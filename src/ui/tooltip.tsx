"use client";

import * as React from "react";
// import * as TooltipPrimitive from "@radix-ui/react-tooltip@1.1.8";

import { cn } from "./utils";

interface TooltipProviderProps {
  delayDuration?: number;
  children?: React.ReactNode;
}

function TooltipProvider({
  children,
  ...props
}: TooltipProviderProps) {
  return (
    <div data-slot="tooltip-provider" {...props}>
      {children}
    </div>
  );
}

interface TooltipProps {
  children?: React.ReactNode;
}

function Tooltip({ children, ...props }: TooltipProps) {
  return (
    <TooltipProvider>
      <div data-slot="tooltip" {...props}>
        {children}
      </div>
    </TooltipProvider>
  );
}

interface TooltipTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

function TooltipTrigger({ children, ...props }: TooltipTriggerProps) {
  return (
    <div data-slot="tooltip-trigger" {...props}>
      {children}
    </div>
  );
}

interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  sideOffset?: number;
  children?: React.ReactNode;
}

function TooltipContent({
  className,
  children,
  ...props
}: TooltipContentProps) {
  return (
    <div
      data-slot="tooltip-content"
      className={cn(
        "bg-primary text-primary-foreground z-50 w-fit rounded-md px-3 py-1.5 text-xs text-balance",
        className || "",
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
