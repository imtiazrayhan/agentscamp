import Link from "next/link";
import { authorFor } from "@/lib/authors";
import { Panel } from "@/components/ui/panel";
import { Eyebrow } from "@/components/ui/eyebrow";
import { externalLinkProps } from "@/lib/utils";

export function AuthorBox({ name }: { name?: string }) {
  const author = authorFor(name);
  if (!author) return null;
  const initials = author.name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <Panel variant="raised" padding="md" asChild className="mt-8">
      <section aria-labelledby="author-heading">
        <Eyebrow as="h2" id="author-heading" className="mb-4 text-primary">
          About the author
        </Eyebrow>
        <div className="flex items-start gap-4">
          <span
            aria-hidden
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary-border bg-primary-soft font-serif text-base font-medium text-primary"
          >
            {initials}
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-foreground">
              <Link
                href={author.url}
                className="transition-colors hover:text-primary hover:underline"
              >
                {author.name}
              </Link>
            </p>
            <p className="text-sm text-muted-foreground">{author.role}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {author.bio}
            </p>
            {author.profiles.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {author.profiles.map((profile) => (
                  <li key={profile.url}>
                    <a
                      href={profile.url}
                      {...externalLinkProps(profile.url, { vouch: true })}
                      className="font-medium text-primary hover:underline"
                    >
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </Panel>
  );
}
