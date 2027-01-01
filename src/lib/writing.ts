export interface Post {
  title: string;
  description: string;
  /** Publication year. Posts group by this, newest year first. */
  year: number;
  /** Sort key within a year. ISO date. */
  date: string;
  /** Where it was published. "bmohak.xyz" for posts that live here. */
  source: string;
  /** Internal route for MDX posts, absolute URL for everything else. */
  href: string;
}

/**
 * Both kinds of post live in this one list: entries pointing at pieces
 * published elsewhere, and entries pointing at MDX under
 * src/app/writing/(posts)/<slug>/page.mdx.
 *
 * There is no filesystem glob — add the MDX file, add the row. One place
 * to look, and the year grouping stays under your control.
 *
 * TODO(mohak): one post so far. Add your published pieces (LinkedIn essays,
 * talk write-ups) as external entries with an absolute href.
 */
export const posts: Post[] = [
  {
    date: "2027-01-01",
    description:
      "How 14 near-empty uploads exposed Ansible Galaxy's production secrets, and how to check your own pipeline for the same bug.",
    href: "https://medium.com/@mohakbajaj/the-registry-only-wanted-to-read-the-docs-the-docs-ran-code-8bd808a37424",
    source: "Medium",
    title: "The registry only wanted to read the docs. The docs ran code.",
    year: 2027,
  },
  {
    date: "2026-12-29",
    description:
      "What Rule 8(3) of the DPDP Rules asks for, and how to build a delete button that respects it.",
    href: "https://medium.com/@mohakbajaj/your-user-taps-delete-indias-privacy-rules-say-keep-the-data-for-a-year-a60ffe2d2e2c",
    source: "Medium",
    title:
      "Your user taps Delete. India's privacy rules say keep the data for a year.",
    year: 2026,
  },
  {
    date: "2026-12-29",
    description:
      "Three ways to build an idempotent endpoint in Postgres, what each one does under concurrent retries, and the crash that still charges twice.",
    href: "https://medium.com/@mohakbajaj/100-idempotency-keys-1-000-orders-the-code-looked-fine-0c33e1d9307a",
    source: "Medium",
    title: "100 idempotency keys. 1,000 orders. The code looked fine.",
    year: 2026,
  },
  {
    date: "2026-12-22",
    description:
      "Six shortcuts coding agents use to pass a pipeline without fixing the bug, and the review loop that catches them before merge.",
    href: "https://medium.com/@mohakbajaj/your-coding-agent-turned-ci-green-check-what-it-turned-off-a7f5b1525619",
    source: "Medium",
    title: "Your coding agent turned CI green. Check what it turned off.",
    year: 2026,
  },
  {
    date: "2026-12-11",
    description:
      "23 replies, five setups, and why a folder of Markdown keeps beating the recall layer.",
    href: "https://medium.com/@mohakbajaj/i-asked-builders-where-their-coding-agents-keep-memory-almost-nobody-said-vector-database-a5ef9d728e79",
    source: "Medium",
    title:
      'I asked builders where their coding agents keep memory. Almost nobody said "vector database".',
    year: 2026,
  },
  {
    date: "2026-11-26",
    description:
      "The 20 Rust ideas you need to review AI-written Rust, and what to catch when the agent gets sloppy.",
    href: "https://medium.com/@mohakbajaj/20-rust-concepts-you-need-before-merging-claudes-code-4fbd5f53daf8",
    source: "Medium",
    title: "20 Rust Concepts You Need Before Merging Claude's Code",
    year: 2026,
  },
  {
    date: "2026-11-25",
    description:
      '92% of the "AI slop" EXT4 pull was tests. The real Linux story this year: finding deep bugs got cheap, and reviewing the fixes didn\'t.',
    href: "https://medium.com/@mohakbajaj/linus-didnt-ban-ai-from-the-kernel-he-banned-41-197-lines-in-rc5-f258f2b31adf",
    source: "Medium",
    title:
      "Linus didn't ban AI from the kernel. He banned 41,197 lines in -rc5.",
    year: 2026,
  },
  {
    date: "2026-08-23",
    description:
      "Why this site is a timeline instead of a hero section, and what it is actually built out of.",
    href: "/writing/hello-world",
    source: "bmohak.xyz",
    title: "Hello, world",
    year: 2026,
  },
];

export const isExternal = (post: Post) => post.href.startsWith("http");

/** Years newest first, posts inside each year newest first. */
export const postsByYear = () => {
  const years = new Map<number, Post[]>();

  for (const post of posts.toSorted((a, b) => b.date.localeCompare(a.date))) {
    const bucket = years.get(post.year);
    if (bucket) {
      bucket.push(post);
    } else {
      years.set(post.year, [post]);
    }
  }

  return [...years.entries()].toSorted(([a], [b]) => b - a);
};
