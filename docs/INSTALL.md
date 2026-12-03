# Installing PaperForge

## Development builds

PaperForge 1.0 is in development. Sign in to GitHub, open [Desktop builds](https://github.com/thytabakman-jpg/PaperForge/actions/workflows/release.yml?query=branch%3Amain), and select a successful run for the desired commit. Download the Windows or macOS artifact and extract it. Public qualified installers will be listed on [Releases](https://github.com/thytabakman-jpg/PaperForge/releases).

These development builds are unsigned. Verify the repository, build commit and available checksums before running them. Do not bypass OS warnings for an unverified download.

## Windows

Windows 10 or 11, 64-bit. Run the PaperForge Setup executable, or extract the portable ZIP and launch PaperForge.exe. The portable application can keep settings in a writable PaperForge Data folder beside the executable. Preserve that folder when replacing a portable installation. To set the default PDF application, use Windows Settings > Apps > Default apps.

## macOS

macOS 12 or later. Choose the DMG matching your processor (arm64 for Apple Silicon, x64 for Intel). Open the disk image and drag PaperForge into Applications. Unsigned builds may be restricted by Gatekeeper.

## Offline use

The desktop packaging includes the LibreOffice conversion assets, PDF engines and English OCR data. Additional OCR languages and fonts can need a first-use network connection. Certificate timestamps, online revocation checks and software updates can require network access. See [Building](BUILDING.md) for packaging details and [Security](../SECURITY.md) for the trust boundary.

## Updating and removing

Check the in-app Help menu and Preferences for updates. Use only PaperForge's own release feed, not Paperwing installers. Development artifacts are not published update releases. For portable updates, retain your data folder. To uninstall an installed app, use the OS application removal interface; for a portable copy, remove its directory after saving any data and documents you need.

[Historical upstream instructions](https://github.com/thytabakman-jpg/PaperForge/tree/3da7685584c1c87bdb3ec75ea6803684b1fc44fe/docs/INSTALL.md) are retained in Git history, not as current PaperForge guidance.
