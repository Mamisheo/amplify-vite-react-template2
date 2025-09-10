import * as React from "react";
// import { OTPInput, OTPInputContext } from "input-otp";
// import { MinusIcon } from "lucide-react";

import { cn } from "./utils";

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<"div"> & {
  containerClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2",
        containerClassName || "",
      )}
      {...props}
    >
      <div className={cn("disabled:cursor-not-allowed", className || "")}>
        OTP Input not available - input-otp not installed
      </div>
    </div>
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-1", className || "")}
      {...props}
    />
  );
}

function InputOTPSlot({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative flex h-9 w-9 items-center justify-center border text-sm bg-input-background transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md",
        className || "",
      )}
      {...props}
    >
      {/* Placeholder for OTP slot */}
    </div>
  );
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div role="separator" {...props}>
      <span>-</span>
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };