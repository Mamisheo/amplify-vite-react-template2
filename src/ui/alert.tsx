import * as React from "react";

import { cn } from "./utils";

const alertVariants = {
  default: "relative w-full rounded-lg border px-4 py-3 text-sm bg-card text-card-foreground",
  destructive: "relative w-full rounded-lg border px-4 py-3 text-sm text-destructive bg-card",
};

function Alert({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: keyof typeof alertVariants;
}) {
  return (
    <div
      role="alert"
      className={cn(alertVariants[variant], className || "")}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "font-medium tracking-tight",
        className || "",
      )}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "text-muted-foreground text-sm",
        className || "",
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
