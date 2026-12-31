import type { ScreenshotName } from './screenshots'

export interface WorkLink {
  label: string
  href: string
}

export interface WorkSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  screenshot?: { name: ScreenshotName; alt: string; caption: string }
}

export interface Work {
  title: string
  // One or two sentences for the home page list
  summary: string
  tags: string[]
  links: WorkLink[]
  // Projects with a page of their own at /work/<slug>
  page?: {
    slug: string
    description: string
    lede: string
    facts: { label: string; value: string }[]
    figures?: { value: string; label: string }[]
    sections: WorkSection[]
  }
}

const countingHouseRepo = 'https://github.com/jameshaworthcs/countinghouse'
const verifiedHandles = 'https://verifiedhandles.org'
const mcpRepo = 'https://github.com/jameshaworthcs/verifiedhandles-mcp'
const mcpDocs = 'https://verifiedhandles.org/developers/mcp'
const accountsDiscovery =
  'https://auth.jemedia.xyz/.well-known/openid-configuration'

export const work: Work[] = [
  {
    title: 'Counting House',
    summary:
      'An open-source, local-first personal finance tracker for the UK. Statements, CSV exports and screenshots go in; Git-versioned JSON comes out.',
    tags: ['TypeScript', 'React', 'Hono', 'llama.cpp'],
    links: [{ label: 'Code', href: countingHouseRepo }],
    page: {
      slug: 'counting-house',
      description:
        'Counting House, an open-source, local-first personal finance tracker for the UK, and the field-level eval behind its import pipeline.',
      lede: 'An open-source, local-first personal finance tracker for the UK. Statements, CSV exports and screenshots go in; Git-versioned JSON comes out: estate value, spending, tax year and projections.',
      facts: [
        { label: 'Role', value: 'My own open-source project' },
        { label: 'When', value: '09/2026 – Present' },
        { label: 'Stack', value: 'TypeScript, React, Hono, llama.cpp' },
        { label: 'Licence', value: 'MIT' },
      ],
      sections: [
        {
          heading: 'The extraction eval',
          paragraphs: [
            'I built an eval that measures, field by field, how well the import pipeline reads synthetic documents: CSV exports, PDF statements and phone screenshots.',
          ],
          bullets: [
            'Claude scored 100% on 36 documents in about 4 minutes.',
            'Fully local, Qwen3.6-35B-A3B served through my own llama.cpp gateway read 99.3% of 2,614 fields correctly on 40 documents, in 5.4 hours.',
          ],
        },
        {
          heading: 'Reading the two scores',
          paragraphs: [
            'They come from different runs on different versions of the eval, so they are not a head-to-head comparison.',
          ],
        },
      ],
    },
  },
  {
    title: 'Rebuilding Verified Handles',
    summary:
      'A TypeScript/PostgreSQL platform in place of MediaWiki, PHP and Python bots. All 591,000 historical revisions migrated with zero data loss; live since 09/2026.',
    tags: ['TypeScript', 'PostgreSQL', 'Go'],
    links: [{ label: 'verifiedhandles.org', href: verifiedHandles }],
    page: {
      slug: 'verified-handles',
      description:
        'How James Haworth rebuilt Verified Handles, a directory of 400,000+ public figures and organisations, as a TypeScript/PostgreSQL platform.',
      lede: 'In 2026 I rebuilt Verified Handles as a TypeScript/PostgreSQL platform, replacing MediaWiki, PHP and Python bots, and migrated all 591,000 historical revisions with zero data loss. It has been live since 09/2026.',
      facts: [
        { label: 'Role', value: 'Founder & Engineer' },
        { label: 'When', value: '11/2020 – Present; rebuilt in 2026' },
        { label: 'Stack', value: 'TypeScript, PostgreSQL, Go' },
      ],
      figures: [
        { value: '400,000+', label: 'public figures and organisations' },
        { value: '591,000', label: 'historical revisions migrated' },
        { value: '0', label: 'revisions lost' },
      ],
      sections: [
        {
          heading: 'What it is',
          paragraphs: [
            'A public directory of official social handles for 400,000+ public figures and organisations, nearly all of them linked to Wikidata.',
          ],
          screenshot: {
            name: 'vh-home',
            alt: 'The verifiedhandles.org home page: a search box, a count of 459,432 people and organisations, a list of trending entries, and news and guides.',
            caption:
              'The verifiedhandles.org home page, 12/2026, when it listed 459,432 entries.',
          },
        },
        {
          heading: 'The problem',
          paragraphs: [
            "The old site was MediaWiki on one server. Each entry's data lived in wikitext templates and was read back by fragile string parsing, and a second copy of the index sat in a separate MySQL table that had to be kept in step with the first. Edits passed through Node, a Python subprocess and a PHP endpoint before reaching the database, new entries came from a Python bot, and search was a substring match on titles.",
            'The data itself was regular: a title, a subtitle, handles and identifiers for each of 155,000 entries. It needed one database, not two stores and a pile of scripts.',
          ],
        },
        {
          heading: 'What I designed',
          paragraphs: [
            "One PostgreSQL database beside a TypeScript application (Hono), which renders HTML on the server. Public pages carry almost no JavaScript: the search bar is about 13 kB and the site script about 18 kB, and the editor's 413 kB loads only when someone presses Edit.",
            'Every field records where its value came from, so the Wikidata sync never overwrites a hand edit. History is kept in three tiers: a verbatim archive of the old wiki, field-level changes from launch on, and an append-only audit log. Search runs in PostgreSQL itself, with trigram and full-text indexes, rather than a separate search service.',
            'The site runs behind Google Project Shield, nginx and Varnish, and pages are purged by surrogate keys when an entry changes. Monitoring is self-hosted: Prometheus, Grafana, Loki and GlitchTip. Measured in 10/2026, a cached entry page answers in a median 56 ms and an uncached one in 70 ms.',
            'I also built JEMEDIA Accounts, the Go OAuth 2.0/OpenID Connect provider behind sign-in on the site and apps, and shipped its iOS and Android apps (React Native, Expo, TypeScript) to the App Store and Google Play: look up any profile from the share sheet, a widget or Apple Watch, and search saved entries offline.',
          ],
          screenshot: {
            name: 'vh-entry',
            alt: "Netflix's entry on Verified Handles: its description, images from Wikimedia Commons and its official accounts on X.",
            caption: 'An entry page, rendered on the server, 10/2026.',
          },
        },
        {
          heading: 'The migration',
          paragraphs: [
            'The old wiki held 1,602,200 revisions. 1,268,335 were bot counters on user pages, left out by design; the other 590,953, every revision of every entry, were carried over.',
            "Every run of the migration ends in a gate: exact counts of entries and revisions, no revision cut off from its entry, and a re-parse of every page's latest version to check that each subtitle, image, description, handle and Wikidata ID reached the new database. A failure stops the run. Before switching the old server off, I checked that its final dumps matched the migration's source: all 117 tables had the same row counts.",
            'The checks missed one case. Twelve pages were transclusions the migration skipped, so those entries went live empty, though their content was safe in the archive. I found them in 10/2026 and restored them the same day.',
            'The new site went live in 09/2026 by pointing the proxy at the new server. The old one kept running for a week as the way back, then was switched off.',
          ],
        },
        {
          heading: 'How I built it',
          paragraphs: [
            'I designed it, writing the design first in 06/2026, and built it with Claude Code. Since launch, development has run as a pipeline of parallel agents. Each task gets its own checkout and branch, and its own database when it needs one. A worker must reproduce a bug and add a regression test that fails before fixing it. Finished work goes into staging by pull request. A script, not an agent, then runs the whole gate on the result: typecheck, lint, build and 14,000+ tests on a fresh database. Staging deploys itself only when that passes. Production moves only by a deliberate release of the commit staging is running, and I approve each release or the plan it belongs to.',
            'In the month after launch, when a script merged each task from its own clone, the pipeline merged 1,307 tasks and shipped 58 releases. Pull requests replaced that script in 12/2026.',
          ],
        },
        {
          heading: 'What went wrong, and what I changed',
          paragraphs: [
            "Parallel agents sharing one checkout overwrote each other's work: a git stash mixed up two runs, and a reset deleted a good merge. I moved every run into its own clone and made one script the only thing that wrote to staging, until pull requests replaced it in 12/2026.",
            "A shared development database hid about 317 integration tests that were silently skipped. Each gate now gets its own throwaway database and fails if it doesn't have one.",
            'One schema migration held a lock for 48 seconds and 16 requests failed. Changes to big tables now follow a separate, expand-then-contract rule.',
            'Moving production to a new server in 10/2026 took the site offline for about 34 minutes, longer than planned: the edge proxy reached the new server over HTTPS, not the HTTP the runbook assumed. The move script now sets up and checks HTTPS before any switch.',
          ],
        },
        {
          heading: 'The first four weeks',
          paragraphs: [
            "In its first four weeks, 09/2026 to 10/2026, the new site had six times the Google Search clicks of the old site's last four weeks, from about the same number of impressions. That compares the launch only, not traffic since.",
          ],
        },
      ],
    },
  },
  {
    title: 'An MCP server for a live directory',
    summary:
      "For running Verified Handles with AI agents: writes are dry runs by default, destructive changes need confirmation, an agent never acts above its user's role, and every write is audited.",
    tags: ['Model Context Protocol'],
    links: [
      { label: 'Code', href: mcpRepo },
      { label: 'Docs', href: mcpDocs },
    ],
    page: {
      slug: 'verified-handles-mcp',
      description:
        "The Verified Handles MCP server: how AI agents run a live directory without acting above their user's role.",
      lede: 'An MCP server, listed in the MCP Registry, for running the Verified Handles directory with AI agents. I run the live directory with AI agents through it.',
      facts: [
        { label: 'Part of', value: 'Verified Handles' },
        { label: 'When', value: '09/2026 – Present' },
        {
          label: 'Registry name',
          value: 'org.verifiedhandles/verified-handles',
        },
      ],
      sections: [
        {
          heading: 'What it is',
          paragraphs: [
            "An MCP server that lets AI agents read and run the directory through the same routes and permission checks as the website. A tool never touches the database: it sends the app the request a person would, as the key's owner, so an agent can do nothing its owner couldn't do in a browser.",
          ],
        },
        {
          heading: 'The safety model',
          bullets: [
            'Dry runs by default. A write shows the change, the exact request it would send and whether this account may make it, and changes nothing.',
            "Confirmation for destructive changes. Deleting, merging or blocking is refused unless confirm names the exact target the dry run named: the entry's ID, the account's ID, or for a site-wide change the site's own host, so a call written for staging fails on production.",
            "Never above its user's role. A key acts at the lower of its own ceiling and its owner's current role, so demoting someone limits their keys from the next request.",
            'Every write audited, with the key and the tool that made it.',
            'Limits and an off switch. Keys expire within 90 days, requests are rate-limited, and a kill switch takes the site offline.',
          ],
        },
        {
          heading: 'Using it',
          paragraphs: [
            'I run the live directory through it. In 10/2026 a dry run and one confirmed call fixed the Goodreads link template, repairing dead links on 5,624 handles, and an agent merged a duplicate entry after its dry run named the entry to confirm.',
            "The guards hold. A key can approve a change to an entry only if its owner can and its own ceiling allows it, and no key can approve an edit to Wikidata: that takes a signed-in person. In 10/2026 an agent on staging tried a step its key wasn't allowed to take. It was refused, and nothing was written.",
          ],
        },
        {
          heading: 'In numbers',
          paragraphs: [
            '190 tests for the MCP layer. 76 releases in its first month, from 1.0.0 in 09/2026 to 1.73.0 in 10/2026. Listed in the MCP Registry since 10/2026.',
          ],
        },
        {
          heading: 'How agents connect',
          paragraphs: [
            "Public reads need no key. Keys can be read-only or capped at a role, and expire within 90 days. Claude, ChatGPT, VS Code and Cursor can sign in with OAuth instead of a key, and there's a Claude Desktop extension.",
          ],
          screenshot: {
            name: 'vh-mcp',
            alt: 'The guide to connecting an agent on verifiedhandles.org: server address, transport, keys and version, then the guides.',
            caption: "The MCP server's guide on verifiedhandles.org, 10/2026.",
          },
        },
      ],
    },
  },
  {
    title: 'JEMEDIA Accounts',
    summary:
      'The sign-in service behind Verified Handles: an OAuth 2.0 and OpenID Connect provider in Go, with passkeys, back-channel logout and signed account events.',
    tags: ['Go', 'PostgreSQL', 'OpenID Connect', 'WebAuthn'],
    links: [{ label: 'Discovery document', href: accountsDiscovery }],
    page: {
      slug: 'jemedia-accounts',
      description:
        'JEMEDIA Accounts, an OAuth 2.0 and OpenID Connect provider in Go: how it signs people out everywhere, how it was audited and how it ships.',
      lede: "The sign-in service behind Verified Handles' website and apps. It is an OAuth 2.0 and OpenID Connect provider I built in Go, with passkeys, back-channel logout and signed account events.",
      facts: [
        { label: 'Used by', value: 'Verified Handles' },
        { label: 'When', value: '04/2026 – Present' },
        { label: 'Stack', value: 'Go, PostgreSQL, templ' },
        { label: 'Code', value: 'Private' },
      ],
      sections: [
        {
          heading: 'What it is',
          paragraphs: [
            'One Go binary and a PostgreSQL database. It serves the sign-in and account pages, the admin panel and the OAuth endpoints. Apps are grouped into tenants, and a tenant can have its own sign-in address, branding and rules.',
            'The authorisation code flow with PKCE, client credentials and refresh tokens are built on the Fosite library. The device flow, for command-line tools and TVs, is my own.',
            "People sign in with a password, an email link or code, Google, Apple or a passkey. Each session records what the sign-in proved, so a security key that was only touched doesn't count as two factors.",
          ],
        },
        {
          heading: 'Signing out everywhere',
          paragraphs: [
            'When someone changes their password or signs out of every device, the apps they use have to hear about it. The change, the record of it and the list of apps to tell are written in one database transaction. Each app is then sent a signed logout token (OpenID Connect Back-Channel Logout), retried for up to seven days, so an app that is down holds nothing up.',
            'A sign-in already under way at that moment is the harder case. Every session, code and token carries a counter that was read before the sign-in was checked, and signing out everywhere raises the counter. Anything carrying an older number is refused, whenever it was written.',
            "Account events use the same delivery code. An app that registers for them gets a signed OpenID RISC event when an account is disabled, enabled or deleted, or its email address changes. An app that isn't allowed to see the address is told that it changed, but not what to.",
          ],
        },
        {
          heading: 'The security audits',
          paragraphs: [
            "Since 09/2026 I have audited the code repeatedly with AI agents. These are my own audits, not an outside firm's. Some agents look for flaws, and others are told to refute what they find. A fix merges only after a review by a different model, green CI and my approval.",
            'The audits have recorded 236 findings. 218 were fixed, and all 218 fixes are live. Another 15 were refuted, and 3 were accepted as trade-offs, each with a written decision. More than 100 of the findings have a proof test that failed before the fix and passed after it.',
          ],
        },
        {
          heading: 'Testing',
          bullets: [
            'About 2,200 Go tests, run with the race detector.',
            'No mocked database: each integration test makes its own PostgreSQL database and drops it afterwards.',
            'Playwright runs sign-in, consent, the device flow and the admin panel in Chrome on every pull request.',
            'Fuzz tests cover redirect addresses, token parsing and email rules.',
          ],
        },
        {
          heading: 'How a release ships',
          paragraphs: [
            "One workflow publishes images, and it runs only on a merge to main. It tests that exact commit, builds the image and signs its digest with cosign, using the workflow's own short-lived identity, so there is no signing key to steal.",
            'I deploy by hand, and GitHub has no access to the server. The server refuses an image unless that workflow signed it on main. It then runs the database migrations, replaces the app and checks its health.',
            "It is one container, so a deploy isn't free of downtime. In a 12/2026 release, which took the schema to migration 76, one of 118 requests failed while the container was replaced.",
          ],
        },
        {
          heading: 'Backups',
          paragraphs: [
            "The database is backed up every night, encrypted to a key the server doesn't hold. Another machine collects each backup and checks that it decrypts. Once a week it loads the newest into an empty database to prove that it restores.",
          ],
        },
      ],
    },
  },
  {
    title: 'CI and guardrails for AI agents',
    summary:
      'Several AI agents work on my repositories at once. Each CI job gets its own throwaway virtual machine, and each task gets its own checkout.',
    tags: ['GitHub Actions', 'QEMU/KVM', 'nftables', 'Prometheus'],
    links: [],
    page: {
      slug: 'agent-ci',
      description:
        'How James Haworth runs CI for AI agents: a throwaway virtual machine per job, a checkout per task, and alerts that are tested like code.',
      lede: 'Several AI agents work on my repositories at once. Each CI job gets its own throwaway virtual machine on my own hardware, and each task gets its own checkout.',
      facts: [
        { label: 'Role', value: 'My own infrastructure' },
        { label: 'When', value: '11/2026 – Present' },
        { label: 'Stack', value: 'Bash, QEMU/KVM, nftables, Prometheus' },
        { label: 'Code', value: 'Private' },
      ],
      sections: [
        {
          heading: 'The problem',
          paragraphs: [
            'In 10/2026, CI on pull requests used up my GitHub Actions allowance for the month. The usual answer is a self-hosted runner, but one that stays up between jobs keeps whatever the last job left behind, and its jobs run beside everything else on that machine.',
            "The checkouts had the same fault. Agents that shared one overwrote each other's work.",
          ],
        },
        {
          heading: 'One virtual machine per job',
          paragraphs: [
            'A small service watches for queued jobs in seven private repositories. For each one it registers a single-use runner with GitHub, puts a copy-on-write disk over a base image and boots a virtual machine. The machine takes one job and powers off, and the disk is deleted.',
            "Up to six run at once, within a fixed memory budget. A repository with nothing running goes first, so a busy one can't starve the rest. The base image is rebuilt every week.",
          ],
        },
        {
          heading: 'What a job can reach',
          bullets: [
            "The internet, but not my network, my VPN or the machine it runs on. A firewall rule on the runner's own user blocks them.",
            "Before each boot the service checks that the rule works. If it doesn't, nothing boots.",
            "No shared folders, and no access to the host's Docker. The GitHub token that registers runners never enters a virtual machine.",
            "Private repositories only. On a public one, a stranger's pull request could run code on it. This site is public, so its CI stays on GitHub's runners.",
          ],
        },
        {
          heading: 'One checkout per task',
          paragraphs: [
            'Each task gets its own Git worktree or clone, set up by a script in the repository. The main checkouts are only a cache: they update themselves, and nobody works in them.',
            "Git hooks enforce that for every tool, and for me. A commit or push from one of the ten main checkouts is refused, with the command to make a worktree instead, unless I override it for that one command. A hook can't stop a process from deleting files, so the main checkouts hold nothing that can't be rebuilt.",
          ],
        },
        {
          heading: 'From merge to production',
          paragraphs: [
            "Merging a change to Verified Handles or JEMEDIA Accounts doesn't release it. Verified Handles' staging site takes a commit only once the full test suite has passed on it, and production moves by a separate, deliberate release. JEMEDIA Accounts runs only images signed by its own build.",
          ],
        },
        {
          heading: 'Watching it',
          paragraphs: [
            'Prometheus and Grafana watch the runners, the servers and the backups. There are alerts for a stalled runner service, an old base image and a missing firewall rule. All 90 alert rules on the monitoring server have a unit test that makes them fire.',
            "Backups of Verified Handles are copied to another machine, checked, and kept there only as files encrypted with age. The key that opens them isn't on that machine.",
          ],
        },
        {
          heading: 'What went wrong, and what I changed',
          paragraphs: [
            "The first firewall rule, in 11/2026, accepted packets from any user but the runner, then rejected what was left. The kernel's own reset packets belong to no user, so they were rejected too, and for 37 minutes a refused local connection hung instead of failing, for everything on the machine. The rule now names only the runner.",
            "In 12/2026 an agent working on the mobile app started in the website's folder and deleted its build output. Tasks now start in the project they belong to, in a worktree of their own.",
          ],
        },
      ],
    },
  },
  {
    title: 'York Wines: website and SEO',
    summary:
      'Online shop sales up 30% and website traffic up 20% through SEO, site integrations and UX work. Offered a contract after the internship, then an extension.',
    tags: ['SEO', 'UX'],
    links: [{ label: "The owner's video (43 s)", href: '/york-wines' }],
  },
]

export const workPages = work.flatMap((item) =>
  item.page ? [{ ...item, page: item.page }] : []
)
