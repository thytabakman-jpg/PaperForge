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
- **Computing authorization:** For assigned work, freely use my computer or GitHub Actions on public repositories when execution is free. Never use paid computing or consume limited computing allowances without my explicit permission for that specific task. References: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [GitHub-hosted runners](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners), [Self-hosted runners](https://docs.github.com/en/actions/concepts/runners/self-hosted-runners). Check workflow triggers, `runs-on`, permissions and side effects; protect private files and secrets.
- This file does not import past ChatGPT conversations. Recover decisions from maintained source or request a focused handoff. Never copy private source into a public repository.
