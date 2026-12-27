# Changelog

All notable changes to AI Notepad are documented here.

## 1.6.0 — 2026-12-27

- Every open tab — clean files, dirty files, and untitled drafts — is now restored automatically as an open tab after restart.
- Removed the recovery prompt entirely. Orphan autosave entries from a crash are opened silently as dirty tabs.
- Session metadata stores only small tab descriptors (id/name/path/cursor/scroll); file content is never written to localStorage. Dirty/untitled content uses the debounced host autosave store.
- Removed autosave count/size pruning and per-save pruning scans, so open tabs are not deleted just because many tabs are open; closing a tab explicitly drops its snapshot.
- Closing the page now also flushes dirty tab snapshots with a same-origin beacon, reducing the window for losing changes made in the last debounce interval.

## 1.5.2 — 2026-12-21

- Search now waits for Chinese/Japanese/Korean IME composition to finish before searching, so pinyin/intermediate letters no longer trigger transient searches.
- Enter, arrow-key navigation, and search-mode actions are ignored while an IME composition is active.

## 1.5.1 — 2026-12-21

- Search now has three mutually exclusive modes: **Exact search**, **Fuzzy search**, and **Smart search**.
- Fuzzy search was tightened again: no broad arbitrary-character matching; only light typo, prefix, and close-window tolerance.
- Removed the result dropdown/list; matches are highlighted directly in the editor or preview body.
- Search input now appears above the mode buttons, and the compact status line shows the count and Enter hint.

## 1.5.0 — 2026-12-21

- Search is now permanently embedded at the bottom of the right AI sidebar instead of opening as a floating overlay; Ctrl+F focuses the field but is no longer required.
- Added two explicit search modes: **Fuzzy search** (local, moderate typo/token tolerance) and **Smart search** (the current Harness model expands the query by meaning, then searches the document).
- Tightened fuzzy matching: removed broad subsequence matches, limited typos to one edit for normal terms, and narrowed in-token windows.
- Smart search shows semantic expansion terms and marks semantic results in the sidebar.

## 1.4.0 — 2026-12-21

- Replaced the bottom-like editor find panel with a modern top search palette that supports exact and fuzzy matching, snippets, keyboard navigation, and both edit and preview modes.
- Ctrl+F now works in Markdown and HTML previews; preview search is forwarded from the HTML iframe and highlights the matched text in place.
- Moved the Markdown/HTML preview-toggle to the main top toolbar and removed the preview indicator row, so preview content starts at the top; the mode is shown in the status bar instead.
- HTML previews now run scripts, forms, modules, popups, and downloads in the iframe sandbox, so interactive local pages and their buttons work.
- Search and preview bar spacing were adjusted so no toolbar covers the document.

## 1.3.9 — 2026-12-16

- The preview/edit button now sits in a dedicated top bar in Markdown/HTML edit mode, so it no longer overlaps the first lines of text.
- Normal exit, reload, and restart keep last-session dirty files and untitled drafts open via session plus autosave; the browser leave warning was removed, and only drafts not covered by the saved session show the crash-recovery prompt.

## 1.3.8 — 2026-12-04

- Ctrl+wheel (or Cmd+wheel) now zooms the whole rendered HTML preview, including when the iframe has focus; the zoom uses the same font-size setting as the rest of AI Notepad.

## 1.3.7 — 2026-12-03

- F11 now also works while the HTML preview iframe has focus; the iframe forwards the shortcut to the AI Notepad focus-mode handler.

## 1.3.6 — 2026-11-30

- Full-document actions now include **Enrich** (丰富).
- **Summarize** (总结) appends its result after a separator at the end of the document instead of replacing the original.
- **Restructure** now focuses on clearer structure and also generates or refreshes the document title and section headings; the separate Titles action was removed.
- **Outline** was renamed to **Logic** (逻辑), with a prompt focused on logical order rather than heading levels.

## 1.3.5 — 2026-11-30

- F11 toggles browser fullscreen and normal display; unsupported environments show a short warning.
- Empty autosave drafts are no longer offered for recovery, and empty recovery entries are removed from disk.
- Marquee selection in Markdown and HTML previews now opens the same floating AI card as editor selections, anchored to the mouse release point.

## 1.3.4 — 2026-11-26

- Added YAML/YML syntax highlighting in the editor using CodeMirror's YAML language support: keys, strings, comments, numbers, booleans, anchors, tags, document markers, and list punctuation are highlighted.

## 1.3.3 — 2026-11-26

- YAML/YML files are treated as text even when they contain control characters or invalid UTF-8 bytes that the generic binary detector rejects.
- File-association installation now makes unassociated extensions such as `.yaml`, `.yml`, `.json`, and `.toml` open with AI Notepad when Windows has no existing default, without overriding an existing default app.
- Association status now reports a registered fallback/default correctly.

## 1.3.2 — 2026-11-18

- Markdown nested lists now render recursively. Four-space-indented bullets, ordered lists, mixed task items, and deeper levels produce properly nested `<ul>` / `<ol>` structures instead of a flat list.

## 1.3.1 — 2026-11-16

- The floating selection AI card now waits until the selection gesture finishes instead of appearing during the drag.
- Markdown headings can be folded in both the editor and the rendered preview. Fold markers are larger, vertically centered on the editor line, and the preview uses a bare triangle without a square button chrome.
- Open files, active tab, Markdown preview state, cursor and scroll position are restored on the next start.
- Switching between edit and preview keeps the document's last scroll/cursor position.
- Removed editor line numbers; the gutter is now used only for Markdown heading folding.
- The status bar shows selected characters, words, and line count when a selection exists.

