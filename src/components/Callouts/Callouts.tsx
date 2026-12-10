import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callouts.css";

export type CalloutVariant = "success" | "error" | "warning" | "info";

export interface CalloutsProps extends HTMLAttributes<HTMLDivElement> {
  /** Variant */
  variant?: CalloutVariant;
  children?: ReactNode;
}

export const Callouts = forwardRef<HTMLDivElement, CalloutsProps>(function Callouts(
  { variant = "info", className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`ds-callouts ds-callouts--${variant} ${className || ""}`}
      data-testid="ds-callouts"
      role="alert"
      {...rest}
    >
      {children}
    </div>
  );
});
