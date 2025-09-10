import * as React from "react";
// import { Drawer as DrawerPrimitive } from "vaul";

import { cn } from "./utils";

function Drawer({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<"button">) {
  return <button {...props} />;
}

function DrawerPortal({
  children,
  ...props
}: React.ComponentProps<"div"> & { children: React.ReactNode }) {
  return <div {...props}>{children}</div>;
}

function DrawerClose({
  ...props
}: React.ComponentProps<"button">) {
  return <button {...props} />;
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 bg-black/50",
        className || "",
      )}
      {...props}
    />
  );
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <div
        className={cn(
          "fixed z-50 flex h-auto flex-col bg-background inset-x-0 bottom-0 mt-24 max-h-[80vh] rounded-t-lg border-t",
          className || "",
        )}
        {...props}
      >
        <div className="bg-muted mx-auto mt-4 h-2 w-[100px] shrink-0 rounded-full" />
        {children}
      </div>
    </DrawerPortal>
  );
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-1.5 p-4", className || "")}
      {...props}
    />
  );
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-auto flex flex-col gap-2 p-4", className || "")}
      {...props}
    />
  );
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-foreground font-semibold", className || "")}
      {...props}
    />
  );
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-muted-foreground text-sm", className || "")}
      {...props}
    />
  );
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};