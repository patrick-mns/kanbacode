# Example Product Board

## Inbox
- [ ] Capture customer feedback from the latest demo #research @marina [date: 2026-05-22 14:30] [Notes](./README.md)
  - [ ] Pull the strongest quotes
  - [ ] Identify recurring workflow friction
- [ ] Explore AI intent metadata for future planning #ai @patrick
- [ ] Collect ideas for board templates #templates [owner: ana]

## Backlog
- [ ] Add optional board settings #settings @patrick [due: 2026-06-04 11:00]
  - [ ] Define supported settings keys
  - [ ] Decide where settings should live
- [ ] Add command to duplicate a board template #templates @ana
- [ ] Consider board export options for sharing status updates #export @marina [data: 2026-06-07 16:00]

## Ready
- [ ] Refine responsive column widths #ui @patrick @2026-05-23T09:30
  - [x] Test narrow webview
  - [x] Test collapsed columns
  - [ ] Check wide desktop spacing
- [ ] Add smoke test steps for packaged VSIX installs #testing @patrick [due: 2026-05-27 10:00]
- [ ] Validate drag and drop after column collapse #interaction [assignee: ana]

## In Progress
- [ ] Polish empty column states #ui @ana [date: 2026-05-24 10:00]
  - [ ] Review empty state copy
  - [ ] Check drag target spacing
- [ ] Tune task card density for narrow screens #ui @patrick
  - [ ] Compare metadata chip wrapping
  - [ ] Verify subtask readability

## Review
- [ ] Check dark theme contrast #theme [owner: marina] [due: 2026-05-25 15:00]
  - [x] Verify date block contrast
  - [x] Verify subtask checkbox contrast
  - [ ] Review label and assignee chips
- [ ] Review Marketplace metadata and README copy #release @patrick

## Blocked
- [ ] Decide how inline task editing should work without making the UI heavy #editing [responsavel: patrick]
  - [ ] Choose between modal and inline composer
  - [ ] Confirm keyboard behavior

## Done
- [x] Create VS Code extension scaffold #setup @patrick
- [x] Add live Markdown watcher #sync @patrick
- [x] Add task checkboxes, external links, and local attachments #cards @ana [Sample Attachment](./README.md)
- [x] Live update smoke test from Markdown edit #testing @marina
- [x] Add SVG logo for the project #brand @patrick
- [x] Review accessibility expectations for keyboard users #a11y @patrick [date: 2026-05-22 13:00] [VS Code Webviews](https://code.visualstudio.com/api/extension-guides/webview)
  - [x] Check keyboard focus order
  - [x] Confirm screen reader labels
- [x] Add a short onboarding checklist for new users #onboarding [owner: ana] @2026-05-29
  - [x] List first-run actions
  - [x] Add one sample board tip
- [x] Define acceptance criteria for task editing #editing @patrick [date: 2026-05-22]
  - [x] Draft milestones
  - [x] Collect requirements
  - [x] Cover card dates
  - [x] Cover subtasks
- [x] Add filtering by assignee or label #filters [assignee: ana] [due: 2026-06-02]
  - [x] Define label syntax
  - [x] Sketch filter controls
- [x] Draft release notes for the next public build #release [responsavel: patrick] [data: 2026-06-07]
  - [x] Summarize Markdown format changes
  - [x] Add upgrade notes

## Later
- [ ] Add archive command for old completed cards #archive @ana
- [ ] Consider WIP limits per column #workflow @marina
- [ ] Add a Today view for date/time cards #dates @patrick
