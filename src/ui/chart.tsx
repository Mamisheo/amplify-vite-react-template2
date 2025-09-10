import * as React from "react";
// import * as RechartsPrimitive from "recharts";

import { cn } from "./utils";

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
    color?: string;
  };
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);

  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }

  return context;
}

function ChartContainer({
  className,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
}) {
  return (
    <ChartContext.Provider value={{ config }}>
      <div
        className={cn(
          "flex aspect-video justify-center text-xs",
          className || "",
        )}
        {...props}
      >
        <div className="text-sm text-muted-foreground p-4">
          Chart component not available - recharts not installed
        </div>
      </div>
    </ChartContext.Provider>
  );
}

const ChartTooltip = () => null;

function ChartTooltipContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "border-border/50 bg-background grid min-w-[8rem] items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl",
        className || "",
      )}
      {...props}
    >
      <div className="text-sm">Tooltip not available</div>
    </div>
  );
}

const ChartLegend = () => null;

function ChartLegendContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4 pt-3",
        className || "",
      )}
      {...props}
    >
      <div className="text-sm">Legend not available</div>
    </div>
  );
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  useChart,
};