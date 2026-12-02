---
name: pre-review
description: 'Required workflow before a pull request in this repository is ready for review. Has a reviewer with a fresh context review the current branch with the review-pr skill, fixes or declines each finding, repeats with a new reviewer until the review comes back clean (at most three rounds), and records the result in the PR description''s Pre-review section, which the `Pre-review` check requires. Use when you are about to open a pull request, mark a draft ready for review, or are asked to "pre-review", "get this ready for review", or "open a PR".'
---

# Pre-review a Change

AGENTS.md requires this before a pull request is ready for review: before you
open a non-draft PR, or mark a draft ready. The `Pre-review` check fails any
ready PR whose description lacks the section this skill writes.

You are the author. The reviewer is someone else: a reviewer with a fresh
context that sees only the branch and its draft PR, never your conversation,
your plan, or your reasons. Your job is to fix what it finds, or decline a
finding with a reason the human reviewer can judge.

## Procedure

1. **Finish the change and open a draft PR.** Complete "Before you declare the
   task complete" in AGENTS.md, commit everything, push, and open the PR as a
   draft (or update the draft you already have). Its title and description are
   the task the reviewer checks against, and the place for explanations the
   blocking checks accept, such as why a file has no test or why a new
   dependency is needed.

2. **Start a reviewer with a fresh context.** Give it this prompt and nothing
   else: `Review the current branch.` Never add a summary of the change, its
   intent, what to look for, or findings from earlier rounds.
   - **Claude Code:** use the `skyux-reviewer` subagent.
   - **Other tools:** start a fresh context as the
     [review-pr](../review-pr/SKILL.md) skill's Procedure directs, in this
     working directory, and have it run review-pr with the prompt above.
   - **No way to start a fresh context:** skip to step 6 and write
     `Not run: <reason>` in place of the review line. The human reviewer runs
     review-pr instead.

3. **Respond to each finding** in the reviewer's report:
   - **Fix it**, or
   - **Decline it** with a one-line reason a human can judge. Check the reason
     against the code; "out of scope" or "works as is" alone is not a reason.

   A FAIL on a `mode: error` check (an error FAIL) cannot be declined. Fix it,
   or, where that check accepts an explanation in the PR description (a
   missing test, a new dependency), add the explanation the check names to the
   draft's description. A FAIL on a `mode: warning` check is a finding like any
   other.

4. **Never reply to the reviewer.** Arguing with a reviewer that can be
   persuaded turns its approval into agreement with you. Your fixes go in
   commits; your reasons go in the declined list.

5. **Repeat with a new reviewer** (step 2) after committing and pushing
   fixes. Stop when the latest round has no error FAIL and every finding in it
   is one you already declined, or after three rounds. A later reviewer may
   raise a declined finding again; keep your earlier reason unless the new
   report changes it.
   - If an error FAIL remains after round three, stop. Do not mark the PR
     ready. Report the failure to the person you are working with.
   - If round three produced fixes, they were not re-reviewed. Say so in the
     review line.

6. **Write the Pre-review section** at the end of the PR description, in the
   format below, then mark the draft ready for review.

## Pre-review Section Format

The `Pre-review` check requires the `## Pre-review` heading and, on the line
after it, either `Reviewed` followed by a commit SHA in backticks, or
`Not run:` followed by a reason.

```markdown
## Pre-review

Reviewed `<sha of the commit the last round reviewed>` with a fresh context ·
<n> rounds · <verdict from the last report>

**Design pass:**

- <the Design pass lines from the last report>

**Declined:**

- `path/to/file.ts:42` — <finding> — <your reason>
```

Write "None." under a heading with nothing to list.

## Definition of Done

- Every reviewer was started with only `Review the current branch.`
- Every finding was fixed or declined with a reason; no error FAIL remains.
- The PR description ends with a Pre-review section in the format above.
