import * as React from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { DayPicker } from "react-day-picker";

import { cn } from "./utils";
import { buttonVariantsFunction } from "./button";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("p-3", className || "")}
      {...props}
    >
      <div className="text-sm">Calendar component not available - react-day-picker not installed</div>
    </div>
  );
}

export { Calendar };
