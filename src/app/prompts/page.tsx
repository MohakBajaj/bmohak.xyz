import type { Metadata } from "next";

import { CopyButton } from "@/components/registry/copy-button";
import { PageShell } from "@/components/site-shell";
import {
  PROMPTS_INTRO,
  PROMPTS_TITLE,
  promptCount,
  promptGroups,
  promptsMarkdown,
} from "@/lib/prompts";
import type { Prompt } from "@/lib/prompts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/prompts" },
  description: PROMPTS_INTRO,
  openGraph: {
    description: PROMPTS_INTRO,
    title: PROMPTS_TITLE,
    type: "website",
    url: "/prompts",
  },
  title: PROMPTS_TITLE,
  twitter: {
    card: "summary_large_image",
    creator: "@MohakBajaj5",
    description: PROMPTS_INTRO,
    title: PROMPTS_TITLE,
  },
};

const SHARE = `https://x.com/intent/post?${new URLSearchParams({
  text: PROMPTS_TITLE,
  url: new URL("/prompts", site.url).toString(),
})}`;
const FOLLOW = "https://x.com/intent/follow?screen_name=MohakBajaj5";

const TEXT_LINK =
  "text-foreground underline underline-offset-4 decoration-muted-foreground/50 hover:decoration-foreground";

const PromptItem = ({ prompt }: { prompt: Prompt }) => (
  <li className="scroll-mt-20" id={prompt.id}>
    <div className="flex items-center justify-between gap-x-4">
      <h3 className="min-w-0 text-sm font-medium text-balance">
        <a
          className="hover:underline hover:underline-offset-4"
          href={`#${prompt.id}`}
        >
          {prompt.title}
        </a>
      </h3>
      <CopyButton
        className="-mr-2 min-h-10 shrink-0 px-2"
        subject={prompt.title}
        value={prompt.text}
      />
    </div>
    <p className="bg-muted rounded-lg p-4 font-mono text-xs leading-relaxed break-words">
      {prompt.text}
    </p>
    {prompt.note ? (
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed text-pretty">
        {prompt.note}
      </p>
    ) : null}
  </li>
);

const Prompts = () => (
  <PageShell description={PROMPTS_INTRO} title={PROMPTS_TITLE}>
    <div className="page-enter space-y-12 [--page-enter-base:120ms]">
      <div>
        <nav aria-label="All prompts" className="scroll-mt-20" id="all">
          <ul className="gap-x-8 sm:columns-2">
            {promptGroups.map((group) => (
              <li className="mb-6 break-inside-avoid" key={group.id}>
                <a
                  className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center text-xs transition-colors"
                  href={`#${group.id}`}
                >
                  {group.title}
                </a>
                <ul>
                  {group.prompts.map((prompt) => (
                    <li key={prompt.id}>
                      <a
                        className="inline-flex min-h-8 items-center text-sm hover:underline hover:underline-offset-4"
                        href={`#${prompt.id}`}
                      >
                        {prompt.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
        <CopyButton
          className="min-h-10"
          label={`Copy all ${promptCount} as Markdown`}
          value={promptsMarkdown()}
        />
      </div>

      {promptGroups.map((group) => (
        <section aria-labelledby={group.id} key={group.id}>
          <div className="text-muted-foreground flex items-center justify-between text-xs">
            <h2 id={group.id}>{group.title}</h2>
            <a
              className="hover:text-foreground inline-flex min-h-10 items-center transition-colors"
              href="#all"
            >
              All {promptCount} prompts
            </a>
          </div>
          <ul className="mt-1 space-y-8">
            {group.prompts.map((prompt) => (
              <PromptItem key={prompt.id} prompt={prompt} />
            ))}
          </ul>
        </section>
      ))}

      <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
        New ones go up on X first.{" "}
        <a
          className={TEXT_LINK}
          href={FOLLOW}
          rel="noopener noreferrer"
          target="_blank"
        >
          Follow me there
        </a>
        , or{" "}
        <a
          className={TEXT_LINK}
          href={SHARE}
          rel="noopener noreferrer"
          target="_blank"
        >
          share this page
        </a>{" "}
        with someone who needs it.
      </p>
    </div>
  </PageShell>
);

export default Prompts;
