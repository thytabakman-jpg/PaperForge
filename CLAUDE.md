# Claude Code guide: PaperForge

**Status:** PDF desktop editor in development.

Start at [README.md](README.md) and [Knowledge Web.md](Knowledge%20Web.md). Follow the linked governing documents, read only relevant source, and preserve the existing owners rather than creating duplicate instructions.

## Task entry
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): Component ownership.
- [docs/BUILDING.md](docs/BUILDING.md): Build and tests.
- [docs/INSTALL.md](docs/INSTALL.md): Installation.
- [CHANGELOG.md](CHANGELOG.md): Development changes.
- [SECURITY.md](SECURITY.md): Privacy.

## Working constraints
- Preserve upstream attribution and PDF engines. Native MCP is planned, not implemented; CI artifacts are not automatically qualified public releases.
- Inspect the current branch, files, consumers and tests before edits. Verify changes and clearly report unrun checks.
- Never confuse Git commits with production deployment or release qualification.
- Runner options: use suitable local checks or a verified self-hosted runner, including the owner's computer when available. Standard GitHub-hosted runners in public repositories are free for Actions compute; private hosted runners draw from included usage and may incur charges, while larger runners and storage may cost extra. GitHub-hosted runner minutes require explicit permission for the specific task. Before a push, pull request or dispatch, inspect workflow triggers, `runs-on`, permissions, side effects and applicable costs. For an authorized manual run, open Actions, select a workflow with `workflow_dispatch`, choose the branch and inputs, run it, then inspect the actual job and logs. Do not expose private files or secrets to public repositories. See https://docs.github.com/en/actions/concepts/billing-and-usage and https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow.
- This file does not import past ChatGPT conversations. Recover decisions from maintained source or request a focused handoff. Never copy private source into a public repository.
