import * as React from "react";
// import { Slot } from "@radix-ui/react-slot";
// import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./utils";

const buttonVariants = {
  variant: {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    destructive: "bg-destructive text-white hover:bg-destructive/90",
    outline: "border bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
  },
  size: {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3",
    lg: "h-10 rounded-md px-6",
    icon: "w-9 h-9 rounded-md",
  },
};

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"button"> & {
  variant?: keyof typeof buttonVariants.variant;
  size?: keyof typeof buttonVariants.size;
}) {
  const baseClasses = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50";
  const variantClasses = buttonVariants.variant[variant];
  const sizeClasses = buttonVariants.size[size];

  return (
    <button
      className={cn(baseClasses, variantClasses, sizeClasses, className || "")}
      {...props}
    />
  );
}

const buttonVariantsFunction = (options?: { variant?: keyof typeof buttonVariants.variant; size?: keyof typeof buttonVariants.size }) => {
  const variant = options?.variant || "default";
  const size = options?.size || "default";
  const baseClasses = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50";
  return cn(baseClasses, buttonVariants.variant[variant], buttonVariants.size[size]);
};

export { Button, buttonVariants };
