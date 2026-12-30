export interface Prompt {
  /** Anchor on /prompts. Shared on X, so never rename one. */
  id: string;
  title: string;
  /** Exactly as posted on X. */
  text: string;
  /** Why it matters, in one line. */
  note?: string;
}

export interface PromptGroup {
  id: string;
  title: string;
  prompts: Prompt[];
}

export const promptGroups: PromptGroup[] = [
  {
    id: "speed",
    prompts: [
      {
        id: "100x-faster",
        note: "aim for 2x and you tune a config. aim for 100x and you redesign.",
        text: "pick the slowest thing in this app that users actually wait on. make it 100x faster. benchmark it on real inputs before you touch anything, then freeze that benchmark: same inputs, no caching the answer, no skipping work the output depends on. if 100x needs a new algorithm, a different data structure, or deleting the step entirely, do that. show the numbers before and after, and prove the output is identical.",
        title: "Make the slowest thing 100x faster",
      },
      {
        id: "slow-queries",
        note: "your orm hides the query. the query plan doesn't.",
        text: "find every database query this app runs in a loop or on a hot path. flag n+1 queries, full table scans, and columns we filter or sort on with no index. for each one, show the query plan before and after, add the index or batch the query, and don't change what the endpoint returns.",
        title: "Fix the slow database queries",
      },
      {
        id: "unbounded-lists",
        note: "every list endpoint is fast with 40 rows. find the ones that load all of them before your biggest customer does.",
        text: "find every endpoint, query and background job in this codebase that loads a list with no limit: no pagination, no take or limit, select * into memory. for each one, say how many rows it could return in production a year from now. add a max page size and cursor pagination, and add a test that seeds 50k rows and checks the response stays fast with bounded memory.",
        title: "Cap the lists with no limit",
      },
      {
        id: "request-waterfalls",
        note: "three awaits in a row = three round trips your user sits through.",
        text: "find every page and api handler that awaits calls one after another when they don't depend on each other. list each chain with the calls in order and how long each takes. run the independent ones in parallel, keep the dependent ones in order, and show load time before vs after on the same data.",
        title: "Run independent calls in parallel",
      },
    ],
    title: "Speed",
  },
  {
    id: "security",
    prompts: [
      {
        id: "access-checks",
        note: "change the id in the url. if you see someone else's data, so can everyone.",
        text: "list every api route and server action in this codebase. for each one, write down who should be allowed to call it and what it checks today: logged in, owns the record, right role. flag every route that takes an id from the request and loads that record without checking the caller owns it. fix those, and add a test per route that calls it as a second user and expects a 403. leave routes that are meant to be public alone.",
        title: "Check who can open each record",
      },
      {
        id: "secrets-in-logs",
        note: "if your logs have the token, everyone with log access has the token.",
        text: "search every log, print and error-report call in this codebase. list each one that can write a token, password, api key, cookie, email or a full request body. replace those with redacted fields or ids, add a redaction filter at the logger so new calls can't leak, and add a test that logs a fake secret and fails if it shows up in the output. keep the logs that help debug.",
        title: "Keep secrets out of the logs",
      },
      {
        id: "dead-sessions",
        note: "clearing the cookie logs out the browser, not the token.",
        text: "find every way a login stays valid after it should die: logout, password change, password reset, account deleted, role removed. for each one, check what happens to existing sessions, jwts, refresh tokens and api keys. flag every token that keeps working until it expires on its own. revoke them on the server for each event, and write one test per event that proves the old token gets a 401.",
        title: "Kill logins that should be dead",
      },
      {
        id: "cache-keys",
        note: "a cache key without the user in it is a data leak with great latency.",
        text: "find every cache in this codebase: cdn and cache-control headers, redis, in-memory maps, memoized functions. for each one, list what the cache key is built from and whether the cached value changes per user, tenant, role or locale. flag every cache where the value is personal but the key isn't. fix it by adding the missing part to the key or not caching it, then add a test where two logged-in users hit the same url and each sees only their own data.",
        title: "Stop one user seeing another's cache",
      },
      {
        id: "rate-limits",
        note: "run it before a bot finds the loop for you.",
        text: "find every endpoint someone can hit in a loop that costs you money or lets them guess: login, signup, password reset, otp checks, email and sms sends, llm calls, exports. for each one, show what limits it today (per ip, per account, per api key) and what happens when one client sends 1,000 requests a minute. add limits where there are none, return 429 with retry-after, and write a test that fires 100 requests and expects the cap to hold.",
        title: "Rate limit login and costly endpoints",
      },
      {
        id: "file-uploads",
        note: "your upload form trusts whatever name and type the browser sends. so does an attacker.",
        text: "find every place this app accepts a file upload or a file path from a user. for each one, check four things: a max size, the file type checked by its content and not its extension, the user's filename kept out of the storage path, and uploads served from a different domain than the app. fix each gap, then add tests that upload a file one byte over the limit, an .html file renamed to .png, and a file named ../../app.env.",
        title: "Lock down file uploads",
      },
      {
        id: "server-side-fetches",
        note: "a link preview that can reach 169.254.169.254 can leak your cloud keys.",
        text: "find every place the server fetches a url that a user can set: webhooks, link previews, image imports, avatar urls, pdf renderers. for each one, check that it resolves the hostname first and blocks private and internal addresses (127.0.0.1, 10.x, 169.254.169.254), does not follow redirects to them, and has a timeout and a max response size. fix each gap, then add a test that points the url at http://169.254.169.254/ and expects a refusal.",
        title: "Lock down URLs the server fetches",
      },
      {
        id: "webhook-signatures",
        note: "a webhook url with no signature check is a public endpoint that anyone can call to mark an order as paid.",
        text: "find every webhook endpoint in this repo: stripe, github, auth providers, anything that receives events from outside. for each one, check that it verifies the signature on the raw request body before doing any work, compares it in constant time, and rejects events older than 5 minutes. flag every handler that trusts the payload without a check. add the check where it's missing, and write a test that sends an unsigned request and a replayed old one and expects both to be rejected.",
        title: "Verify every webhook",
      },
    ],
    title: "Security",
  },
  {
    id: "data",
    prompts: [
      {
        id: "lost-updates",
        note: "it works when you click it. it loses data when two people click it at once.",
        text: "find every place this codebase reads a record, changes it in code and writes it back: balances, counters, stock, seat counts, status fields. for each one, show what happens when two requests do it at the same time. fix the lost updates with an atomic update, a row lock or a version check, and add a test that fires 50 concurrent requests and checks the final value is exact.",
        title: "Fix updates that overwrite each other",
      },
      {
        id: "duplicate-events",
        note: "webhooks get retried. if the handler can't take a second delivery, someone gets charged twice.",
        text: "find every webhook handler, payment call and background job in this codebase that can run twice for the same event. for each one, show what happens when the same event arrives two times: double charge, duplicate row, second email. add an idempotency key or a unique constraint where it's missing, and add a test that sends the same event twice and checks the result matches sending it once.",
        title: "Survive the same event twice",
      },
      {
        id: "safe-migrations",
        note: "the migration that took 2 seconds on your laptop can lock a big production table for minutes.",
        text: "go through every database migration in this repo that hasn't shipped yet. for each one, say what it does to a big production table: locks writes, rewrites every row, or drops a column the running code still reads. flag any you can't roll back. split the risky ones into safe steps: add the new column, backfill in batches, switch reads, drop the old one in a later deploy.",
        title: "Make migrations safe to ship",
      },
      {
        id: "money-math",
        note: "0.1 + 0.2 is 0.30000000000000004 in floating point. your invoices know it.",
        text: "find every place this app does math on money: prices, carts, discounts, tax, refunds, payouts. flag every amount stored or computed as a float, every rounding step in the middle of a calculation, and every sum that mixes currencies. move them to integer cents or a decimal type and round once, at the end. then write a test that splits $10 three ways, refunds one part, and expects every cent accounted for.",
        title: "Account for every cent",
      },
      {
        id: "dates-and-timezones",
        note: "every date bug works fine in your own timezone. it shows up at midnight for someone else.",
        text: 'find every place this codebase creates, parses, compares or stores a date. flag local time where it should be utc, dates compared as strings, "today" computed on the server for a user in another timezone, and code that adds 24 hours when it means one calendar day. store utc, convert at the edge, and add tests that run the suite with TZ set to Asia/Kolkata and America/Los_Angeles across a DST change.',
        title: "Fix dates and time zones",
      },
      {
        id: "tested-backups",
        note: "a backup nobody has restored is a guess.",
        text: "find every place this app keeps data that would hurt to lose: the main database, file uploads, queues, third-party stores. for each one, check whether a backup exists, how old the newest one is, and whether anyone has ever restored it. write a script that restores the latest backup into a fresh database and compares row counts on the 10 biggest tables. flag every store with no backup or no tested restore.",
        title: "Prove the backups restore",
      },
    ],
    title: "Data",
  },
  {
    id: "production",
    prompts: [
      {
        id: "swallowed-errors",
        note: "a swallowed error is a bug report nobody ever gets.",
        text: "go through every api route and find the errors we swallow: empty catch blocks, promises nobody awaits, and failures that still return 200. make each one either handle the error properly or surface it, then list every change you made.",
        title: "Surface the swallowed errors",
      },
      {
        id: "missing-timeouts",
        note: "a call with no timeout waits forever. so does your user.",
        text: "find every outbound call this app makes: http requests, database connections, third-party sdks, queue consumers. list the ones with no timeout or no retry limit. add a timeout to each, cap retries with backoff, and write one test that proves a hung dependency fails fast instead of hanging the request.",
        title: "Add the missing timeouts",
      },
      {
        id: "useful-logs",
        note: "logs are for the 3am version of you.",
        text: "review the logging setup of this app. cut the noise (debug spam, duplicates, hot-loop logs), add missing context (request id, error cause), strip secrets/PII, fix levels, use structured fields. show me the diff first.",
        title: "Make the logs useful at 3am",
      },
      {
        id: "silent-cron-jobs",
        note: "a job that never runs never throws an error.",
        text: "find every scheduled job in this repo: crons, queue workers, nightly syncs, cleanup scripts, report emails. for each one, check what happens when it throws, hangs or never starts. flag every job that can fail without anyone finding out: errors caught and dropped, no alert, no record of the last good run. save a last-success timestamp per job, alert when it goes stale, then break one job on purpose and prove the alert goes off.",
        title: "Catch cron jobs that die quietly",
      },
      {
        id: "graceful-shutdown",
        note: "every deploy sends SIGTERM. if nothing catches it, live requests die mid-write.",
        text: "trace what happens in this app the second a deploy sends SIGTERM. check every http server, worker and open connection: do new requests stop, do in-flight requests finish, do running jobs checkpoint or requeue, and do db pools flush before exit? wire up graceful shutdown with a hard drain timeout, then add a test that sends SIGTERM mid-request and checks the response finishes with no partial state.",
        title: "Shut down without dropping requests",
      },
      {
        id: "environment-variables",
        note: 'a secret with a fallback is a secret that ships to prod as "changeme".',
        text: "list every environment variable this app reads, where it's read, and its default. flag the ones with unsafe defaults, secrets that silently fall back to a dummy value, and ones nobody documented. fix the defaults and write a complete .env.example.",
        title: "Audit the environment variables",
      },
    ],
    title: "Production",
  },
  {
    id: "interface",
    prompts: [
      {
        id: "honest-skeletons",
        note: "if the page jumps when the data lands, the skeleton lied.",
        text: "open every screen in this app that shows a loading skeleton. map the dom twice: once while it's loading, once after the real data lands. compare each skeleton block to the element that replaces it: size, position, spacing, how many rows. fix every mismatch so nothing jumps when the content arrives. measure layout shift on a throttled connection before and after, and don't change how the loaded ui looks.",
        title: "Make skeletons match the page",
      },
      {
        id: "forms-that-remember",
        note: "nobody fills in a long form twice.",
        text: "fill in every form in this app like a user having a bad day. get halfway, then refresh, hit back, lose the network, let the session expire, or get a 500 on submit. list every case where what i typed is gone. fix each one: keep the input on errors, save long forms as drafts, never store passwords or card numbers, and clear the draft after a successful submit. add a test for each case.",
        title: "Stop forms losing what people typed",
      },
      {
        id: "keyboard-only",
        note: "if signup needs a mouse, some of your users never finish signing up.",
        text: "use this app with the keyboard only. tab through every screen, open every menu, modal and form, and submit each one without touching the mouse. list every spot where focus disappears, gets trapped, skips a control, or lands somewhere you can't see. fix each one with real buttons, labels and a visible focus ring, not tabindex hacks or click handlers on divs.",
        title: "Use the app with only a keyboard",
      },
    ],
    title: "Interface",
  },
  {
    id: "cleanup",
    prompts: [
      {
        id: "dead-code",
        note: "the agent reads every dead line on every task. delete it once.",
        text: "find every exported function, component and file that nothing imports anymore, plus feature flags that are always on and the code paths behind the ones that are always off. delete all of it, run the tests, and show me how many lines went away.",
        title: "Delete the dead code",
      },
      {
        id: "unused-dependencies",
        note: "every package you don't use still gets installed, audited and shipped.",
        text: "go through my package.json and find every dependency i don't actually use, the ones installed twice under different versions, and the heavy ones a few lines of code could replace. remove them, then show me the bundle size and the install time, before and after.",
        title: "Remove unused dependencies",
      },
      {
        id: "flaky-tests",
        note: "a flaky test teaches everyone to ignore red.",
        text: "run the whole test suite 10 times and list every test that fails at least once. for each flaky one, find the real cause (shared state, timing, test order, network) and fix it. don't add retries or sleeps to hide it.",
        title: "Fix the flaky tests",
      },
    ],
    title: "Cleanup",
  },
  {
    id: "before-launch",
    prompts: [
      {
        id: "new-user-walkthrough",
        text: "sign up as a brand new user with an empty account. go from the landing page to the first useful thing this app does. list every step that errors, stalls or shows a blank screen, and every place the code assumes data a new user doesn't have yet. fix them in that order.",
        title: "Sign up as a brand new user",
      },
      {
        id: "link-previews",
        text: "list every public page: landing, pricing, blog, docs. for each one, check the title, meta description, og:image and canonical url. flag every page where a shared link would show a missing image, a localhost or staging url, or the default title, and fix them.",
        title: "Check every link preview",
      },
      {
        id: "every-email",
        text: "find every email this app sends: signup, password reset, receipts, invites. trigger each one and read what lands. check that every link points to the production domain, the from and reply-to addresses are real, and no template shows a raw {{name}} or test copy.",
        title: "Read every email the app sends",
      },
      {
        id: "undo-the-release",
        text: "write down how to undo this release: which deploy to roll back to, which flags to turn off, which migrations can't be reversed. then run that rollback on staging, time it, and fix every step that took longer than a minute.",
        title: "Rehearse the rollback",
      },
    ],
    title: "Before you launch",
  },
  {
    id: "new-codebase",
    prompts: [
      {
        id: "trace-one-request",
        text: "trace one core request from entry point (route, cli command or job) to the database and back. list every file it touches, where auth checks run, where state mutates, and every hidden side effect like queues, webhooks or globals. output a short path i can read before editing.",
        title: "Trace one request end to end",
      },
      {
        id: "external-contracts",
        text: "map every external contract this repo cannot break: public api responses, webhook payloads, database tables read by other services, shared env vars and exported types. flag the files where a small refactor would silently break another consumer, and explain why.",
        title: "Map what you can't break",
      },
      {
        id: "clean-setup",
        text: "walk through running this repo and its test suite from zero using only the readme and checked-in scripts. list every missing env var, undocumented seed step, hardcoded local path or tool-version mismatch that fails, then write the exact commands that get a clean checkout working.",
        title: "Set it up from only the readme",
      },
      {
        id: "fragile-files",
        text: "inspect git log over the last 6 months for the 10 files with the most bug-fix commits, reverts and hotfixes. for each file, explain what kept breaking, cite the commits, and list the invariants that must hold before anyone touches it again.",
        title: "Find the files that keep breaking",
      },
    ],
    title: "Before you touch someone else's code",
  },
];

export const promptCount = promptGroups.reduce(
  (total, group) => total + group.prompts.length,
  0
);

export const PROMPTS_TITLE = "Prompts for coding agents";

export const PROMPTS_INTRO = `${promptCount} prompts that send a coding agent after one specific problem in your app. Copy one, run it on a branch with test data and no production access, and check the result before you merge.`;

/** The whole list as Markdown: the Copy all button and /prompts for agents. */
export const promptsMarkdown = () =>
  promptGroups
    .map(
      (group) =>
        `## ${group.title}\n\n${group.prompts
          .map(
            (prompt) =>
              `### ${prompt.title}\n\n${prompt.text}${prompt.note ? `\n\n> ${prompt.note}` : ""}`
          )
          .join("\n\n")}`
    )
    .join("\n\n");
