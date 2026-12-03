# PaperForge

PaperForge is a local, open-source desktop PDF editor based on [Paperwing](https://github.com/rohanvijaykumar/paperwing) by Rohan Vijaykumar and [BentoPDF](https://github.com/alam00000/bentopdf) by Alam and contributors. It improves the existing application without replacing its PDF engines or native capabilities.

**Status:** PaperForge 1.0 is in development. Successful CI artifacts are development builds, not a qualified public release. Native MCP integration is planned, not implemented.

## Capabilities

- Open, view, edit and annotate PDFs in a tabbed workspace.
- Create and fill forms, print, scan, perform OCR and sign with installed digital certificates.
- Convert documents and images, extract content, organize pages, compress, repair and protect PDFs.
- Use the searchable tool catalogue for the available tools; the catalogue is maintained in code rather than replicated in a static list.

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
