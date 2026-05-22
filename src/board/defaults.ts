import type { KanbanBoard } from './types';

export const DEFAULT_BOARD: KanbanBoard = {
  title: 'Kanban',
  columns: [
    { title: 'Todo', cards: [] },
    { title: 'Doing', cards: [] },
    { title: 'Done', cards: [] }
  ]
};
