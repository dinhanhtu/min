First release of this fork of [minbrowser/min](https://github.com/minbrowser/min), based on upstream v1.35.7 (fork point `forked-from-minbrowser-min`).

## New

- **Passkeys:** when a site offers several passkeys, Min asks which account to use.
- **Notifications:** the notification permission you grant is remembered per site.
- **Auto-hide toolbar** (Settings): the toolbar slides away and comes back when you move to the top edge.
- **Vim browsing keys** (Settings): `j`/`k` scrolling, `gg`/`G`, `H`/`L` history, `f` link hints and more.
- **Vim editing in text fields** (Settings): insert, normal and visual modes with motions, operators, counts, registers and undo. The current mode shows in the toolbar.
- **Grammar and spelling check** (Settings): runs fully offline with [Harper](https://writewithharper.com/); nothing you type leaves the browser.

All of the settings above except passkeys and notifications are off by default.

## Installing

Pick the file for your system below: `.deb` / `.rpm` for Linux, `-setup.exe` or the `.zip` for Windows, the `.zip` for macOS (Intel or Apple silicon). The builds are not code-signed, so Windows SmartScreen and macOS Gatekeeper will warn on first launch.
