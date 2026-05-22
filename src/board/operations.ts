import * as vscode from 'vscode';
import { createCardId, createSubtaskId } from './cardId';
import { parseCardContent } from './cardContent';
import type { KanbanBoard, KanbanCard } from './types';

export function moveCard(board: KanbanBoard, cardId: string, targetColumnIndex: number, targetCardIndex: number) {
  const nextBoard: KanbanBoard = {
    title: board.title,
    columns: board.columns.map((column) => ({
      title: column.title,
      cards: [...column.cards]
    }))
  };

  let movedCard: KanbanCard | undefined;

  for (const column of nextBoard.columns) {
    const cardIndex = column.cards.findIndex((card) => card.id === cardId);
    if (cardIndex >= 0) {
      movedCard = column.cards.splice(cardIndex, 1)[0];
      break;
    }
  }

  if (!movedCard) {
    throw new Error('Card not found');
  }

  const targetColumn = nextBoard.columns[targetColumnIndex];
  if (!targetColumn) {
    throw new Error('Target column not found');
  }

  const boundedIndex = Math.max(0, Math.min(targetCardIndex, targetColumn.cards.length));
  targetColumn.cards.splice(boundedIndex, 0, movedCard);

  nextBoard.columns = nextBoard.columns.map((column) => ({
    ...column,
    cards: column.cards.map((card, index) => withCardId(card, column.title, index))
  }));

  return nextBoard;
}

export function updateCard(board: KanbanBoard, boardFileUri: vscode.Uri, cardId: string, update: (card: KanbanCard) => KanbanCard) {
  let didUpdate = false;
  const nextBoard: KanbanBoard = {
    title: board.title,
    columns: board.columns.map((column) => ({
      title: column.title,
      cards: column.cards.map((card, index) => {
        if (card.id !== cardId) {
          return withCardId(card, column.title, index);
        }

        didUpdate = true;
        const updatedCard = update(card);
        const details = parseCardContent(updatedCard.content, boardFileUri);
        return withCardId({
          ...updatedCard,
          text: details.text,
          dueDate: details.dueDate,
          labels: details.labels,
          assignees: details.assignees,
          links: details.links,
          attachments: details.attachments
        }, column.title, index);
      })
    }))
  };

  if (!didUpdate) {
    throw new Error('Card not found');
  }

  return nextBoard;
}

export function updateSubtask(board: KanbanBoard, boardFileUri: vscode.Uri, cardId: string, subtaskId: string, done: boolean) {
  let didUpdate = false;
  const nextBoard = updateCard(board, boardFileUri, cardId, (card) => ({
    ...card,
    subtasks: card.subtasks.map((subtask) => {
      if (subtask.id !== subtaskId) {
        return subtask;
      }

      didUpdate = true;
      return { ...subtask, done };
    })
  }));

  if (!didUpdate) {
    throw new Error('Subtask not found');
  }

  return nextBoard;
}

function withCardId(card: KanbanCard, columnTitle: string, index: number): KanbanCard {
  const cardId = createCardId(columnTitle, card.content, index);
  return {
    ...card,
    id: cardId,
    subtasks: card.subtasks.map((subtask, subtaskIndex) => ({
      ...subtask,
      id: createSubtaskId(cardId, subtask.content, subtaskIndex)
    }))
  };
}