## 1.3.0 — 2026-11-14

- Refreshed the whole project introduction, README, market entry, and plugin metadata around the current editor experience.
- Crash-safe autosave, floating preview/edit control, top-toolbar change history, paired selection actions, independent revert, custom accent colour, Markdown-first new files, and clickable association format chips are now presented as one coherent feature set.
- Removed the duplicate hover-description implementation; action buttons use one tooltip path.

## 1.2.3 — 2026-11-14

- Added crash-safe autosave to a bounded on-disk recovery store; it debounces edits, keeps no duplicate full-text copy in memory, and offers restore/discard after restart.
- Moved the preview/edit toggle to a floating control at the top-right of the editor area.
- Moved change history to a prominent top-toolbar button with an active count.
- Removed the duplicate custom tooltip path; action buttons now use a single hover description.

- Selection actions are now paired: more concise/richer, bullets/paragraphs, simpler/more advanced, check grammar/check common sense. Each pair runs immediately and has hover descriptions; paired buttons are centered inside a shared button strip with a relation marker.
- The selection floating card now mirrors the pairs and adds an inline custom-instruction input.
- Added a customizable accent color for paired controls, selection cards and brand details.
- New documents default to Markdown (`.md`).
- File associations now provide clickable format buttons that add or remove extensions and normalize the comma-separated value.
- History can now revert one non-overlapping change while keeping later changes. Overlapping or whole-document follow-up changes are marked as not independently revertible instead of silently discarding later work.
- Full-document quick actions are unchanged.

## 1.2.2 — 2026-11-13

- Renamed the custom-instruction submit action to a neutral “Run” button; custom mode is represented only by the textarea.

## 1.2.1 — 2026-11-13

- Aligned the plugin chrome with DeepSeek Harness theme tokens instead of a separate purple palette; the default `system` theme follows DSH light/dark automatically.
- Added a single top-right preview/edit mode button that works in both directions; removed double-click-to-edit and its hint.
- Replaced the AI preset/custom action picker with immediate-run quick actions, removed the Custom button, and added hover descriptions for selection and full-document actions.
- Kept custom instructions in the textarea with Enter to run, Shift+Enter for a newline, and automatic prompt clearing after each run.

## 1.2.0 — 2026-11-12

- Added Linux/macOS native open/save dialogs (zenity, kdialog, yad, osascript) and cross-platform font discovery, reveal-in-file-manager and graceful association fallbacks.
- Made HTML a first-class document type: HTML preview, CodeMirror HTML syntax highlighting, and `Ctrl+E` preview/edit.
- Reworked HTML preview resource loading: relative CSS, images, fonts and CSS `url()` references are rewritten through an authenticated local asset route instead of resolving against the Harness app URL.
- Replaced the blocking Diff modal with a docked review panel that leaves the editor visible and preserves its scroll position; review opens beside the document.
- Isolated custom instructions from preset actions in both the client and Host prompts, and added output-boundary cleanup for selection rewrites.
- Preview selections in Markdown and HTML can now be mapped back to source offsets and sent to selection AI, including selections crossing inline formatting and HTML entities.
- Markdown and HTML files now open directly in preview mode; HTML previews load disk-backed files through the asset route instead of copying the full document through JSON.
- HTML preview images expose a right-click **Copy original image** action; the image is converted to PNG when needed and written to the clipboard.
- Preview assets are cached briefly and rewritten once per file, reducing repeated HTML render work.
- Selection AI now applies immediately; the AI rail shows **Review change** and **Revert change** for the last result. `Enter` runs the instruction, `Shift+Enter` inserts a newline, and the prompt clears after every run.
- Preset/selection output is normalized so a Markdown heading selection does not gain a duplicate `#` marker.
- Markdown preview HTML is cached by content and rendered through a deferred value; repeated rail/selection updates no longer re-parse the whole document.

## 1.1.8 — 2026-10-31

- Added the **About** panel beside File and View with version, build/update time, feature overview, shortcuts, runtime information, recent updates, usage boundaries and one-click version-info copy.
- Build metadata is injected at bundle time, so the About version and update time follow the actual build.

## 1.1.7 — 2026-10-31

- Replaced the system-font datalist with a searchable font picker: recommended fonts, per-font samples, live typography preview, keyboard navigation and refresh.
- Added `Ctrl+wheel` zoom plus `Ctrl+=`, `Ctrl+-` and `Ctrl+0`; the status bar shows the current size.
- Added `Ctrl+E` preview/edit toggle and double-click-to-edit from the Markdown preview.
- Refreshed the UI: compact menu cluster, gradient brand mark, save pill, card-based AI rail and settings, empty-state features, custom scrollbars and dark variants.

## 1.1.5 — 2026-10-31

- Added Windows per-user file associations: ProgID, `OpenWithProgids`, `RegisteredApplications`, capability declarations and a stable VBS launcher.
- Added the external-open inbox so a running DSH instance receives files opened from Explorer.
- Added file association status, install, remove, restore and Windows Default Apps actions.

## 1.1.0 — 2026-10-31

- Added Markdown preview, whole-document AI operations, batch annotations, recent files, conflict recovery and Windows-1252 support.
- Added the multi-region diff review flow that validates every range before applying one undoable edit.

## 1.0.0 — 2026-10-31

- Initial V1: CodeMirror 6 editor, tabs, native open/save, encoding-preserving I/O, binary protection, selection AI, diff review and persisted display settings.
