import * as vscode from 'vscode';
import { createCardId, createSubtaskId } from './cardId';
import { parseCardContent } from './cardContent';
import { DEFAULT_BOARD } from './defaults';
import type { KanbanBoard, KanbanCard, KanbanColumn } from './types';

export function parseBoard(markdown: string, boardFileUri: vscode.Uri): KanbanBoard {
  const normalized = markdown.replace(/\r\n/g, '\n');
  const lines = normalized.split('\n');

  let title = 'Kanban';
  const columns: KanbanColumn[] = [];
  let currentColumn: KanbanColumn | undefined;
  let currentCard: KanbanCard | undefined;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      continue;
    }

    const titleMatch = line.match(/^#\s+(.+)$/);
    if (titleMatch) {
      title = titleMatch[1].trim();
      currentCard = undefined;
      continue;
    }

    const columnMatch = line.match(/^##\s+(.+)$/);
    if (columnMatch) {
      currentColumn = {
        title: columnMatch[1].trim(),
        cards: []
      };
      columns.push(currentColumn);
      currentCard = undefined;
      continue;
    }

    const subtaskMatch = rawLine.match(/^\s+[-*]\s+(?:\[( |x|X)\]\s+)?(.+)$/);
    if (subtaskMatch && currentCard) {
      const rawContent = subtaskMatch[2].trim();
      const details = parseCardContent(rawContent, boardFileUri);
      currentCard.subtasks.push({
        id: createSubtaskId(currentCard.id, rawContent, currentCard.subtasks.length),
        content: rawContent,
        text: details.text,
        done: subtaskMatch[1]?.toLowerCase() === 'x'
      });
      continue;
    }

    const cardMatch = rawLine.match(/^[-*]\s+(?:\[( |x|X)\]\s+)?(.+)$/);
    if (cardMatch && currentColumn) {
      const rawContent = cardMatch[2].trim();
      const details = parseCardContent(rawContent, boardFileUri);
      const cardId = createCardId(currentColumn.title, rawContent, currentColumn.cards.length);
      currentCard = {
        id: cardId,
        content: rawContent,
        text: details.text,
        done: cardMatch[1]?.toLowerCase() === 'x',
        dueDate: details.dueDate,
        labels: details.labels,
        assignees: details.assignees,
        subtasks: [],
        links: details.links,
        attachments: details.attachments
      };
      currentColumn.cards.push(currentCard);
    }
  }

  if (columns.length === 0) {
    return DEFAULT_BOARD;
  }

  return { title, columns };
}
