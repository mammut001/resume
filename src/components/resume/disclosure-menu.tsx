"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DisclosureMenuProps = {
  label: string;
  summary: ReactNode;
  className?: string;
  summaryClassName?: string;
  children: ReactNode;
};

export function DisclosureMenu({
  label,
  summary,
  className,
  summaryClassName,
  children,
}: DisclosureMenuProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const details = detailsRef.current;
      if (details?.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && detailsRef.current?.open) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details
      ref={detailsRef}
      className={className}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a") && detailsRef.current) {
          detailsRef.current.open = false;
        }
      }}
    >
      <summary aria-label={label} title={label} className={summaryClassName}>
        {summary}
      </summary>
      {children}
    </details>
  );
}
