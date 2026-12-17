"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NavMenu } from "./NavMenu";
import type { NavItem } from "./nav-items";

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="ml-2 hidden items-center gap-4 lg:flex xl:gap-6"
    >
      {items.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return item.children?.length ? (
          <NavMenu key={item.href} item={item} />
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative whitespace-nowrap py-1 text-sm transition-colors",
              isActive
                ? "font-semibold text-foreground after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-primary"
                : "font-medium text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
