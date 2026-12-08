import type { HTMLAttributes, ReactNode } from "react";

/** Page-width container shared by every PipiShrimp page. */
export function Container({
  children,
  className = "",
  ...rest
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div className={["ps-container", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </div>
  );
}
