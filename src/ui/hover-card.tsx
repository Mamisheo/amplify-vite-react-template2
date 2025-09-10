import * as React from "react";
// import * * HoverCardPrimitive from "@radix-ui/react-hover-card";

import { cn } from "./utils";

function HoverCard({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function HoverCardTrigger({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function HoverCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "z-50 w-64 rounded-md border p-4 shadow-md bg-popover text-popover-foreground",
        className || "",
      )}
      {...props}
    />
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
