# Contributing

## Branch lifecycle

- Use `main` as the authoritative source. Start a short-lived branch from current `main` for each change. Use a descriptive name such as `fix/checkout-timeout` or `docs/release-evidence`.
- Open a pull request for routine changes. Review the diff and run the relevant build, tests, and qualification checks before merging. Resolve failed checks and pending review feedback first.
- Enable GitHub controls where the repository plan supports them. Require pull requests and the repository's applicable checks, and prohibit force pushes and deletion of `main`. Apply the same review procedure on plans that lack server-side enforcement.
- Preserve useful material from abandoned or superseded work before deletion. Put maintained documentation and compatible tests in their normal locations. Preserve historical fixtures, qualification evidence, and their dependencies under an annotated `archive/YYYY-MM-DD/topic` tag. Record the original branch, commit, tree, and evidence checksum where the material is indexed. Verify the remote tag resolves to the intended commit.
- Delete topic branches after merge or verified archival. Check for open pull requests, checked-out worktrees, unpublished edits, and unique changes before removing a branch. For squash merges, verify the changes landed before cleanup. Keep release and archive tags.
- Treat deployment, release publication, and signing as separate actions governed by the repository's release controls. Archive tags serve as historical references. For maintenance explicitly barred from deploying, check triggers and use a documented no-deployment path. Respect any required branch checks.
