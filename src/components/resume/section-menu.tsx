import { Menu } from "lucide-react";

import { DisclosureMenu } from "@/components/resume/disclosure-menu";

export function SectionMenu({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string }[];
}) {
  return (
    <DisclosureMenu
      label={label}
      className="relative md:hidden"
      summaryClassName="flex size-10 cursor-pointer list-none items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      summary={<Menu className="size-4" aria-hidden="true" />}
    >
      <nav
        aria-label={label}
        className="absolute left-0 top-full z-50 mt-2 w-56 rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
      >
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </DisclosureMenu>
  );
}
