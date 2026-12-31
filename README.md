# PaperForge

PaperForge is a local, open-source desktop PDF editor based on [Paperwing](https://github.com/rohanvijaykumar/paperwing) by Rohan Vijaykumar and [BentoPDF](https://github.com/alam00000/bentopdf) by Alam and contributors. It improves the existing application without replacing its PDF engines or native capabilities.

**Status:** PaperForge 1.0 is in development. Successful CI artifacts are development builds, not a qualified public release. Native MCP integration is planned, not implemented.

## What PaperForge adds

PaperForge builds on Paperwing 1.3.1 and its BentoPDF integration. It retains upstream PDF engines, native scanning, certificate signing and the desktop workspace. The PaperForge-specific changes focus on reliability and maintainability:

- Safer local saves, collision-safe batch exports, crash recovery and recent-document history.
- Shared tool navigation and reusable PDF operations for rotation, page selection, watermarks, repair, conversion and table extraction.
- Isolated temporary files and engine initialization, with cleanup and retry handling for failed operations.
- Consolidated PDF.js assets and shared workflow components while preserving existing tools and their behaviour.
- Separate PaperForge application, installer and update identities, with bundled LibreOffice conversion assets.

See the [PaperForge changes under Unreleased](CHANGELOG.md#unreleased) for the detailed implementation history. The [upstream credits and licence](#credits-and-licence) below identify the original projects and authors.

## Download and release status

[GitHub Releases](https://github.com/thytabakman-jpg/PaperForge/releases) is the official distribution location. Development builds are available through [desktop build workflows](https://github.com/thytabakman-jpg/PaperForge/actions/workflows/release.yml?query=branch%3Amain), but an uploaded build alone does not establish release qualification. Public release readiness depends on regression and platform packaging verification for the exact source revision. Native MCP integration is a separate future enhancement, not an advertised capability or a requirement for the current release.

## Capabilities

- Open, view, edit and annotate PDFs in a tabbed workspace.
- Create and fill forms, print, scan, perform OCR and sign with installed digital certificates.
- Convert documents and images, extract content, organize pages, compress, repair and protect PDFs.
- Use the searchable tool catalogue for the available tools; the catalogue is maintained in code rather than replicated in a static list.

## AI navigation and project boundaries

PaperForge's own [architecture](docs/ARCHITECTURE.md), [build instructions](docs/BUILDING.md) and [security policy](SECURITY.md) govern changes here. Its upstream PDF engines are dependencies, not alternative PaperForge release authorities. For other repositories and shared project routing, use the [portfolio routing map](https://github.com/thytabakman-jpg/Research-System/blob/main/portfolio-operations/README.md#repository-routing). This public-facing link is not an inventory of private repositories. Development workflow artifacts are not qualified releases; verify the exact source revision and release evidence before distributing a build.

## Documentation

| Topic | Reference |
| --- | --- |
| Install and update | [Installation](docs/INSTALL.md) |
| Use the application | [User guide](docs/USER-GUIDE.md) |
| Component ownership | [Architecture](docs/ARCHITECTURE.md) |
| Build, test and release | [Building](docs/BUILDING.md) |
| Keyboard shortcuts | [Shortcuts](docs/SHORTCUTS.md) |
| Upstream compatibility | [Upstream patches](docs/UPSTREAM-PATCHES.md) |
| Development history | [Changelog](CHANGELOG.md) |
| Security and privacy | [Security policy](SECURITY.md) |

For development builds, choose a successful run at [Desktop builds](https://github.com/thytabakman-jpg/PaperForge/actions/workflows/release.yml?query=branch%3Amain). Qualified releases will appear at [Releases](https://github.com/thytabakman-jpg/PaperForge/releases).

## Build from source

Use Node.js 22 or newer.

```bash
git clone https://github.com/thytabakman-jpg/PaperForge.git
cd PaperForge
npm ci
cd desktop
npm ci
npm run dev
```

See [Building](docs/BUILDING.md) for native prerequisites and packaging.

## Privacy

Documents are processed locally. Network activity may include update checks, certificate validation and timestamping, local-network scanning, and first-use downloads of additional OCR languages and fonts. The desktop package is configured to include the LibreOffice conversion assets. The application has no implemented MCP service; connecting a future AI client may involve separate data transmission by that client. See [Security](SECURITY.md) for the security boundary.

## Credits and licence

PaperForge retains upstream source history and authorship. The inherited Paperwing baseline is [a4c97e5](https://github.com/thytabakman-jpg/PaperForge/commit/a4c97e59b5dd9361a2474fc84c7a2cc1529a4fe0). See [Notices](NOTICE.md), [Contributors](CONTRIBUTORS.md), [BentoPDF attribution](docs/BENTOPDF.md), and the [GNU AGPL v3 licence](LICENSE). Adobe and Acrobat are trademarks of Adobe Inc.; PaperForge is not affiliated with Adobe.

For upstream product documentation, consult [Paperwing](https://github.com/rohanvijaykumar/paperwing) or [BentoPDF documentation](https://www.bentopdf.com/docs). The [pre-cleanup PaperForge revision](https://github.com/thytabakman-jpg/PaperForge/tree/3da7685584c1c87bdb3ec75ea6803684b1fc44fe) preserves the earlier inherited documentation and development records. Upstream hosting guides do not describe a supported PaperForge deployment.

Contributions: [CONTRIBUTING.md](CONTRIBUTING.md).

<!-- REPOSITORY-DIRECTORY:START -->
## Repository directory

This directory is synchronized from a private registry. Follow each repository's own instructions for authoritative sources and release procedures.

| Repository | Purpose |
|---|---|
| [`AI-Conversation-Exporter`](https://github.com/thytabakman-jpg/AI-Conversation-Exporter) | Conversation export utilities |
| [`Local-File-Renamer`](https://github.com/thytabakman-jpg/Local-File-Renamer) | Local file renaming |
| [`PaperForge`](https://github.com/thytabakman-jpg/PaperForge) | Document tooling |
| [`Personal-Tools`](https://github.com/thytabakman-jpg/Personal-Tools) | Drawing Library and personal tools |
| [`Take-2`](https://github.com/thytabakman-jpg/Take-2) | Earlier Take generation |
| [`Take-3`](https://github.com/thytabakman-jpg/Take-3) | Earlier Take generation |
| [`Take-4`](https://github.com/thytabakman-jpg/Take-4) | Earlier Take generation |
| [`Take-5`](https://github.com/thytabakman-jpg/Take-5) | Working ICC controller |

<!-- REPOSITORY-DIRECTORY:END -->
