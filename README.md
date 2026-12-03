# PaperForge

PaperForge is an open-source desktop PDF editor based on [Paperwing](https://github.com/rohanvijaykumar/paperwing) by Rohan Vijaykumar and [BentoPDF](https://github.com/alam00000/bentopdf) by Alam and contributors. Paperwing is the existing functional application, not a prototype to replace. PaperForge improves that application through repair, architectural reorganization, consolidation, targeted enhancements, and optional native, permission-controlled AI integration through the Model Context Protocol (MCP). All inherited PDF editing, conversion, scanning, signing and document-management capabilities are protected.

**Development status:** PaperForge 1.0 is in development, with Windows and macOS build artifacts available from successful GitHub Actions runs. A public release, installed-app qualification and MCP integration are not yet complete. The inherited source baseline is [`a4c97e5`](https://github.com/thytabakman-jpg/PaperForge/commit/a4c97e59b5dd9361a2474fc84c7a2cc1529a4fe0). The original source history, author credits, [AGPL-3.0 licence](LICENSE), and [third-party notices](NOTICE.md) are retained.

## What PaperForge improves

- **Isolated PDF repair outputs:** each shared qpdf repair uses distinct temporary paths and attempts cleanup after failures, preventing an earlier document's output from being mistaken for the current result.

- **Consistent colour-processing architecture:** greyscale, colour inversion and adjustment workflow nodes share page-rendering code while retaining separate scales, encoders, controls and output dimensions.

- **Shared table extraction:** CSV and Excel workflow conversion use one PDF table traversal and document cleanup lifecycle while retaining their separate export policies.

- **Clearer page-editing state ownership:** blank-page insertion, single-page combination, page division and deletion share a common document-state type family, retaining each tool's existing interface.

- **Consistent text extraction workflows:** PDF-to-text and PDF-to-Markdown share one extraction and download lifecycle, retaining their distinct file formats, conversion options and saved workflow identities.

- **Simpler e-book conversion maintenance:** EPUB, MOBI, FB2 and comic archive workflow inputs share one conversion and file-management lifecycle, preserving their format-specific behaviour.

- **Better-organized workflows:** related page organization and download nodes share coherent source modules, retaining their existing controls, output choices and workflow identities.

- **Simpler Office conversion maintenance:** nine document-conversion workflow types now share one file-input and conversion lifecycle while retaining their existing format choices and workflow identities.

- **Safer exports:** concurrent scans and batch exports with the same filename now receive distinct names without overwriting an existing document.
- **More reliable saving:** ordinary saves remain ordered and atomic; failed saves do not block later attempts.
- **Reliable external-change monitoring:** closed documents no longer leave pending notifications, and filesystem events without filenames still check authorized open documents.
- **More reliable recent history:** atomic replacement of history, cancelled stale taskbar refreshes and graceful handling of unavailable Windows taskbar services.
- **More reliable page splitting:** fractional page numbers and fractional range endpoints are ignored rather than sent to the PDF engine as invalid page indices. Text and image watermarks now share placement logic, retaining their existing controls and appearance.
- **Consistent PDF operations:** shared rotation and page-reversal implementations serve individual tools and workflow nodes; page-selection policies are centralized while retaining their existing tool-specific behaviour.
- **Reliable document recovery:** recovery saves and discards are serialized, metadata is written atomically, and expiry preserves recent recovery pairs. Existing recovery copies remain compatible.
- **Stronger foundation:** shared local file persistence is separated from the desktop controller, making future PDF features easier to test and integrate without weakening the existing file permissions.
- **Simpler PDF viewer maintenance:** identical fonts, character maps and interface images now have one maintained source. Existing viewer paths are restored locally at build time; both viewer implementations and their licences are retained.
- **Independent installation and updates:** PaperForge has its own application identity, installer and update repository. Existing PDF engines and native capabilities remain in place, including bundled LibreOffice conversion assets.

The file-persistence repair passed six local regression tests and the subsequent GitHub test and desktop build workflows. Four shared-asset fixture tests and six document-recovery tests also pass locally. A Windows checkout newline-conversion defect in the shared-asset build has been corrected; complete cross-platform validation runs in GitHub Actions.

## Governing improvement objective

Understand the existing file and subsystem responsibilities before changing them. Repair demonstrable defects, reorganize and consolidate without losing information or behaviour, enhance existing capabilities where the benefit is identifiable, and integrate MCP with the existing application and PDF engines rather than building a parallel system.

The pinned Paperwing source is the functional reference. Retain its features, safety boundaries, cross-platform behaviour, native helpers, licensing and authorship. Use the actual [Take-5](https://github.com/thytabakman-jpg/Take-5) Goal, Architecture, Repair and Consolidate/Compile procedures where available; mark incomplete execution or validation as open rather than substituting a claim of certification. Keep changes narrowly scoped and reversible, preserve existing regression tests, and verify changed behaviour against the inherited baseline before qualification. Build, testing and release serve this objective; they do not replace it.

## Paperwing and PaperForge

| | Paperwing (inherited baseline) | PaperForge |
| --- | --- | --- |
| Desktop PDF workspace and tools | Existing upstream implementation | Inherited; functional regression verification pending |
| Local PDF processing | Existing local processing with some on-demand engine and font downloads | Inherited; LibreOffice included in desktop packaging, pending build verification; no new processing engine |
| Internal architecture | Existing upstream structure | Shared file persistence extracted and tested; broader reassessment remains open |
| MCP | Not established in the inherited release | Planned; not available yet |
| Windows installer | Upstream releases | Development builds available; installed-app qualification pending |

## Installation and development

For a development build, sign in to GitHub and open [PaperForge desktop builds](https://github.com/thytabakman-jpg/PaperForge/actions/workflows/release.yml?query=branch%3Amain). Select a successful run for the desired commit, download the `paperforge-Windows` or `paperforge-macOS` artifact, and extract the archive. On Windows, run the Setup executable or extract the portable package and launch PaperForge.exe. The packages are unsigned development builds, not a qualified public release.

Qualified installers will be listed on [PaperForge Releases](https://github.com/thytabakman-jpg/PaperForge/releases). The download links in the inherited documentation below are **Paperwing downloads**, not PaperForge releases.

To build the current inherited application from the PaperForge source, use Node.js 22 or newer and follow the inherited [build instructions](docs/BUILDING.md), including the native helper requirements for packaging.

```bash
git clone https://github.com/thytabakman-jpg/PaperForge.git
cd PaperForge
npm ci
cd desktop
npm ci
npm run dev
```

The development baseline uses a separate PaperForge application and update identity. Windows installation, runtime behaviour and release artefacts are not yet qualified. Do not distribute it as a verified PaperForge 1.0 release.

## MCP configuration and privacy

MCP is not implemented or enabled in this revision, and there are no PaperForge MCP setup commands yet. The intended design is opt-in local operation through the existing application, access restricted to explicitly authorised documents, protection of original files, and explicit approval for destructive actions and digital signatures. Local PDF processing is distinct from AI inference: an AI client may transmit prompts, selected document content and tool results to its model provider. No ChatGPT connection has been tested.

## Inherited Paperwing documentation

The original upstream README follows, retained verbatim for feature documentation, screenshots, attribution, known network dependencies and technical build context. References to Paperwing, its version numbers, release links and service locations describe the upstream application, not a released PaperForge build.

---

<p align="center">
  <img src="desktop/build/icon.png" alt="Paperwing" width="128" height="128" />
</p>

<h1 align="center">Paperwing</h1>

<p align="center">
  <b>The free, open-source desktop alternative to Adobe Acrobat.</b><br />
  Edit, sign, scan, convert, organize and protect PDFs in a workspace you already know.<br />
  No account. No subscription. No upsells. Your files never leave your computer.<br />
  <sub>Windows · macOS</sub>
</p>

<p align="center">
  <a href="https://paperwingapp.com/#download"><img alt="Download for Windows" src="https://img.shields.io/badge/Download_for-Windows-D7193A?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIgMy41bDguNS0xLjJ2OC4ySDJ6TTExLjUgMi4yTDIyIC44djkuN0gxMS41ek0yIDExLjVoOC41djguMkwyIDE4LjV6TTExLjUgMTEuNUgyMnY5LjdsLTEwLjUtMS40eiIvPjwvc3ZnPg==" height="40" /></a>
  &nbsp;
  <a href="https://paperwingapp.com/#download"><img alt="Download for macOS" src="https://img.shields.io/badge/Download_for-macOS-1d1d1f?style=for-the-badge&logo=apple&logoColor=white" height="40" /></a>
</p>

<p align="center">
  <a href="https://github.com/rohanvijaykumar/paperwing/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/rohanvijaykumar/paperwing?style=flat-square&label=latest&color=D7193A" /></a>
  <a href="LICENSE"><img alt="License: AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-blue?style=flat-square" /></a>
  <img alt="Free forever" src="https://img.shields.io/badge/price-free_forever-2ea44f?style=flat-square" />
  <img alt="No account, no telemetry" src="https://img.shields.io/badge/no_account-no_telemetry-555?style=flat-square" />
  <img alt="Works offline" src="https://img.shields.io/badge/works-offline-555?style=flat-square" />
  <a href="https://github.com/alam00000/bentopdf"><img alt="Built on BentoPDF" src="https://img.shields.io/badge/built_on-BentoPDF-6b5bed?style=flat-square" /></a>
</p>

<p align="center">
  <a href="https://www.producthunt.com/products/paperwing-2?embed=true&amp;utm_source=badge-featured&amp;utm_medium=badge&amp;utm_campaign=badge-paperwing-2" target="_blank" rel="noopener noreferrer"><img alt="Paperwing - The free, open-source alternative to Adobe Acrobat | Product Hunt" width="250" height="54" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1279376&amp;theme=light&amp;t=1791915874874"></a> <a href="https://alternativeto.net/software/paperwing-pdf/about/?utm_source=badge&amp;utm_medium=referral" target="_blank" rel="noopener noreferrer"><img alt="Paperwing PDF | AlternativeTo" width="300" height="54" src="https://alternativeto.net/static/badges/badge-wide-color.svg"></a> <a href="https://www.saashub.com/paperwing-app?utm_source=badge&amp;utm_campaign=badge&amp;utm_content=paperwing-app&amp;badge_variant=color&amp;badge_kind=approved" target="_blank" rel="noopener noreferrer"><img alt="Paperwing App | SaaSHub" width="150" height="50" src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1"></a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/hero-dark.png" />
    <img src="docs/screenshots/hero.png" alt="Paperwing with an annual report open: document tabs, the All tools panel, a highlight and a circle on the page, and page thumbnails" width="100%" />
  </picture>
  <br />
  <sub>Tabs, the All tools panel, a floating toolbar and Acrobat's shortcuts. In light and dark.</sub>
</p>

<p align="center">
  <a href="#scan-straight-into-a-pdf">Scan</a> ·
  <a href="#sign-with-the-digital-id-you-already-have">Sign</a> ·
  <a href="#edit-and-annotate">Edit</a> ·
  <a href="#fill-in-forms-and-print">Forms &amp; print</a> ·
  <a href="#100-tools-beside-your-document">Tools</a> ·
  <a href="#paperwing-vs-acrobat">vs Acrobat</a> ·
  <a href="#download">Download</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#build-from-source">Build</a>
</p>

---

<table>
<tr>
<td width="33%" valign="top">

### 💸 Free, for real

Every feature, for everyone, forever. No trial, no "Pro" tier, no sign-in, no ads, no AI pop-ups.

</td>
<td width="33%" valign="top">

### 🔒 Private by design

Everything runs on your computer, even offline. No account, no analytics, no uploads.

</td>
<td width="33%" valign="top">

### ⌨️ Feels familiar

If you've used Acrobat, you already know it: All tools, Edit / Convert / E-Sign, the same shortcuts.

</td>
</tr>
<tr>
<td width="33%" valign="top">

### 🖨️ Scans from any scanner

USB, Wi-Fi and network scanners, even ones with no driver installed. Preview, crop, clean up, OCR.

</td>
<td width="33%" valign="top">

### ✍️ Signs like the pros

Digital IDs from Windows' certificate store, smart cards, USB tokens or the Mac Keychain. Valid in Acrobat.

</td>
<td width="33%" valign="top">

### ⚡ Fast and light

Opens in about a second, scrolls at 60 fps, never loses your work, and updates itself.

</td>
</tr>
</table>

> [!TIP]
> **New in 1.3:** scanning, signing with the certificates on your computer, copying highlighted text,
> and a fresh look for Home and About. 1.3.1 polishes the scan dialog and dropdowns.
> [All release notes →](https://github.com/rohanvijaykumar/paperwing/releases)

---

## Scan straight into a PDF

**Create ▸ From scanner** opens a dialog like the print dialog, and every scanner shows up once:
WIA and TWAIN on Windows, Image Capture on the Mac, and network scanners that need no driver
(AirScan, eSCL, Mopria).

- **Preview the glass and drag a box** around just the part you want.
- **Both sides**, even on a one-sided feeder. Presets for documents and photos, or save your own.
- **Clean-up built in**: straighten pages, crop to the paper, remove blank pages and backgrounds.
- **Searchable scans** with text recognition (OCR), in a new PDF or added to any PDF you have.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/scan-dark.png" />
    <img src="docs/screenshots/scan.png" alt="The Create PDF from scanner dialog: settings on the left, an invoice on the scanner glass with the crop box around it on the right" width="100%" />
  </picture>
  <br />
  <sub>Preview on a flatbed, with the document found and boxed. Drag the corners to change it.</sub>
</p>

## Sign with the Digital ID you already have

**Use a certificate ▸ Digitally sign**, drag a box, and pick your Digital ID, just like in Acrobat.
Your private key never leaves Windows, the Keychain or the card: the system signs and asks for your
PIN itself. Signatures validate in Acrobat too.

- Windows certificate store, **smart cards and USB tokens**, the macOS Keychain, or a .pfx file
- Choose how the signature looks, lock the document after signing, add a trusted timestamp
- **Validate signatures** tells you who signed, whether anything changed since, and what it means

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/sign.png" alt="Sign with a Digital ID dialog listing a Windows, smart card and USB token Digital ID" /></td>
    <td width="50%"><img src="docs/screenshots/validate.png" alt="Validate signatures showing a signature that is intact, with who signed and when" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Sign</b> with an ID from Windows, a smart card or a token</sub></td>
    <td align="center"><sub><b>Validate</b> any signed PDF</sub></td>
  </tr>
</table>

## Edit and annotate

Change text and images right on the page, then mark it up with highlights, comments, shapes,
drawings, stamps and measurements. Redaction really deletes what's under it.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/edit-text.png" alt="Edit text and images mode on an invoice, in dark mode" /></td>
    <td width="50%"><img src="docs/screenshots/dark.png" alt="An annual report in dark mode with a highlight and the Edit panel open" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Edit text and images</b> in the page</sub></td>
    <td align="center"><sub><b>Annotate</b>, with single-key tools: H, V, S, U, D, X</sub></td>
  </tr>
</table>

## Fill in forms and print

Click a field and type, with a Form fields panel beside it; form scripts run (totals add up, dates
format), sandboxed. Print with a dialog that previews exactly what comes out.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/forms.png" alt="A client intake form filled in on the page, with the Form fields panel" /></td>
    <td width="50%"><img src="docs/screenshots/print.png" alt="The print dialog with a preview of the annual report" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Forms</b>: fill in right on the page</sub></td>
    <td align="center"><sub><b>Print</b>: see exactly what prints</sub></td>
  </tr>
</table>

## 100+ tools beside your document

Convert, compress, OCR, merge, split, reorder, protect, redact, watermark, compare… Every tool opens
in a panel beside your document, works on the file you have open, and never changes your original:
results open in a new tab until you save.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/all-tools.png" alt="The searchable All tools sidebar, filtered by 'pdf to'" /></td>
    <td width="50%"><img src="docs/screenshots/tool-panel.png" alt="The Compress tool running in the side panel next to a contract" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>All tools</b>: search or browse, grouped like Acrobat's</sub></td>
    <td align="center"><sub><b>Tools beside the document</b>, results in a new tab</sub></td>
  </tr>
</table>

<details>
<summary><b>Every tool</b></summary>

- **Edit**: edit text and images, annotate, measure, redact, watermarks, headers and footers, page numbers, Bates numbering, bookmarks, stamps, crop
- **Convert**: PDF to Word, Excel, images, text, Markdown, JSON; Word, Excel, PowerPoint, images, ebooks, email, Markdown and 30+ formats to PDF
- **Scan**: create a PDF from a scanner, insert scanned pages, enhance scanned pages, OCR
- **Organize**: combine, split, reorder, rotate, insert, delete and extract pages; N-up, booklets, attachments, layers
- **E-Sign and forms**: fill in and sign, sign with a Digital ID, validate signatures, timestamps, create forms
- **Optimize and protect**: compress, repair, PDF/A, encrypt, remove restrictions, sanitize, flatten, compare

</details>

## A workspace you'll enjoy

A Home with your recent and starred files, tabs that reopen where you left off, a command palette
(<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>), read mode and full screen, and light and dark themes
that follow your system.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home.png" alt="Home in the light theme, with recommended tools and recent files" /></td>
    <td width="50%"><img src="docs/screenshots/home-dark.png" alt="Home in the dark theme, with recommended tools and recent files" /></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/about.png" alt="About Paperwing with a flowing ribbon of colour and the details on frosted glass" /></td>
    <td width="50%"><img src="docs/screenshots/full-screen.png" alt="Full screen: one page of the annual report on black" /></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><sub><b>Home</b> in light and dark, <b>About</b>, and <b>full screen</b> (<kbd>Ctrl</kbd>+<kbd>L</kbd>)</sub></td>
  </tr>
</table>

<details>
<summary><b>More of the workspace</b></summary>

- Tabbed documents and a Home view with recent and starred files, each with a preview of its first page
- A searchable **All tools** sidebar with pinned and recently used tools on top
- Right rail with comments, bookmarks, thumbnails, find, page navigation, rotate and zoom to any percentage
- Read mode (<kbd>Ctrl</kbd>+<kbd>H</kbd>) and full screen (<kbd>Ctrl</kbd>+<kbd>L</kbd>)
- Documents reopen at the page and zoom you left them at; <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> reopens a closed tab
- Unsaved-change markers, session restore and recovery after a crash
- Batch tools run Compress, Flatten, PDF to Word and more on many files at once
- Native file dialogs and a real Save back to the original file
- PDF thumbnails in File Explorer (Windows), filled-in forms included
- Updates itself on Windows (installer), when you choose **Update**
- Portable mode on Windows: run it from a USB stick, settings stored beside it

</details>

---

## Paperwing vs Acrobat

|                                       | Paperwing          | Acrobat Pro  |
| ------------------------------------- | ------------------ | ------------ |
| Price                                 | **Free, forever**  | Subscription |
| Account required                      | **No**             | Yes          |
| Works offline                         | **Yes**¹           | Partly       |
| Upsell / AI pop-ups                   | **None**           | Frequent     |
| Scan to PDF, with OCR                 | **Yes**            | Yes          |
| Sign with smart cards and Digital IDs | **Yes**            | Yes          |
| Open source                           | **Yes (AGPL-3.0)** | No           |
| Portable (no install) on Windows      | **Yes**            | No           |
| Acrobat-style workspace and shortcuts | **Yes**            | —            |

<sub>¹ A few tools fetch their engine once on first use; see [Privacy](#privacy). Paperwing isn't
affiliated with Adobe ([Trademarks](#trademarks)) or with PaperWingPDF, a separate set of browser tools.</sub>

## Download

Get it from **[paperwingapp.com](https://paperwingapp.com/#download)**, which picks the right file for
your computer, or from **[Releases](https://github.com/rohanvijaykumar/paperwing/releases/latest)**.

| Platform                 | File                                       | Notes                                                  |
| ------------------------ | ------------------------------------------ | ------------------------------------------------------ |
| **Windows**, installer   | `Paperwing-Setup-<version>-x64.exe`        | Start-menu entry, opens your PDFs, updates itself      |
| **Windows**, portable    | `Paperwing-Portable-<version>-win-x64.zip` | Unzip and run `Paperwing.exe`; settings stay beside it |
| **macOS**, Apple Silicon | `Paperwing-<version>-mac-arm64.dmg`        | M1, M2, M3, M4 and later                               |
| **macOS**, Intel         | `Paperwing-<version>-mac-x64.dmg`          | Intel Macs                                             |

Paperwing isn't code-signed yet, so Windows and macOS warn the first time you open it.
[Installation](docs/INSTALL.md) has the one-time steps.

## FAQ

<details>
<summary><b>Is Paperwing the same as PaperWingPDF?</b></summary>

No. Paperwing is this desktop app for Windows and macOS. PaperWingPDF (paperwingpdf.com) is a
separate set of browser-based PDF tools by a different developer; the two projects aren't connected.
Paperwing is distributed only through [paperwingapp.com](https://paperwingapp.com) and this
repository's [Releases](https://github.com/rohanvijaykumar/paperwing/releases).

</details>

<details>
<summary><b>Which scanners work?</b></summary>

Almost all: anything with a WIA or TWAIN driver on Windows (64- and 32-bit), anything Image Capture
sees on the Mac, and network scanners that speak AirScan / eSCL / Mopria, which need no driver at all
(found automatically or added by IP address). For scanners that only work with their own app, such
as ScanSnap, **Import from a scanner app** picks up what that app saves.

</details>

<details>
<summary><b>Can I sign with my smart card, USB token or company certificate?</b></summary>

Yes. Paperwing lists the Digital IDs in the Windows certificate store or the macOS Keychain,
including the ones on smart cards and USB tokens, and the system signs with them, so the private key
never leaves the card or store. You can also use a .pfx / .p12 file or create a self-signed ID.

</details>

<details>
<summary><b>Do I need to install LibreOffice for Word, Excel and PowerPoint?</b></summary>

No. The first time you convert an Office file, Paperwing downloads the engine once (about 75 MB)
from this repository's Releases and checks it against a SHA-256 hash. It's left out of the installer
to keep the download small.

</details>

<details>
<summary><b>Does redaction actually remove the content?</b></summary>

Yes. The text and graphics under a redaction are deleted from the page, not just covered. To strip
metadata such as the author and title too, use the **Sanitize** tool.

</details>

<details>
<summary><b>Why does Windows or macOS warn me when I open it?</b></summary>

Paperwing isn't code-signed yet, and both systems warn about any unsigned app. The full source is
here, and you can [build it yourself](#build-from-source).

</details>

<details>
<summary><b>Does it work offline?</b></summary>

Yes. The exceptions are the one-time downloads listed under [Privacy](#privacy): the Office
conversion engine, and OCR in languages other than English. The other engines (PyMuPDF,
Ghostscript, coherentpdf, Tesseract with English…) come with the app.

</details>

## Keyboard shortcuts

Paperwing mirrors Acrobat's defaults (⌘ instead of Ctrl on macOS). The full list is in
**[docs/SHORTCUTS.md](docs/SHORTCUTS.md)** and in the app under **Help ▸ Keyboard shortcuts**.

<details>
<summary><b>A few favourites</b></summary>

| Action                                 | Shortcut                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Open / Save / Save as                  | <kbd>Ctrl</kbd>+<kbd>O</kbd> · <kbd>Ctrl</kbd>+<kbd>S</kbd> · <kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>S</kbd>               |
| Print                                  | <kbd>Ctrl</kbd>+<kbd>P</kbd>                                                                                              |
| Find / find next                       | <kbd>Ctrl</kbd>+<kbd>F</kbd> · <kbd>F3</kbd>                                                                              |
| Zoom in / out / fit page / actual size | <kbd>Ctrl</kbd>+<kbd>=</kbd> · <kbd>Ctrl</kbd>+<kbd>-</kbd> · <kbd>Ctrl</kbd>+<kbd>0</kbd> · <kbd>Ctrl</kbd>+<kbd>1</kbd> |
| Rotate view                            | <kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>+</kbd> / <kbd>-</kbd>                                                              |
| Page thumbnails / tools panel          | <kbd>F4</kbd> · <kbd>Shift</kbd>+<kbd>F4</kbd>                                                                            |
| Highlight · comment · draw · text box  | <kbd>U</kbd> · <kbd>S</kbd> · <kbd>D</kbd> · <kbd>X</kbd>                                                                 |
| Read mode · full screen                | <kbd>Ctrl</kbd>+<kbd>H</kbd> · <kbd>Ctrl</kbd>+<kbd>L</kbd>                                                               |
| Search tools and commands              | <kbd>Shift</kbd>+<kbd>Ctrl</kbd>+<kbd>P</kbd>                                                                             |

</details>

## Privacy

All PDF processing happens on your computer. Paperwing has no accounts, analytics or telemetry, and
goes online only for updates and a few one-time engine downloads.

<details>
<summary><b>Every network request it makes</b></summary>

- **Updates:** a check of this repository's Releases every time Paperwing starts and every two hours
  while it's open (you can turn it off in **Preferences**). Nothing downloads until you choose to:
  the Windows installer then installs it; the portable build and macOS download the right file.
- **Word, Excel and PowerPoint to PDF** download the LibreOffice engine (about 75 MB, once) from this
  repository's Releases, checked against a SHA-256 hash.
- **Timestamps** (and digital signatures with one) contact the timestamp server you pick, sending only
  a hash of the document.
- **Signing with a certificate** and **Validate signatures** may fetch a certificate's issuers and
  revocation status from the addresses written in the certificate.
- **Scanning** talks only to your scanner: over USB, or on your local network for network scanners.
- **OCR** in English works offline. Other languages download their Tesseract data (a few MB each) from
  jsDelivr on first use; for non-Latin scripts, the font for the text layer comes from a CDN.
- **Fallback fonts** for text in fonts a document doesn't embed: the Latin one ships with Paperwing;
  others (Chinese, Japanese, Korean, Arabic, Hebrew) download from a CDN the first time they're needed,
  as does the Latin font in the **Edit text** tool.

</details>

## How Paperwing works

Paperwing is a fork of BentoPDF, whose tools process PDFs with open-source libraries compiled to
WebAssembly. It keeps BentoPDF's code unchanged and adds an Acrobat-style workspace and a desktop
app around it.

<details>
<summary><b>The layers</b></summary>

| Layer           | What it does                                                                                                                                  | Code                            |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| **BentoPDF**    | All PDF work: the 100+ tools, plus the document viewer (EmbedPDF on PDFium), pdf-lib, PDF.js, qpdf, Tesseract OCR, LibreOffice and more       | `src/js`, `src/pages`, `public` |
| **Workspace**   | The Acrobat-style interface: tabs, Home, the searchable tools sidebar, the viewer workspace, forms, printing, scanning, signing, shortcuts    | `app.html`, `src/acro/`         |
| **Integration** | Restyles every BentoPDF tool page (light/dark, Acrobat look) and connects it to the workspace: passes the open file in and catches the result | `src/reskin/`, `reskin/`        |
| **Desktop app** | Electron: serves the built app from disk, native dialogs, printing, scanners and certificate stores (native helpers), portable mode           | `desktop/`                      |

When you pick a tool, Paperwing loads that BentoPDF tool page beside the document and hands it your
file; the result opens in a new tab or saves where you choose. Apart from two lines in
`vite.config.ts` and a handful of security fixes (listed in
[docs/UPSTREAM-PATCHES.md](docs/UPSTREAM-PATCHES.md)), BentoPDF's code is included unmodified, so new
BentoPDF releases merge in directly.

</details>

## Build from source

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/rohanvijaykumar/paperwing.git
cd paperwing
npm ci                      # BentoPDF dependencies
cd desktop && npm ci        # desktop shell dependencies
npm run dev                 # build the web app and launch Paperwing
```

Packaging, testing and releases are covered in **[docs/BUILDING.md](docs/BUILDING.md)**.

## Credits

Paperwing is built on **[BentoPDF](https://github.com/alam00000/bentopdf)** by
[Alam](https://github.com/alam00000) and contributors, which provides every tool and all of the PDF
processing. If Paperwing is useful to you, please consider
**[sponsoring BentoPDF's author](https://github.com/sponsors/alam00000)** ❤️

Third-party notices are in [NOTICE.md](NOTICE.md); BentoPDF's original README is in
[docs/BENTOPDF.md](docs/BENTOPDF.md).

## Contributing

Bug reports, ideas and pull requests are welcome: see **[CONTRIBUTING.md](CONTRIBUTING.md)**. If
Paperwing saves you an Acrobat subscription, a ⭐ helps other people find it.

## License

**[GNU Affero General Public License v3.0](LICENSE)**, the same as BentoPDF. You're free to use, study,
modify and share it; if you distribute a modified version, its source must be available under the
same license.

## Trademarks

Adobe and Acrobat are registered trademarks of Adobe Inc. Paperwing is not affiliated with, endorsed
by or sponsored by Adobe; the names are used only to describe what Paperwing is an alternative to.
Paperwing contains no Adobe code, logos, icons or fonts.

---

<p align="center">
  <img src="desktop/build/icon.png" alt="" width="28" height="28" /><br />
  <sub>Made by <a href="https://rohanvijaykumar.cv">Rohan Vijaykumar</a> and contributors · <a href="https://paperwingapp.com">paperwingapp.com</a></sub>
</p>
