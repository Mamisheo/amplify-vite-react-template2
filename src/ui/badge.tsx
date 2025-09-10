import * as React from "react";
// import { Slot } from "@radix-ui/react-slot";
// import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const badgeVariants = {
  default: "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium border-transparent bg-primary text-primary-foreground",
  secondary: "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium border-transparent bg-secondary text-secondary-foreground",
  destructive: "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium border-transparent bg-destructive text-white",
  outline: "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium text-foreground",
};

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: keyof typeof badgeVariants;
}) {
  return (
    <span
      className={cn(badgeVariants[variant], className || "")}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
