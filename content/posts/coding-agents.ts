import type { Post } from './types'

export const codingAgents: Post = {
  slug: 'ci-for-coding-agents',
  title: 'Throwaway VMs and read-only checkouts for AI agents',
  description:
    'Coding agents that run in parallel break whatever they share. How I gave each CI job its own virtual machine and each task its own checkout.',
  date: '2026-12',
  intro: [
    'I run several coding agents at once, across 11 repositories. Some of the worst problems had nothing to do with the code they wrote. They came from two agents using the same thing.',
  ],
  sections: [
    {
      heading: 'What a shared checkout does',
      blocks: [
        {
          list: [
            'A `git stash` mixed up the work of two runs, and a reset deleted a good merge.',
            "An agent working on a mobile app started in the website's folder and deleted its build output.",
            'A `node_modules` linked from another checkout was enough to change the hashes of the built files.',
          ],
        },
        "Git worktrees fix most of that, but they share more than they seem to. The stash is common to all of them. Git also sets `GIT_DIR` when it runs a hook in a linked worktree. One test, run from a pre-push hook, made a temporary repository, inherited `GIT_DIR` and wrote to the real one. The real repository's config turned bare, and its branch gained a stray commit. That hook now clears Git's variables first.",
      ],
    },
    {
      heading: 'A checkout nobody can commit to',
      blocks: [
        "Each task now gets its own worktree or clone. The main checkout is only a cache, kept up to date by fast-forward pulls. A commit made there by mistake stops the pull and puts one agent's work in everyone's copy.",
        "At first only a written rule prevented that. Settings in one agent's config don't help, because the other tools never read them. Every tool runs Git's hooks, though, so a global `core.hooksPath` now points at a `pre-commit` and a `pre-push` that refuse in ten listed checkouts. Simplified:",
        {
          label: 'The check both hooks run',
          code: `gitdir=$(realpath -- "$(git rev-parse --absolute-git-dir)")
[ "\${ALLOW_READONLY_CHECKOUT:-}" != 1 ] || exit 0
while IFS= read -r path; do
  [ "$path/.git" = "$gitdir" ] || continue
  echo "Refused in read-only checkout $path. Make a worktree:" >&2
  echo "  git worktree add -b work/my-task /tmp/my-task origin/main" >&2
  exit 1
done < read-only-checkouts`,
        },
        "It compares the Git directory, not the working folder, because a push started inside `.git` has no working folder, and `--git-dir` gives the wrong one. A linked worktree has a Git directory of its own, so it never matches. The real hook then runs the repository's own hooks, which `core.hooksPath` would otherwise hide.",
        "This is not a sandbox. A hook can't stop `rm`, and `--no-verify` skips it. It catches mistakes. The main checkouts hold nothing that can't be rebuilt, and the branches that matter are protected on GitHub.",
      ],
    },
    {
      heading: 'Why not an ordinary runner',
      blocks: [
        'In October 2026, CI on pull requests used up my GitHub Actions allowance, so it had to move to my own hardware. An ordinary self-hosted runner stays up and keeps its disk between jobs. Files, containers and ports left by one job are there for the next, which is the shared checkout again. I skipped that step.',
        "Containers weren't the answer either. The jobs start PostgreSQL and other services in Docker, and a container that holds the Docker socket is as good as root on the host.",
      ],
    },
    {
      heading: 'One virtual machine per job',
      blocks: [
        'A Bash script runs once for each of seven private repositories:',
        {
          ordered: true,
          list: [
            'Every 15 or 30 seconds, it asks GitHub for queued jobs.',
            'For each one, it takes a slot in a shared pool: at most six virtual machines, three for any one repository, and 50 GB of memory between them.',
            "It asks GitHub for a just-in-time runner registration, which can't be used twice.",
            'It puts a copy-on-write disk over a base image and boots it with QEMU. The registration goes in through cloud-init.',
            'The runner takes one job, and the machine powers off.',
            'The script deletes the disk and the registration.',
          ],
        },
        'Each machine has its own Docker, so jobs can start services without meeting. The base image is rebuilt every week, because GitHub stops sending jobs to a runner more than 30 days out of date.',
      ],
    },
    {
      heading: 'What a job can reach',
      blocks: [
        "With QEMU's user-mode network there is no bridge. Every connection a virtual machine makes is a socket on the host, owned by the runner's user. So one nftables rule on that user can block the local network, the VPN and the host itself:",
        {
          label: 'The nftables rule',
          code: `chain output {
  type filter hook output priority filter; policy accept;
  meta skuid "runner" jump runner  # rejects private addresses
}`,
        },
        'My first version had it the other way round: accept anything where `skuid != "runner"`, then reject private addresses. But packets the kernel sends itself, such as the reset for a closed port, have no socket and so no user. They never matched the accept, and were rejected. For 37 minutes a refused connection on loopback hung instead of failing, for every user on the machine. Integration tests timed out where they should have failed fast.',
        "Before each boot, the script opens a port on loopback and tries to connect to it. If that works, the filter isn't loaded, and it boots nothing. The GitHub token stays on the host.",
        "The runners are for private repositories only. On a public one, a stranger's pull request could run on my hardware.",
      ],
    },
    {
      heading: 'A merge is not a release',
      blocks: [
        "CI can't deploy Verified Handles or JEMEDIA Accounts, the sign-in service behind it.",
        {
          list: [
            'For Verified Handles, a separate process runs the full tests on each new staging commit and signs the result. A release accepts that proof only for the same commit, and otherwise runs the tests itself.',
            'For JEMEDIA Accounts, a merge builds an image and signs it with cosign, using the identity of that one workflow on `main`. I deploy by hand, and the server checks the signature before it runs a migration.',
          ],
        },
        {
          label: 'The signature check',
          code: `cosign verify \\
  --certificate-identity "$repo/.github/workflows/build.yml@refs/heads/main" \\
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \\
  "$image@$digest"`,
        },
        'An image built from another branch, or pushed straight to the registry, is refused.',
      ],
    },
    {
      heading: 'The cost',
      blocks: [
        'There is no fallback. If the machine is down, jobs wait, and GitHub fails them after 24 hours in the queue. The pool can also fill up, and then a job waits for a slot. For one person and a handful of agents, I would rather have that than a job that passes because of what the last one left behind.',
      ],
    },
  ],
}
