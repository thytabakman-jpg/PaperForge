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
- Never consume GitHub-hosted Actions runner minutes without explicit task-specific permission; inspect workflow triggers. This documentation task has user permission for Actions, but future tasks need their own permission.
- This file does not import past ChatGPT conversations. Recover decisions from maintained source or request a focused handoff. Never copy private source into a public repository.
