# j-h.ai work queue

Read [AGENTS.md](../AGENTS.md) for the CV links, content rules and checks.
Run `bash scripts/workspace-setup.sh` with Node.js 24 in a new checkout.

## Approved

None waiting to be picked up. The [UI craft audit](UI-CRAFT-AUDIT.md) is resolved.

## Waiting

- [ ] **Deploy (the owner).** Merged to `main` but not live until the owner approves the newest run's `github-pages`
      deployment: the Verified Handles wording, screenshot and CV (#90), the JEMEDIA Accounts and agent CI case studies (#91),
      and the blog (#92).
- [ ] **The shutdown post's figures.** `content/posts/graceful-shutdown.ts` says its timings are from a rehearsal. Once
      Verified Handles' production logs show `shutdown complete` for all three processes, replace that paragraph with the
      production timings.

## Held

- [ ] **Link to the Counting House demo.** Once `https://countinghouse.j-h.ai` has been up for a week, add
      `{ label: 'Demo', href: 'https://countinghouse.j-h.ai' }` to its `links` in `content/work.ts`, and say on its page that
      the demo is read-only and uses invented data. The plan is in
      [Counting House's docs](https://github.com/jameshaworthcs/countinghouse/blob/main/docs/HOSTED_DEMO.md).

## Decisions

- **2026-12-31:** the owner approved #90 (with the matching change to the CV's source), #91 with the security audit's totals
  and no other detail of it, and #92 with **Blog** in the navigation.
- **2026-12-31:** the owner approved a public demo of Counting House, to be linked from its project page.
