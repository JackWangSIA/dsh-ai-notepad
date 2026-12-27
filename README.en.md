# AI Notepad

[中文](README.md) | [English](README.en.md)

[![CI](https://github.com/JackWangSIA/dsh-ai-notepad/actions/workflows/ci.yml/badge.svg)](https://github.com/JackWangSIA/dsh-ai-notepad/actions/workflows/ci.yml)

<p align="center">
  <img src="assets/icon-180.png" width="112" alt="AI Notepad">
</p>

<p align="center">
  <strong>An AI-native text editor for DeepSeek Harness.</strong><br>
  Open any text file, change only what you select, and never lose a draft to a crash.
</p>

## Why AI Notepad

AI Notepad is not a full IDE, and it is not a Markdown-only previewer. It is the editor you open in DeepSeek Harness to read a log, fix a README, polish a paragraph, change a JSON value, or inspect a YAML config.

It combines three things that usually live in separate tools:

- **A real text editor** for any file that can be detected as text.
- **Selection-scoped AI** that changes the part you chose instead of rewriting the whole document.
- **Crash-safe autosave and independent history** so experimentation stays reversible.

## Features

### Editing and files

- Open, edit, save, and Save As through native pickers on Windows, Linux, and macOS; dropped files also open.
- Multi-tab CodeMirror 6 editing with undo/redo, find, wrapping, and Markdown heading folding.
- Automatic detection of UTF-8, UTF-8 BOM, UTF-16 LE/BE, GB18030/GBK, and Windows-1252. Saving preserves the original encoding, BOM, and dominant line ending.
- Binary files are rejected before they can be corrupted.
- A SHA-256 compare-before-write guard refuses to overwrite a file that another program changed while it was open.
- New documents start as Markdown (`.md`). The next start restores open files, the active tab, cursor, and scroll positions; ordinary dirty files and untitled drafts remain open in tabs as well.
- The status bar shows selected characters, words, and lines.
- Markdown supports recursive nested lists, task lists, and heading folding. Line numbers are intentionally absent.
- YAML / YML files have syntax highlighting for keys, strings, comments, numbers, booleans, anchors, tags, and document markers.

### Selection AI

Select text and use the floating card or the AI rail. Both expose the same four pairs:

| Pair | What it does |
|---|---|
| **More concise / Richer** | Compress the selection, or add useful detail |
| **Bullets / Paragraphs** | Turn prose into a list, or turn fragments into natural paragraphs |
| **Simpler / More advanced** | Use plain language, or use more precise and sophisticated wording |
| **Check grammar / Check common sense** | Fix grammar only, or prioritise factual, logical, and common-sense issues |

- Quick-action buttons run immediately. Hover a button for a short description.
- The floating card works in the editor and in Markdown/HTML previews, anchored near the mouse release point.
- The floating card and the rail both accept custom requests: `Enter` runs, `Shift+Enter` inserts a newline.
- Prompts clear after every run.

### Whole-document AI

The **Whole document** section in the AI rail provides seven actions:

| Action | What it does |
|---|---|
| **Polish** | Improve wording, flow, and expression while preserving meaning and facts. |
| **Concise** | Compress the text, keep the core information, and remove repetition and filler. |
| **Enrich** | Add detail, examples, or explanation without changing the original meaning. |
| **Proofread** | Fix grammar, typos, punctuation, and obvious expression problems. |
| **Restructure** | Reorganise sections, paragraphs, and order for clearer structure, and generate or refresh the title and section headings. |
| **Logic** | Reorganise the whole document from a logical perspective, clarifying arguments, evidence, and paragraph relationships. |
| **Summarize** | Extract the core content and append the summary to the end of the document instead of replacing the original. |

The summary is appended after a separator, and the original document is preserved. The change remains independently revertible.

### Review and history

- AI edits apply immediately; the rail keeps **Review change** and **Revert change** for the latest result.
- Review uses a non-blocking diff. `Ctrl+Z` remains available.
- Every AI change is recorded per document. The history button in the top toolbar shows the change count.
- Revert an older **non-overlapping** change and later changes stay intact.
- If a change overlaps later content, or a whole-document change is followed by more edits, it is marked **not independently revertible** instead of silently discarding later work.

### Keep every open tab

Every tab that has not been closed is part of the next session: saved files, dirty files, and untitled drafts all reappear automatically on the next plugin start, with no recovery prompt.

- After about one second of inactivity, dirty content is written to the host autosave directory `~/.dsh/ai-notepad/autosave/`.
- localStorage stores only small session metadata (tab order, names, paths, cursor, scroll position, and snapshot ids), never file bodies, keeping browser storage fast.
- Saved files are re-read from disk on restart; dirty files and untitled drafts are restored from the host autosave copy as dirty tabs.
- Orphan autosave snapshots left by a crash are silently restored as tabs instead of opening a recovery dialog.
- Open tabs are not pruned by fixed 20-entry or 64 MiB limits; closing a tab drops its snapshot, and a normal save drops its copy as well.
- A same-origin beacon flushes dirty-tab snapshots when the page is closing, narrowing the last debounce window.
- Recovery never overwrites the original file; a normal save remains the source of truth.

### Markdown and HTML preview

- Markdown and HTML open in preview mode by default.
- The preview/edit toggle sits in the main toolbar; the active preview mode is shown in the status bar, so no preview label row occupies the top of the document. `Ctrl+E` also works.
- Search lives permanently at the bottom of the right AI sidebar; `Ctrl+F` only focuses it.
- The input is above the mode buttons, with three mutually exclusive modes: **Exact search** (literal), **Fuzzy search** (only very light typo/form tolerance), and **Smart search** (the current Harness model interprets the query and expands synonyms/related concepts).
- CJK IME composition is respected: pinyin/intermediate letters are not searched until composition is committed; Enter and arrow navigation are also ignored while composing.
- No result dropdown: matches are highlighted directly in the editor or preview body; the compact status line shows the count and jump hint.
- Use `↑` / `↓` or `Enter` / `Shift+Enter` to jump between results in edit mode, Markdown preview, and HTML preview.
- Switching modes preserves the last scroll and cursor position.
- Markdown headings have fold controls in preview; the editor exposes the same headings through fold gutters. Nested lists render recursively by indentation.
- Markdown preview HTML is cached by content, so selection and rail updates do not re-parse the whole document.
- Markdown raw HTML is escaped; the renderer uses a conservative CommonMark subset.
- HTML preview rewrites relative `href`, `src`, `srcset`, inline CSS, and linked CSS `url()` references through an authenticated local asset route. Relative CSS, images, and fonts resolve from the HTML file's directory.
- HTML previews run scripts, forms, popups, and downloads inside the sandbox, so interactive local pages and their buttons work; only open trusted local HTML files.
- Select text in a preview to open the same floating AI card as in the editor; selections are mapped back to Markdown/HTML source through several matching passes.
- `Ctrl + wheel` / `Command + wheel` zooms the whole rendered HTML preview, including when the iframe has focus.
- Right-click an image in an HTML preview and choose **Copy original image** to put it on the clipboard.

### Focus mode

Press `F11` to enter or leave AI Notepad focus mode:

- The file editing area expands to the full screen.
- The DSH left sidebar, right AI rail, the top AI Notepad title/menu bar, and the file tab strip are hidden.
- The bottom status bar remains.
- `F11` also works when the HTML preview iframe has focus.
- If the desktop environment does not permit the browser Fullscreen API, a fixed overlay provides the same focus effect.

### Appearance and settings

- Surfaces, labels, borders, status colors, and the brand accent come from DSH theme tokens.
- The default `system` theme follows DSH light/dark.
- A separate **accent color** highlights paired buttons, selection cards, file-format chips, and the brand mark. Pick a preset or use the colour picker; the setting is persisted locally.
- New files default to Markdown; file associations use clickable format chips (`.md`, `.txt`, `.json`, `.html`, `.css`, `.js`, `.py`, `.ps1`, `.log`, `.yaml`, `.csv`, and more) that add or remove extensions and normalise the comma-separated list.
- For extensions with no existing default program, installing associations makes AI Notepad the opener; an existing default program is not overwritten.

### Native integration

- Windows per-user file associations: ProgID, `OpenWithProgids`, `RegisteredApplications`, and a lightweight VBS launcher that delivers paths to the running Harness through the plugin inbox.
- Windows 10/11 protects the default-app choice with a per-user `UserChoice` hash. AI Notepad registers a real Open With entry; if the system keeps an old choice, confirm **Always use this app** once in Explorer.
- Linux foreground Open/Save uses `zenity`, `kdialog`, or `yad`; reveal uses the FreeDesktop `FileManager1` D-Bus API with an `xdg-open` fallback.
- macOS uses `osascript` for Open/Save and `open -R` for reveal.
- System associations are Windows-only; the association panel explains this and hides install/remove actions elsewhere.

## Install

From the plugin market once the listing is live. The market entry uses the version-free GitHub Release tarball, so npm is not required.

From GitHub:

```bash
dsh plugin --profile web add JackWangSIA/dsh-ai-notepad
```

Prebuilt tarball:

```text
https://github.com/JackWangSIA/dsh-ai-notepad/releases/latest/download/dsh-ai-notepad.tgz
```

On DSH Desktop, prefer **Plugins → Add plugin** with the repository URL. The `desktop` profile is managed by the app; do not edit it with the CLI by hand.

## Quick start

1. Open AI Notepad from the sidebar or the plugin panel.
2. Press `Ctrl+N` for a new Markdown file, or drop a text file into the editor.
3. Select a sentence or paragraph and choose a paired action, or type your own request in the floating card.
4. Review the applied change in the rail, or open **Change history** in the top toolbar.
5. `Ctrl+E` toggles preview/edit for Markdown and HTML.
6. Press `F11` for a file-only focus mode.

## Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+S` / `Ctrl+Shift+S` | Save / Save As |
| `Ctrl+Z` / `Ctrl+Y` | Undo / Redo |
| `Ctrl+F` | Find |
| `Ctrl+E` | Toggle Markdown / HTML preview and edit |
| `Ctrl+wheel`, `Ctrl+=`, `Ctrl+-`, `Ctrl+0` | Font zoom in / out / reset |
| `Ctrl+wheel` inside HTML preview | Zoom the whole rendered HTML page |
| `Ctrl+Alt+1..4` | Selection concise / polish / expand / proofread |
| `F11` | Toggle AI Notepad focus mode (file area only) |
| `Enter` | Run a custom instruction |
| `Shift+Enter` | Newline in the rail instruction box |

## Platform support

- **Windows:** native pickers, font enumeration, file associations, reveal.
- **Linux:** native pickers when `zenity`/`kdialog`/`yad` is installed; `fc-list` fonts; FreeDesktop reveal; editing works without associations.
- **macOS:** `osascript` pickers; `fc-list` fonts when available; `open -R` reveal; editing works without associations.

## Architecture

- `lib/index.js` — Host half. Authenticated `/api/ai-notepad/*` routes, bounded file I/O, encoding, conflict guards, autosave store, LLM calls, Windows registry, inbox watcher, pickers, and font enumeration.
- `src/` — Client source. `app.jsx` renders the page, `editor.jsx` owns CodeMirror, `store.js` owns tabs/AI/review/history/autosave/settings, and `diff.js` / `markdown.js` are pure helpers.
- `lib/client.js` — generated classic ModuleLoader bundle (React stays external).
- `lib/scripts/` — native file pickers, font enumeration, and the Windows external-open launcher.
- `scripts/build.mjs` — esbuild bundle step.
- `test/` — Host route and encoding tests, VBS/inbox delivery, store AI/history/autosave tests, ModuleLoader load, and server-render tests.

## Development

```powershell
$node = "$env:USERPROFILE\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$pnpm = "$env:USERPROFILE\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs"
& $node $pnpm install --ignore-scripts --dir .
& $node scripts/build.mjs
& $node --test test/*.test.mjs
```

Install the absolute directory with the Harness `plugin_manager` `install_bundle` action. Do not copy files into the profile manually.

Before publishing, run `pnpm run check:release` and follow the [release checklist](docs/RELEASING.md) to keep the README, GitHub description, release notes, and the plugin About page in sync.

## Limits and security

- Individual file read limit: 64 MiB. Files over 16 MiB show a large-file warning.
- Whole-document AI context is about 120k characters; very long documents omit the middle context.
- History is per document and session-only. It is not persisted across restarts; autosave covers draft recovery, not the history ledger.
- HTML previews execute scripts, forms, popups, and downloads from local HTML inside the sandbox, so they are not a safe sandbox for untrusted pages; only open trusted local HTML files.
- External images in HTML previews may fail to copy because of browser CORS rules.
- Autosave copies preserve open-tab state and are not a substitute for saving; a normal save is still the source of truth. Closing a tab clears its copy.

## License

[MIT](LICENSE) © 2026 Wang Heran
