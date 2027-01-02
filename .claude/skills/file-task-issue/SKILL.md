---
name: file-task-issue
description: Authors a well-formed GitHub issue — either a claude-task issue for this repo's autonomous maintenance backlog, or a plain tracking issue for an interactive session's own work — using the full Goal/Context/Spec/Files/Out-of-scope/Verification/Explicit-authorizations/Dependencies structure, correct size/priority labeling, the conflict-avoidance Blocked-by sequencing heuristic, and the narrow cases where no PR is expected. Use whenever asked to file a claude-task issue, file a tracking issue for interactive work, split a large feature into a sequence of issues, or review/tighten an existing issue's spec before it's picked up.
---

A sloppy `claude-task` issue is expensive: the implementing run is unattended and cannot ask
questions, so ambiguity gets guessed at, and a spec gone stale after later work ships (section 5)
can gridlock the whole Phase A backlog for weeks behind a `blocked` label nobody revisits. These are
the conventions this repo has converged on across ~90 filed issues.

## 0. `claude-task` backlog issue vs. interactive tracking issue

Two kinds of issue, not to be confused:

- **`claude-task` backlog issue** — filed for `autonomous-maintenance.yml`'s Phase A backlog. Carries
  the `claude-task` label plus a size/priority label (section 2 below).
- **Interactive tracking issue** — filed by an interactive session for its own work, per CLAUDE.md's
  "Issue tracking for interactive sessions". The same template sections make a good body, but it **must not** carry the `claude-task` label — that
  label means "available for the autonomous backlog to pick up", so the automation would try to claim
  work already underway. No size/priority labels either, since nothing queues it. Comment as the
  session's status changes and close it when the work concludes. **Don't file it from the
  `.github/ISSUE_TEMPLATE/claude-task.yml` template**, whose frontmatter auto-applies the label
  (`labels: ["claude-task"]`); file a blank issue and borrow the section structure below.

