/**
 * Bylined authors, keyed by the `author` value in guide frontmatter. One record
 * feeds both the author box at the foot of each guide and the Person node in
 * JSON-LD, so the visible bio and the structured data stay identical.
 *
 * Facts only, each checkable on a linked page (researched 2026-12-03): DotCamp
 * co-founder per his GitHub and WordPress.org profiles; plugins on WordPress.org
 * since 2017 (plugin directory, earliest added 2017-04-16); 100,000+ active
 * installs = the lower-bound sum of the plugins WordPress.org lists him on.
 */
export interface Author {
  name: string;
  /** One line under the name in the author box. */
  role: string;
  bio: string;
  /** Where the name links: the About page's author section. */
  url: string;
  /** Official profiles: the author box's links and the Person node's sameAs. */
  profiles: { label: string; url: string }[];
}

const AUTHORS: Author[] = [
  {
    name: "Imtiaz Rayhan",
    role: "Software developer · Co-founder of DotCamp",
    bio: "Imtiaz Rayhan is a software developer and co-founder of DotCamp, the WordPress plugin company behind Ultimate Blocks, WP Table Builder and Tableberg. He has published plugins on WordPress.org since 2017, and the plugins he develops there have more than 100,000 active installations. He writes and maintains AgentsCamp and builds its sibling projects OptimizeCamp, GritShip and SurePrompts.",
    url: "/about#who-writes-this",
    profiles: [
      { label: "Website", url: "https://imtiazrayhan.com/" },
      { label: "GitHub", url: "https://github.com/imtiazrayhan" },
      { label: "X", url: "https://x.com/imtiazbuilds" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/imtiaz-rayhan/" },
      { label: "WordPress.org", url: "https://profiles.wordpress.org/imtiazrayhan/" },
    ],
  },
];

export function authorFor(name?: string): Author | undefined {
  return AUTHORS.find((author) => author.name === name);
}
