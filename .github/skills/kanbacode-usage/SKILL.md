---
name: kanbacode-usage
description: 'Use for working with KanbaCode boards, kanban markdown files, task cards, subtasks, dates, labels, tags, assignees, owners, columns, links, local attachments, and board updates. Apply when creating, editing, or interpreting KanbaCode .md boards.'
argument-hint: 'Describe what to do in the KanbaCode board'
user-invocable: true
---

# KanbaCode Usage

## When to Use
- Create or update a KanbaCode board
- Interpret a KanbaCode markdown file
- Add, move, or rewrite tasks and columns
- Add or update card dates and subtasks
- Add or update labels, tags, assignees, and owners
- Work with links or local file attachments inside tasks

## Rules
1. Prefer the KanbaCode markdown format over inventing a new structure.
2. Keep the board title as a level-1 heading: `# Board Name`.
3. Keep each column as a level-2 heading: `## Backlog`, `## Doing`, `## Done`.
4. Keep each task as a markdown task item: `- [ ] Task` or `- [x] Task`.
5. Keep subtasks as indented markdown task items directly under their parent card: `  - [ ] Subtask`.
6. Keep card date/time inline on the parent card using `[date: YYYY-MM-DD]`, `[date: YYYY-MM-DD HH:mm]`, `[due: YYYY-MM-DD HH:mm]`, `[data: YYYY-MM-DD HH:mm]`, `@YYYY-MM-DD`, or `@YYYY-MM-DDTHH:mm`.
7. Keep labels inline on parent cards using `#tag` syntax.
8. Keep assignees inline on parent cards using `@name`, `[owner: name]`, `[assignee: name]`, or `[responsavel: name]`.
9. Preserve the existing column order unless the user explicitly asks to change it.
10. Use inline markdown links for external references: `[Docs](https://...)`.
11. Use markdown links for local attachments: `[File](./relative/path.pdf)` or `file:///...`.
12. Do not replace the whole board when only one task or one column needs editing.
13. Prefer minimal edits that keep the markdown readable by both humans and KanbaCode.
14. If the board does not exist yet, prefer creating it through the KanbaCode flow before inventing ad-hoc files.

## Generic Column Patterns
- Simple boards: `Backlog`, `Doing`, `Done`.
- Product boards: `Inbox`, `Backlog`, `Ready`, `In Progress`, `Review`, `Blocked`, `Done`, `Later`.
- Project boards: `Ideas`, `Planned`, `In Progress`, `Waiting`, `Review`, `Done`.
- Personal boards: `Today`, `This Week`, `Waiting`, `Done`, `Someday`.
- Use names that match the user's workflow; do not force all columns into every board.

## Board Sync Rule
**CRITICAL**: Whenever you complete work on a task during a session, immediately update the corresponding KanbaCode board - move tasks to `Doing` when starting and to `Done` when finished. Never finish a work session without syncing the board.

## Task Writing Rules
- Write short task titles.
- Keep one task per list item.
- Use subtasks for checklist-style breakdowns instead of creating sibling cards.
- Keep subtasks indented under the card they belong to.
- Put dates on parent cards, not on subtasks, unless the user explicitly asks otherwise.
- Put labels and assignees on parent cards, not on subtasks, unless the user explicitly asks otherwise.
- Use `@YYYY-MM-DD` or `@YYYY-MM-DDTHH:mm` for date/time and `@name` for assignees; KanbaCode distinguishes them by shape.
- Put references and attachments in the same line as the task when possible.
- Mark tasks as done only when the user explicitly indicates completion.

## Safe Defaults
- If no columns exist, start with `Backlog`, `Doing`, and `Done` for simple boards.
- For richer examples, prefer `Inbox`, `Backlog`, `Ready`, `In Progress`, `Review`, `Blocked`, `Done`, and `Later`.
- If no title exists, use a short project-oriented board name.
- If a path is relative, resolve it relative to the board markdown file.

## Example Board Template
```md
# Example Product Board

## Inbox
- [ ] Capture customer feedback #research @patrick [date: 2026-05-22 14:30] [Notes](./README.md)
	- [ ] Review demo notes
	- [ ] Extract product themes
- [ ] Add a short onboarding checklist #onboarding [owner: ana] @2026-05-29T09:00
	- [ ] List first-run actions
	- [ ] Add one sample board tip

## Backlog
- [ ] Define acceptance criteria #planning [assignee: marina] [due: 2026-06-02 16:00]
	- [ ] Cover card dates
	- [ ] Cover subtasks
- [ ] Explore column metadata #workflow [responsavel: patrick] [data: 2026-06-07 11:30]

## Ready
- [ ] Verify local file attachments [Sample](./README.md)

## In Progress
- [ ] Build the next focused improvement

## Review
- [ ] Check dark theme contrast

## Blocked
- [ ] Confirm the unresolved product decision

## Done
- [x] Create the initial board

## Later
- [ ] Consider export options
```
