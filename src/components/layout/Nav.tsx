import Link from "next/link";
import { getCountsByType, getByAudience, audiences } from "@/lib/content";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/container";
import { SearchBar } from "@/components/search/SearchBar";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { buildNav } from "./nav-items";

export function Nav() {
  const counts = getCountsByType();
  const roleCounts = Object.fromEntries(
    audiences.map((a) => [a.slug, getByAudience(a.slug).length]),
  );
  const items = buildNav(counts, roleCounts);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-14 items-center gap-4">
        <Link
          href="/"
          aria-label="AgentsCamp home"
          className="shrink-0 text-base transition-opacity hover:opacity-75"
        >
          <Logo />
        </Link>

        <span
          aria-hidden
          className="hidden h-4 w-px bg-border lg:ml-2 lg:block"
        />

        <NavLinks items={items} />

        <div className="ml-auto flex items-center gap-2">
          <SearchBar />
          <MobileNav items={items} />
        </div>
      </Container>
    </header>
  );
}
