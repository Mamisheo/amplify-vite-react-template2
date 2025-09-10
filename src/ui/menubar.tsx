import * as React from "react";
// import * as MenubarPrimitive from "@radix-ui/react-menubar";
// import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

import { cn } from "./utils";

function Menubar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "bg-background flex h-9 items-center gap-1 rounded-md border p-1 shadow-xs",
        className || "",
      )}
      {...props}
    />
  );
}

function MenubarMenu({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function MenubarGroup({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function MenubarPortal({
  children,
  ...props
}: React.ComponentProps<"div"> & { children: React.ReactNode }) {
  return <div {...props}>{children}</div>;
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "flex items-center rounded-sm px-2 py-1 text-sm font-medium outline-none select-none hover:bg-accent hover:text-accent-foreground",
        className || "",
      )}
      {...props}
    />
  );
}

function MenubarContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <MenubarPortal>
      <div
        className={cn(
          "z-50 min-w-[12rem] overflow-hidden rounded-md border p-1 shadow-md bg-popover text-popover-foreground",
          className || "",
        )}
        {...props}
      />
    </MenubarPortal>
  );
}

function MenubarItem({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <div
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground",
        variant === "destructive" ? "text-destructive hover:bg-destructive/10" : "",
        className || "",
      )}
      {...props}
    />
  );
}

function MenubarCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<"div"> & {
  checked?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground",
        className || "",
      )}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked && <span className="size-4">✓</span>}
      </span>
      {children}
    </div>
  );
}

function MenubarRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground",
        className || "",
      )}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        <span className="size-2 rounded-full bg-current" />
      </span>
      {children}
    </div>
  );
}

function MenubarLabel({
  className,
  ...props
}: React.ComponentProps<"div"> & {
  inset?: boolean;
}) {
  return (
    <div
      className={cn(
        "px-2 py-1.5 text-sm font-medium",
        className || "",
      )}
      {...props}
    />
  );
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("bg-border -mx-1 my-1 h-px", className || "")}
      {...props}
    />
  );
}

function MenubarShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "text-muted-foreground ml-auto text-xs tracking-widest",
        className || "",
      )}
      {...props}
    />
  );
}

function MenubarSub({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function MenubarSubTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  inset?: boolean;
}) {
  return (
    <button
      className={cn(
        "flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-none select-none hover:bg-accent hover:text-accent-foreground",
        className || "",
      )}
      {...props}
    >
      {children}
      <span className="ml-auto h-4 w-4">›</span>
    </button>
  );
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border p-1 shadow-lg bg-popover text-popover-foreground",
        className || "",
      )}
      {...props}
    />
  );
}

export {
  Menubar,
  MenubarPortal,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
};