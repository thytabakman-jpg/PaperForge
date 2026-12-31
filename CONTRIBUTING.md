# Contributing to PaperForge

PaperForge preserves upstream authorship and inherited functionality while allowing justified improvements to the existing application. The following policy governs current PaperForge contributions; the upstream guidance below is retained for reference and does not prohibit authorized repairs to inherited code.

## Governing improvement objective

Understand the existing file and subsystem responsibilities before changing them. Repair demonstrable defects, reorganize and consolidate without losing information or behaviour, enhance existing capabilities where the benefit is identifiable, and integrate MCP with the existing application and PDF engines rather than building a parallel system.

The pinned Paperwing source is the functional reference. Retain its features, safety boundaries, cross-platform behaviour, native helpers, licensing and authorship. Use the actual [Take-5](https://github.com/thytabakman-jpg/Take-5) Goal, Architecture, Repair and Consolidate/Compile procedures where available; mark incomplete execution or validation as open rather than substituting a claim of certification. Keep changes narrowly scoped and reversible, preserve existing regression tests, and verify changed behaviour against the inherited baseline before qualification. Build, testing and release serve this objective; they do not replace it.

## Inherited Paperwing contribution guidance (historical reference)

The following upstream instructions are preserved for provenance and compatibility. For PaperForge contributions, the governing improvement objective above and current PaperForge architecture, security and build documentation take precedence where instructions differ. References below to Paperwing issue trackers, release identity or strict upstream editing restrictions are not PaperForge operating rules.

### Original Paperwing contribution guidance

Thanks for helping make Paperwing better! Bug reports, ideas, documentation fixes and pull requests
are all welcome.

## Reporting bugs and suggesting features

Use the [issue templates](https://github.com/rohanvijaykumar/paperwing/issues/new/choose). For bugs,
please include your Paperwing version (**Menu ▸ About Paperwing**), your OS, the steps to reproduce,
and — if you can share it — a PDF that shows the problem.

**Engine or interface?** Paperwing's PDF tools come from [BentoPDF](https://github.com/alam00000/bentopdf).
If a tool produces the wrong _output_ (e.g. a conversion loses formatting), the fix usually belongs
upstream; open the issue here anyway and we'll help route it. Problems with the workspace, themes,
shortcuts, installers or anything that looks wrong are Paperwing issues.

## Development setup

See [docs/BUILDING.md](docs/BUILDING.md). In short:

```bash
npm ci && (cd desktop && npm ci)
cd desktop && npm run dev
```

## Guidelines

- **Leave BentoPDF's code untouched.** Paperwing code lives in `app.html`, `src/acro/`, `src/reskin/`,
  `reskin/` and `desktop/`. Avoid editing BentoPDF's files under `src/js`, `src/pages`, `public/`
  etc. — style or hook them from the integration layer instead, so upstream updates merge cleanly.
  Improvements to the tools themselves are best contributed to BentoPDF directly.
- **Follow the design language.** New UI should match the existing Acrobat-style look in both light
  and dark themes: use the CSS tokens (`--surface`, `--text`, `--accent`… in the shell, `--rs-*` in
  tool pages), 32 px controls, pill-shaped buttons and the Source Sans 3 typeface.
- **Keep it light and private.** No telemetry, accounts, trackers or heavyweight dependencies.
- **Shortcuts** are defined once in `src/acro/keymap.ts`; run `npm run docs:shortcuts` in `desktop/`
  to regenerate `docs/SHORTCUTS.md` after changing them.
- **Test your change:** `npx tsc --noEmit -p .`, `npx vitest run`, and the end-to-end suite
  (`npm run test:e2e` in `desktop/`) for interface changes. Add tests for new behaviour.
- Pre-commit hooks run ESLint and Prettier on staged files.

## Pull requests

1. Fork the repository and create a branch from `main`.
2. Make focused commits with clear messages.
3. Describe what changed and why, with screenshots for visual changes (light and dark).
4. Make sure the checks pass.

By contributing you agree that your contributions are licensed under the project's
[AGPL-3.0 license](LICENSE).

## Code of conduct

Please be kind and constructive. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

### UI text catalog

When adding or changing translated interface text, run `npm run i18n:extract` and include the generated `translations/ui-source.json` changes. Use `npm run i18n:check` to verify catalog keys without modifying files before committing. The automated tests enforce the same key contract.