Everything below (template sections, labels, `blocked`, sequencing, epics/sub-issues, "specs go
stale", no-PR cases) is written for the backlog case but applies equally to a tracking issue's body
and sub-issue structure, minus the `claude-task` and size/priority labels.

## 1. Use the template, section by section

For a backlog issue, always start from `.github/ISSUE_TEMPLATE/claude-task.yml` and fill it in with
the conventions below. For a tracking issue, reproduce the same section shape by hand in a blank issue
(section 0):

- **Goal** — one sentence, outcome-framed ("the Prestige panel shows X"), not task-framed
  ("update the Prestige panel").
- **Context / why** — motivation, links to prior discussion, and — critically — a note on
  *where this issue's assumptions could go stale* (section 5).
- **Spec / acceptance criteria** — a concrete checklist. Wherever separable, describe **behavior and
  acceptance criteria** rather than hardcoding component/file names, exact test counts, or literal
  code: the former survives refactors, the latter goes stale first (a repeated failure mode — see
  #138/#45's history).
- **Files likely touched** — a hint, not a contract.
- **Out of scope** — explicit non-goals; the template's most reliable stop on unattended scope creep.
- **Guides** — for player-facing mechanics, include the new guide or material guide update
  in the acceptance criteria, with `CLAUDE.md`'s version placeholders.
- **Verification** — beyond `yarn test`: what to manually check in `yarn dev`, and any invariant
  worth naming (accessibility labels, layout invariants, migration coverage).
- **Explicit authorizations** — required, verbatim, for anything the workflow otherwise hard-bans
  (see `CLAUDE.md`'s Automation workflows section): a `TIER_DEFINITIONS`/economy change, a rename
  that needs a save-migration, or similar. Security constraints (no `--no-verify`, no editing
  another protected workflow file, never push to main, never self-merge) can never be authorized
  away; say so explicitly here so no session assumes a broad authorization covers them.
- **Dependencies** — `Blocked by #N`, one per line; section 3 covers adding one without a strict
  functional dependency.

## 2. Label conventions

- **Size** (`size:S`/`size:M`/`size:L`) — required. S = a single small focused change; M = the
  normal run-sized task (implement, test, commit, push, PR in one scheduled run); L = a single run
  will likely land only a partial slice (`Part of #N` instead of `Closes #N`, plus a comment on what
  remains).
- **Priority** (`priority:high` / `priority:low`, unlabeled = normal) — `priority:high` jumps the
  FIFO queue; use it sparingly, for a real reason stated in the issue body (e.g. #44/#45:
  foundational game-feature work the sole maintainer wanted developed in parallel with infra
  hardening, not queued behind it). `priority:low` is picked only once nothing higher-tier is
  eligible.
- **`blocked`** — never applied when filing a new issue. An implementing run applies it later, for
  one of two distinct reasons (teach both if writing docs/tooling about it):
  1. **An environment/permission restriction of the unattended session itself** — e.g. the
     `Workflows: write` PAT gap (see #62), or a protected path (`.claude/**`) that only an
     interactive session can write to. Applied on the *first* occurrence: the restriction is a fact
     about the environment, not a judgment call, so there's nothing to re-derive.
  2. **A second consecutive independent run reaching the same "infeasible as written" conclusion**,
     with nothing new in between (no maintainer reply, no issue edit, no relevant code change).
     Comment only on the first finding; the second gets the label, so a stale-spec issue can't
     re-derive the same dead end indefinitely (issue #101 did 6 times before manual closure).

  Either way, **the label is a filing-time no-op and a maintenance-time trigger**: when triaging,
  don't treat it as permanent. It doesn't auto-clear when its cause resolves (a dependency issue
  closes, a tooling gap gets fixed), so a repo-state refresh that finds the cause resolved should
  remove it (rewriting the spec first if that is what's stale) rather than leave an unblocked issue
  inert.

## 3. Conflict-avoidance sequencing

When splitting a large feature into a sequence of issues, add `Blocked by #N` between two whenever
they'd edit the same lines/files — **even with no strict functional dependency** — so two autonomous
runs don't produce conflicting concurrent edits. Examples: the byte-scale-rename chain
(#44→#46→#47→#48) and the changelog/semver chain (#50→#51→#52), where each link only serializes
edits to the same files.

This is one of three principles in `docs/DESIGN_HISTORY.md`'s "Automation design principles". The
other two also govern how a spec is worded, not just workflow implementation: **determinism-first**
(prefer a plain script over a Claude invocation when no genuine judgment is needed) and
**judgment-call transparency** (when a spec gap forces a judgment call, state the reasoning rather
than deciding silently).

## 4. Epics and sub-issues

Group a multi-issue feature under a parent "epic" issue (see #87–#92, #132) and attach each
concrete issue as its GitHub sub-issue (the `sub_issue_write` tool, or the repo's established
convention — see #93), so a large initiative collapses to one row in the default Issues view instead
of a dozen.

For an interactive-session tracking epic (CLAUDE.md's "Issue tracking for interactive sessions")
that's `size:M`/`size:L`-shaped, split sub-issues along **coding / testing / documentation** phase
lines rather than only by feature-slice, so coding can land without waiting while the deferred phases
stay tracked under the epic. A `size:S` task needs only one tracking issue.

- **Coding** — the core implementation. Its PR keeps the hard requirements: `yarn test` green, tests for
  the core logic, a `CHANGELOG.md` entry for behavior changes, and — if it touches anything `CLAUDE.md`
  documents (signatures, constants, state shape, conventions) — `CLAUDE.md` updated in the *same commit*
  (CLAUDE.md's "Documentation"). That same-commit rule is a hard invariant this split doesn't relax;
  only work never required to land with the code is deferred.
- **Testing** — coverage beyond what the coding sub-issue needed for green CI: additional scenarios,
  edge cases, regression tests, e2e specs. Can lag behind the coding sub-issue's merge.
- **Documentation** — narrative/rationale writing not required to keep `CLAUDE.md` accurate:
  `docs/DESIGN_HISTORY.md` write-ups, README updates, deep-dive `docs/*_REFERENCE.md` sections.
  Deferrable.

Link each phase sub-issue to the parent epic (and to each other where relevant) so a later session
knows what shipped and what was deferred and why without re-deriving it from the diff.

## 5. Specs go stale — write defensively, and re-verify before filing a rewrite

This repo ships fast enough that a spec can describe elements that no longer exist a few weeks later
(#138's `TickProgressRing`, #45's Bulk toggle and XP display — see their comment histories). Before
filing or rewriting any issue about a specific piece of existing UI or code:

- Grep the actual current source for the component/function names the spec is about to name.
  Don't assume an older issue, PR, or conversation still matches reality.
- Phrase acceptance criteria around behavior/accessibility contracts (aria-labels, test query
  patterns, invariants), which tend to survive a restyle, not styled-component names, exact grid
  layouts, or literal hex values.
- Before concluding an *existing* issue is stale, verify against current `main` and cite the specific
  file/line or doc section that's out of date rather than asserting it from memory.

## 6. When an issue needs no PR

The default is one issue → one PR. Narrow, explicitly justified exceptions: direct tag pushes
(#51), GitHub Project/Milestone-board metadata updates (#53, #58), and pure issue-filing
(gap-analysis, #55, #57's bug-filing). Such an issue's body must say so explicitly ("This task does
not open a pull request... do not create a branch") and explain why — silence means a PR is expected.
