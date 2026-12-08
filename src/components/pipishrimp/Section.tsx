import type { HTMLAttributes, ReactNode } from "react";

type SectionVariant = "default" | "hero";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  /** `"hero"` adds the top padding that clears the fixed header. */
  variant?: SectionVariant;
};

/** Vertical rhythm for every block on a page. */
export function Section({
  children,
  className = "",
  variant = "default",
  ...rest
}: SectionProps) {
  const baseClass = variant === "hero" ? "ps-section-hero" : "ps-section";

  return (
    <section className={[baseClass, className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </section>
  );
}
