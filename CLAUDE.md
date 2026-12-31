# Claude Code guide: PaperForge

**Status:** PDF desktop editor in development.

Start at [README.md](README.md) and [Knowledge Web.md](Knowledge%20Web.md). Follow the linked governing documents, read only relevant source, and preserve the existing owners rather than creating duplicate instructions.

## Contextual navigation rule

When an instruction names an existing source file, procedure, test, owner, or evidence register, link it directly to its canonical destination at the point of use. Prefer the exact file or heading anchor over a general repository homepage. Repeating a verified link is fine; copying governing rules into this guide is not. Preserve existing authority, privacy, and execution boundaries. Verify paths and anchors before marking navigation work complete.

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
