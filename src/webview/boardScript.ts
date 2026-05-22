export function getBoardScript() {
  return `const vscode = acquireVsCodeApi();
const boardElement = document.getElementById('board');
const titleElement = document.getElementById('board-title');
const subtitleElement = document.getElementById('board-subtitle');
const bannerElement = document.getElementById('banner');
const openSourceElement = document.getElementById('open-source');
let currentPayload = null;
const collapsedColumns = new Set();

openSourceElement.addEventListener('click', () => {
  vscode.postMessage({ type: 'board:open-source' });
});

function renderBoard(payload) {
  currentPayload = payload;
  titleElement.textContent = payload.board.title;
  subtitleElement.textContent = payload.fileName;
  bannerElement.classList.add('hidden');
  bannerElement.textContent = '';
  boardElement.innerHTML = '';

  payload.board.columns.forEach((column, columnIndex) => {
    const columnElement = document.createElement('section');
    const columnKey = column.title + '::' + columnIndex;
    const isCollapsed = collapsedColumns.has(columnKey);
    columnElement.className = isCollapsed ? 'column collapsed' : 'column';

    const headerElement = document.createElement('div');
    headerElement.className = 'column-header';
    headerElement.innerHTML = '<div class="column-heading"><h2 class="column-title"></h2><div class="column-count"></div></div><button class="column-toggle" type="button"></button>';
    headerElement.querySelector('.column-title').textContent = column.title;
    headerElement.querySelector('.column-count').textContent = isCollapsed
      ? String(column.cards.length)
      : (column.cards.length === 1 ? '1 card' : column.cards.length + ' cards');
    const toggleColumnElement = headerElement.querySelector('.column-toggle');
    toggleColumnElement.textContent = isCollapsed ? '+' : '−';
    toggleColumnElement.setAttribute('aria-label', isCollapsed ? 'Expand column' : 'Collapse column');
    toggleColumnElement.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (collapsedColumns.has(columnKey)) {
        collapsedColumns.delete(columnKey);
      } else {
        collapsedColumns.add(columnKey);
      }
      renderBoard(currentPayload);
    });

    const bodyElement = document.createElement('div');
    bodyElement.className = 'column-body';
    bodyElement.dataset.columnIndex = String(columnIndex);

    bodyElement.addEventListener('dragover', (event) => {
      event.preventDefault();
      bodyElement.classList.add('drag-over');
    });

    bodyElement.addEventListener('dragleave', () => {
      bodyElement.classList.remove('drag-over');
    });

    bodyElement.addEventListener('drop', (event) => {
      event.preventDefault();
      bodyElement.classList.remove('drag-over');

      const cardId = event.dataTransfer?.getData('text/plain');
      if (!cardId) {
        return;
      }

      const targetIndex = resolveDropIndex(bodyElement, event.clientY);
      vscode.postMessage({
        type: 'card:move',
        cardId,
        targetColumnIndex: columnIndex,
        targetCardIndex: targetIndex
      });
    });

    const visibleCards = column.cards;

    if (visibleCards.length === 0) {
      const emptyElement = document.createElement('div');
      emptyElement.className = 'empty';
      emptyElement.textContent = 'Drop a card here';
      bodyElement.appendChild(emptyElement);
    }

    visibleCards.forEach((card) => {
      const cardElement = document.createElement('article');
      cardElement.className = card.done ? 'card done' : 'card';
      cardElement.draggable = true;
      cardElement.dataset.cardId = card.id;

      const frameElement = document.createElement('div');
      frameElement.className = 'card-frame';

      const checkElement = document.createElement('button');
      checkElement.className = 'check';
      checkElement.type = 'button';
      checkElement.dataset.done = card.done ? 'true' : 'false';
      checkElement.textContent = card.done ? '✓' : '';
      checkElement.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        vscode.postMessage({
          type: 'card:toggle',
          cardId: card.id,
          done: !card.done
        });
      });

      const cardBodyElement = document.createElement('div');
      cardBodyElement.className = 'card-body';

      const textElement = document.createElement('p');
      textElement.className = 'card-text';
      textElement.textContent = card.text;
      cardBodyElement.appendChild(textElement);

      const labels = card.labels || [];
      const assignees = card.assignees || [];

      if (labels.length > 0 || assignees.length > 0) {
        const attributesElement = document.createElement('div');
        attributesElement.className = 'card-attributes';

        labels.forEach((label) => {
          const labelElement = document.createElement('span');
          labelElement.className = 'label-chip';
          labelElement.textContent = '#' + label.name;
          attributesElement.appendChild(labelElement);
        });

        assignees.forEach((assignee) => {
          const assigneeElement = document.createElement('span');
          assigneeElement.className = 'assignee-chip';
          assigneeElement.textContent = '@' + assignee.name;
          attributesElement.appendChild(assigneeElement);
        });

        cardBodyElement.appendChild(attributesElement);
      }

      if (card.dueDate) {
        const dateElement = document.createElement('div');
        const dateState = getDateState(card.dueDate.value);
        dateElement.className = 'card-date ' + dateState;
        dateElement.title = 'Date';

        const dateIconElement = document.createElement('span');
        dateIconElement.className = 'card-date-icon';
        dateIconElement.setAttribute('aria-hidden', 'true');

        const dateContentElement = document.createElement('span');
        dateContentElement.className = 'card-date-content';

        const dateLabelElement = document.createElement('span');
        dateLabelElement.className = 'card-date-label';
        dateLabelElement.textContent = getDateStateLabel(dateState);

        const dateValueElement = document.createElement('time');
        dateValueElement.className = 'card-date-value';
        dateValueElement.dateTime = card.dueDate.value;
        dateValueElement.textContent = formatDateLabel(card.dueDate.value, card.dueDate.label);

        dateContentElement.appendChild(dateLabelElement);
        dateContentElement.appendChild(dateValueElement);
        dateElement.appendChild(dateIconElement);
        dateElement.appendChild(dateContentElement);
        cardBodyElement.appendChild(dateElement);
      }

      if (card.links.length > 0 || card.attachments.length > 0) {
        const metaElement = document.createElement('div');
        metaElement.className = 'card-meta';

        card.links.forEach((link) => {
          const linkElement = document.createElement('button');
          linkElement.className = 'link-chip';
          linkElement.type = 'button';
          linkElement.textContent = link.label;
          linkElement.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            vscode.postMessage({
              type: 'card:open-link',
              url: link.url
            });
          });
          metaElement.appendChild(linkElement);
        });

        card.attachments.forEach((attachment) => {
          const attachmentElement = document.createElement('button');
          attachmentElement.className = 'link-chip attachment-chip';
          attachmentElement.type = 'button';
          attachmentElement.textContent = attachment.label;
          attachmentElement.title = attachment.path;
          attachmentElement.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            vscode.postMessage({
              type: 'card:open-attachment',
              uri: attachment.uri
            });
          });
          metaElement.appendChild(attachmentElement);
        });

        cardBodyElement.appendChild(metaElement);
      }

      if (card.subtasks.length > 0) {
        const subtasksElement = document.createElement('ul');
        subtasksElement.className = 'subtasks';

        card.subtasks.forEach((subtask) => {
          const subtaskElement = document.createElement('li');
          subtaskElement.className = subtask.done ? 'subtask done' : 'subtask';

          const subtaskCheckElement = document.createElement('button');
          subtaskCheckElement.className = 'subtask-check';
          subtaskCheckElement.type = 'button';
          subtaskCheckElement.dataset.done = subtask.done ? 'true' : 'false';
          subtaskCheckElement.textContent = subtask.done ? '✓' : '';
          subtaskCheckElement.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            vscode.postMessage({
              type: 'subtask:toggle',
              cardId: card.id,
              subtaskId: subtask.id,
              done: !subtask.done
            });
          });

          const subtaskTextElement = document.createElement('span');
          subtaskTextElement.className = 'subtask-text';
          subtaskTextElement.textContent = subtask.text;

          subtaskElement.appendChild(subtaskCheckElement);
          subtaskElement.appendChild(subtaskTextElement);
          subtasksElement.appendChild(subtaskElement);
        });

        cardBodyElement.appendChild(subtasksElement);
      }

      frameElement.appendChild(checkElement);
      frameElement.appendChild(cardBodyElement);
      cardElement.appendChild(frameElement);

      cardElement.addEventListener('dragstart', (event) => {
        cardElement.classList.add('dragging');
        event.dataTransfer?.setData('text/plain', card.id);
      });
      cardElement.addEventListener('dragend', () => {
        cardElement.classList.remove('dragging');
      });
      bodyElement.appendChild(cardElement);
    });

    columnElement.appendChild(headerElement);
    columnElement.appendChild(bodyElement);
    boardElement.appendChild(columnElement);
  });
}

function resolveDropIndex(container, pointerY) {
  const cards = [...container.querySelectorAll('.card:not(.dragging)')];

  for (let index = 0; index < cards.length; index += 1) {
    const rect = cards[index].getBoundingClientRect();
    if (pointerY < rect.top + rect.height / 2) {
      return index;
    }
  }

  return cards.length;
}

function getDateState(value) {
  const date = parseCardDate(value);
  if (!date) {
    return 'neutral';
  }

  const now = new Date();
  const today = startOfDay(now);
  const cardDay = startOfDay(date);

  if (date.getTime() < now.getTime()) {
    return 'overdue';
  }

  if (cardDay.getTime() === today.getTime()) {
    return 'today';
  }

  return 'upcoming';
}

function getDateStateLabel(state) {
  if (state === 'overdue') {
    return 'Overdue';
  }

  if (state === 'today') {
    return 'Today';
  }

  return 'Due';
}

function formatDateLabel(value, fallback) {
  const date = parseCardDate(value);
  if (!date) {
    return fallback;
  }

  const options = hasTime(value)
    ? {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    : {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  };

  return new Intl.DateTimeFormat(undefined, options).format(date);
}

function parseCardDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2})?$/.test(value)) {
    return undefined;
  }

  const normalized = value.includes('T') ? value : value.replace(' ', 'T');
  return new Date(hasTime(value) ? normalized : normalized + 'T00:00:00');
}

function hasTime(value) {
  return /[T ]\d{2}:\d{2}$/.test(value);
}

function startOfDay(date) {
  const nextDate = new Date(date);
  nextDate.setHours(0, 0, 0, 0);
  return nextDate;
}

window.addEventListener('message', (event) => {
  const { data } = event;
  if (data.type === 'board:update') {
    renderBoard(data.payload);
    return;
  }

  if (data.type === 'board:deleted') {
    boardElement.innerHTML = '';
    bannerElement.classList.remove('hidden');
    bannerElement.textContent = 'The source Markdown file was deleted.';
  }
});

vscode.postMessage({ type: 'board:ready' });`;
}
