export type KanbanCard = {
  id: string;
  content: string;
  text: string;
  done: boolean;
  dueDate?: KanbanDate;
  labels: KanbanLabel[];
  assignees: KanbanAssignee[];
  subtasks: KanbanSubtask[];
  links: KanbanLink[];
  attachments: KanbanAttachment[];
};

export type KanbanSubtask = {
  id: string;
  content: string;
  text: string;
  done: boolean;
};

export type KanbanDate = {
  value: string;
  label: string;
  token: string;
};

export type KanbanLabel = {
  name: string;
  token: string;
};

export type KanbanAssignee = {
  name: string;
  token: string;
};

export type KanbanLink = {
  label: string;
  url: string;
};

export type KanbanAttachment = {
  label: string;
  path: string;
  uri: string;
};

export type KanbanColumn = {
  title: string;
  cards: KanbanCard[];
};

export type KanbanBoard = {
  title: string;
  columns: KanbanColumn[];
};

export type BoardPayload = {
  board: KanbanBoard;
  fileName: string;
};
