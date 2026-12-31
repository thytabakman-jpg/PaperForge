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

## AI implementation entry points

Choose the owning layer before editing. The entry points below are directly traceable source files, not a replacement for inspecting imports and call sites.

| Task | Start with | Follow through |
| --- | --- | --- |
| Workspace tabs, tool selection and document interactions | `src/acro/app.ts` | `src/acro/catalog.ts`, `src/acro/viewer.ts`, related `src/acro/` modules |
| Tool names, descriptions and category placement | `src/js/config/tool-catalog.mjs` | `src/js/config/tools.ts`, `src/acro/catalog.ts` |
| Keyboard behaviour | `src/acro/keymap.ts` | `src/acro/app.ts`, generated `docs/SHORTCUTS.md` |
| Desktop-to-Electron API | `src/acro/desktop.ts` | `desktop/preload.cjs`, `desktop/main.cjs` and IPC validation |
| Native application lifecycle, file access and security | `desktop/main.cjs` | `desktop/preload.cjs`, `SECURITY.md`, `desktop/tests/` |
| Certificate signing | `desktop/certs.cjs` | Native certificate helpers, signing tests and desktop bridge |
| Web build and packaging | `desktop/scripts/build-web.mjs` | `vite.config.ts`, `desktop/package.json`, `docs/BUILDING.md` |
| End-to-end regression tests | `desktop/tests/e2e.test.mjs` | `src/tests/paperwing-shell.test.ts` and task-specific tests |

A file's size is not evidence of poor architecture. Evaluate coherent responsibility boundaries, ordering, contracts and navigation inside the file before proposing splits. Source edits require focused tests and release checks; this map alone does not establish qualification.

## Authority boundaries

- Tool identity and metadata are maintained in src/js/config/tool-catalog.mjs and consumed by the desktop catalogue in src/acro/catalog.ts.
- Desktop application release version belongs to desktop/package.json, not the inherited root package.
- The file bridge is exposed to the workspace origin, not to individual tool frames. See [Security](../SECURITY.md).
- Documentation explains current behaviour but is not a second executable configuration authority. Application translations in public/locales and translations are separate from the retired documentation website.

For implementation and packaging instructions, see [Building](BUILDING.md). For upstream integration, see [Upstream patches](UPSTREAM-PATCHES.md).
