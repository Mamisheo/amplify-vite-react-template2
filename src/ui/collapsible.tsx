import * as React from "react";
// import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";

function Collapsible({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

function CollapsibleTrigger({
  ...props
}: React.ComponentProps<"button">) {
  return <button {...props} />;
}

function CollapsibleContent({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
