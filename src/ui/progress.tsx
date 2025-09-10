import * as React from "react";
// import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "./utils";

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<"div"> & { value?: number }) {
  return (
    <div
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className || "",
      )}
      {...props}
    >
      <div
        className="bg-primary h-full transition-all"
        style={{ width: `${value || 0}%` }}
      />
    </div>
  );
}

export { Progress };
