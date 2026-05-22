export function createStarterMarkdown(boardName: string) {
  const boardTitle = toBoardTitle(boardName);
  return [
    `# ${boardTitle}`,
    '',
    '## Backlog',
    '- [ ] Capture the first tasks #planning @patrick [date: 2026-05-22 14:30]',
    '  - [ ] Add the first subtask',
    '- [ ] Review priorities #product [owner: ana] [Spec](https://example.com/spec)',
    '',
    '## Doing',
    '- [ ] Move a card here to start working',
    '',
    '## Done',
    '- [x] Package and test the extension',
    ''
  ].join('\n');
}

export function toBoardTitle(fileStem: string) {
  return fileStem
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (character) => character.toUpperCase()) || 'Kanban';
}
