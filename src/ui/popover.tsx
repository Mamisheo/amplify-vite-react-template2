import * as React from "react";
// import * as PopoverPrimitive from "@radix-ui/react-popover";

import { cn } from "./utils";

function Popover({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<"button">) {
  return <button {...props} />;
}

function PopoverContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "z-50 w-72 rounded-md border p-4 shadow-md bg-popover text-popover-foreground",
        className || "",
      )}
      {...props}
    />
  );
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
