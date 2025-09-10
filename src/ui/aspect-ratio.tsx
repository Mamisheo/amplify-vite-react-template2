import * as React from "react";

function AspectRatio({
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props} />;
}

export { AspectRatio };
