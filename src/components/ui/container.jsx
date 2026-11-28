import { createElement } from "react";
import { cn } from "@/lib/utils";

export function Container({
  as = "div",
  className,
  children,
  ...props
}) {
  return createElement(
    as,
    { className: cn("page-gutter mx-auto w-full max-w-6xl", className), ...props },
    children,
  );
}

export default Container;
