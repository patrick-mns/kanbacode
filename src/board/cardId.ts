export function createCardId(columnTitle: string, cardText: string, index: number) {
  return `${columnTitle}::${cardText}::${index}`;
}

export function createSubtaskId(cardId: string, subtaskText: string, index: number) {
  return `${cardId}::subtask::${subtaskText}::${index}`;
}
