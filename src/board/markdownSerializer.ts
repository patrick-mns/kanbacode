import type { KanbanBoard } from './types';

export function serializeBoard(board: KanbanBoard) {
  const chunks: string[] = [`# ${board.title}`, ''];

  for (const column of board.columns) {
    chunks.push(`## ${column.title}`);
    for (const card of column.cards) {
      const marker = card.done ? 'x' : ' ';
      chunks.push(`- [${marker}] ${card.content}`);
      for (const subtask of card.subtasks) {
        const subtaskMarker = subtask.done ? 'x' : ' ';
        chunks.push(`  - [${subtaskMarker}] ${subtask.content}`);
      }
    }
    chunks.push('');
  }

  return chunks.join('\n').trimEnd() + '\n';
}
