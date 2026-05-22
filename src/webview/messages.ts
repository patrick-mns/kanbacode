export function isMoveMessage(message: unknown): message is { type: 'card:move'; cardId: string; targetColumnIndex: number; targetCardIndex: number } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;
  return candidate.type === 'card:move'
    && typeof candidate.cardId === 'string'
    && typeof candidate.targetColumnIndex === 'number'
    && typeof candidate.targetCardIndex === 'number';
}

export function isToggleMessage(message: unknown): message is { type: 'card:toggle'; cardId: string; done: boolean } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;
  return candidate.type === 'card:toggle'
    && typeof candidate.cardId === 'string'
    && typeof candidate.done === 'boolean';
}

export function isSubtaskToggleMessage(message: unknown): message is { type: 'subtask:toggle'; cardId: string; subtaskId: string; done: boolean } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;
  return candidate.type === 'subtask:toggle'
    && typeof candidate.cardId === 'string'
    && typeof candidate.subtaskId === 'string'
    && typeof candidate.done === 'boolean';
}

export function isOpenLinkMessage(message: unknown): message is { type: 'card:open-link'; url: string } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;
  return candidate.type === 'card:open-link' && typeof candidate.url === 'string';
}

export function isOpenAttachmentMessage(message: unknown): message is { type: 'card:open-attachment'; uri: string } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  const candidate = message as Record<string, unknown>;
  return candidate.type === 'card:open-attachment' && typeof candidate.uri === 'string';
}

export function isOpenSourceMessage(message: unknown): message is { type: 'board:open-source' } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  return (message as Record<string, unknown>).type === 'board:open-source';
}

export function isReadyMessage(message: unknown): message is { type: 'board:ready' } {
  if (!message || typeof message !== 'object') {
    return false;
  }

  return (message as Record<string, unknown>).type === 'board:ready';
}
