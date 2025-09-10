import * as React from "react";
// import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
// import { cva } from "class-variance-authority";
// import { ChevronDownIcon } from "lucide-react";

import { cn } from "./utils";

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<"nav"> & {
  viewport?: boolean;
}) {
  return (
    <nav
      className={cn(
        "relative flex max-w-max flex-1 items-center justify-center",
        className || "",
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </nav>
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-1",
        className || "",
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      className={cn("relative", className || "")}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = () => 
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 outline-none transition-colors";

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={cn(navigationMenuTriggerStyle(), "group", className || "")}
      {...props}
    >
      {children}{" "}
      <span
        className="relative top-[1px] ml-1 size-3 transition duration-300"
        aria-hidden="true"
      >
        ▼
      </span>
    </button>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "top-0 left-0 w-full p-2 pr-2.5 md:absolute md:w-auto",
        className || "",
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "absolute top-full left-0 z-50 flex justify-center",
      )}
    >
      <div
        className={cn(
          "relative mt-1.5 overflow-hidden rounded-md border shadow bg-popover text-popover-foreground",
          className || "",
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "flex flex-col gap-1 rounded-sm p-2 text-sm transition-all outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        className || "",
      )}
      {...props}
    />
  );
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
        className || "",
      )}
      {...props}
    >
      <div className="bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md" />
    </div>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
};