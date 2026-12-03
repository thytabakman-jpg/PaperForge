# PaperForge architecture

PaperForge preserves the existing desktop application and its inherited PDF processing engines. The following layers have distinct ownership.

| Layer | Source | Responsibility |
| --- | --- | --- |
| Desktop workspace | app.html, src/acro/ | Tabs, document workspace, tool selection, shortcuts, viewer interaction |
| PDF tool implementation | src/js/, src/pages/ | PDF processing, individual tool controls, workflow execution |
| Integration | src/reskin/, reskin/ | Tool frame theming, document/result transfer, desktop adaptation |
| Electron host | desktop/ | Native dialogs, local file persistence, recovery, monitoring, printing, scanners, certificates and packaging |
| Shared assets | public/, vendor/ | Runtime resources, engines and interface translations |
| Build and verification | scripts/, .github/workflows/, src/tests/, desktop/tests/ | Build contracts and regression evidence |

## Authority boundaries

- Tool identity and metadata are maintained in src/js/config/tool-catalog.mjs and consumed by the desktop catalogue in src/acro/catalog.ts.
- Desktop application release version belongs to desktop/package.json, not the inherited root package.
- The file bridge is exposed to the workspace origin, not to individual tool frames. See [Security](../SECURITY.md).
- Documentation explains current behaviour but is not a second executable configuration authority. Application translations in public/locales and translations are separate from the retired documentation website.

For implementation and packaging instructions, see [Building](BUILDING.md). For upstream integration, see [Upstream patches](UPSTREAM-PATCHES.md).
