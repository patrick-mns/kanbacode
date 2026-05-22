export function getBoardStyles() {
  return `:root {
  color-scheme: light dark;
  --bg: var(--vscode-editor-background);
  --panel: var(--vscode-sideBar-background);
  --column: var(--vscode-editorWidget-background, var(--vscode-sideBar-background));
  --card: var(--vscode-input-background, var(--vscode-editor-background));
  --card-done: var(--vscode-list-inactiveSelectionBackground, var(--vscode-sideBar-background));
  --text: var(--vscode-editor-foreground);
  --muted: var(--vscode-descriptionForeground);
  --accent: var(--vscode-focusBorder, var(--vscode-textLink-foreground));
  --accent-strong: var(--vscode-textLink-foreground, var(--vscode-focusBorder));
  --accent-soft: var(--vscode-list-hoverBackground, rgba(127, 127, 127, 0.12));
  --border: var(--vscode-widget-border, rgba(127, 127, 127, 0.18));
  --border-strong: var(--vscode-inputOption-activeBorder, var(--vscode-focusBorder, rgba(127, 127, 127, 0.28)));
  --shadow: none;
  --shadow-soft: none;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  height: 100vh;
  font-family: var(--vscode-font-family);
  font-size: var(--vscode-font-size);
  font-weight: var(--vscode-font-weight);
  color: var(--text);
  background: var(--bg);
  overflow: hidden;
}

.shell {
  padding: 14px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.title {
  margin: 0;
  font-size: clamp(1.6rem, 2.4vw, 2.2rem);
  font-weight: 600;
  letter-spacing: -0.04em;
}

.subtitle {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 0.84rem;
}

.topbar {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.toolbar-button {
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--text);
  border-radius: 4px;
  min-height: 30px;
  padding: 0 9px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: var(--shadow-soft);
}

.toolbar-button {
  cursor: pointer;
  font: inherit;
}

.toolbar-button:hover {
  border-color: var(--border-strong);
}

.toolbar-icon {
  width: 12px;
  height: 12px;
  display: inline-block;
  flex: 0 0 auto;
}

.board {
  display: flex;
  gap: 10px;
  align-items: stretch;
  min-height: 0;
  flex: 1 1 auto;
  align-self: stretch;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 4px;
}

.column {
  background: var(--column);
  border: 1px solid var(--border);
  border-radius: 4px;
  box-shadow: var(--shadow);
  overflow: hidden;
  position: relative;
  align-self: stretch;
  height: auto;
  min-height: 0;
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr);
  flex: 0 0 max(320px, 28%);
  min-width: max(320px, 28%);
}

.column.collapsed {
  flex: 0 0 36px !important;
  min-width: 36px !important;
  max-width: 36px !important;
  width: 36px !important;
  grid-template-rows: auto minmax(0, 1fr);
}

.column::before {
  content: '';
  display: block;
  height: 2px;
  background: var(--accent);
}

.column-header {
  padding: 10px 10px 8px;
  border-bottom: 1px solid var(--border);
  background: var(--panel);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.column-heading {
  min-width: 0;
}

.column.collapsed .column-heading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  overflow: hidden;
}

.column.collapsed .column-header {
  border-bottom: none;
  padding: 4px 0;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 4px;
  width: 36px;
  overflow: hidden;
}

.column-title {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 600;
}

.column.collapsed .column-title {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  text-align: center;
  letter-spacing: 0.03em;
  line-height: 1;
  font-size: 0.78rem;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.column-count {
  margin-top: 4px;
  color: var(--muted);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.column.collapsed .column-count {
  margin-top: 0;
  writing-mode: initial;
  transform: none;
  white-space: nowrap;
  font-size: 0.72rem;
  padding: 1px 5px;
  border: 1px solid var(--border);
  border-radius: 3px;
  background: var(--panel);
  line-height: 1.4;
  letter-spacing: 0;
}

.column-toggle {
  width: 24px;
  height: 24px;
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--text);
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font: inherit;
  flex: 0 0 auto;
}

.column-toggle:hover {
  border-color: var(--border-strong);
  background: var(--accent-soft);
}

.column.collapsed .column-toggle {
  order: -1;
  margin: 0;
  align-self: center;
}

.column-body {
  min-height: 240px;
  padding: 8px;
  display: grid;
  gap: 8px;
  min-width: 0;
  overflow-y: auto;
  overflow-x: hidden;
  align-content: start;
}

.column.collapsed .column-body {
  display: none;
}

.column-body.drag-over {
  background: var(--accent-soft);
}

.card {
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--card);
  padding: 8px;
  cursor: grab;
  box-shadow: var(--shadow-soft);
  transition: border-color 160ms ease, background 160ms ease;
}

.card:hover {
  border-color: var(--border-strong);
  background: var(--vscode-list-hoverBackground, var(--card));
}

.card:active {
  cursor: grabbing;
}

.card.dragging {
  opacity: 0.45;
}

.card.done {
  background: var(--card-done);
}

.card-frame {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px;
  align-items: start;
}

.check {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  border-radius: 3px;
  border: 1px solid var(--border);
  background: var(--vscode-checkbox-background, transparent);
  color: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  transition: border-color 160ms ease, background 160ms ease;
}

.check:hover,
.check:focus-visible {
  border-color: var(--border-strong);
  background: var(--accent-soft);
  outline: none;
}

.check[data-done="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--vscode-button-foreground, #ffffff);
}

.card-body {
  min-width: 0;
}

.card-text {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.35;
  word-break: break-word;
}

.card.done .card-text {
  color: var(--muted);
  text-decoration: line-through;
}

.card-attributes {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.label-chip,
.assignee-chip {
  border: 1px solid var(--border);
  border-radius: 999px;
  min-height: 21px;
  padding: 0 7px;
  display: inline-flex;
  align-items: center;
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.label-chip {
  background: var(--vscode-badge-background, var(--accent-soft));
  color: var(--vscode-badge-foreground, var(--accent-strong));
}

.assignee-chip {
  background: var(--vscode-list-hoverBackground, var(--panel));
  color: var(--text);
}

.card-meta {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin-top: 8px;
}

.link-chip {
  border: 1px solid var(--border);
  background: var(--accent-soft);
  color: var(--accent-strong);
  border-radius: 3px;
  min-height: 22px;
  padding: 0 7px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font: inherit;
  font-size: 0.74rem;
  font-weight: 500;
}

.link-chip:hover {
  border-color: var(--border-strong);
}

.attachment-chip {
  border-style: dashed;
}

.card-date {
  margin-top: 7px;
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--muted);
  border-radius: 4px;
  min-height: 30px;
  padding: 5px 7px;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 7px;
}

.card-date-icon {
  width: 14px;
  height: 14px;
  margin-top: 1px;
  border: 1px solid currentColor;
  border-radius: 3px;
  position: relative;
  opacity: 0.9;
}

.card-date-icon::before {
  content: '';
  position: absolute;
  left: 2px;
  right: 2px;
  top: 3px;
  height: 1px;
  background: currentColor;
}

.card-date-content {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.card-date-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
}

.card-date-value {
  font-size: 0.78rem;
  font-weight: 500;
  text-align: right;
  word-break: break-word;
}

.card-date.today {
  color: var(--vscode-testing-iconQueued, var(--accent-strong));
  border-color: currentColor;
  background: var(--accent-soft);
}

.card-date.overdue {
  color: var(--vscode-errorForeground, #f14c4c);
  border-color: currentColor;
}

.subtasks {
  list-style: none;
  margin: 8px 0 0;
  padding: 8px 0 0;
  border-top: 1px solid var(--border);
  display: grid;
  gap: 6px;
}

.subtask {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 6px;
  align-items: start;
  min-width: 0;
}

.subtask-check {
  width: 15px;
  height: 15px;
  margin-top: 1px;
  border-radius: 3px;
  border: 1px solid var(--border);
  background: var(--vscode-checkbox-background, transparent);
  color: transparent;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font: inherit;
  font-size: 0.62rem;
  font-weight: 700;
}

.subtask-check:hover,
.subtask-check:focus-visible {
  border-color: var(--border-strong);
  background: var(--accent-soft);
  outline: none;
}

.subtask-check[data-done="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--vscode-button-foreground, #ffffff);
}

.subtask-text {
  color: var(--muted);
  font-size: 0.78rem;
  line-height: 1.32;
  word-break: break-word;
}

.subtask.done .subtask-text {
  text-decoration: line-through;
}

.empty {
  padding: 14px 10px;
  border: 1px dashed var(--border-strong);
  border-radius: 4px;
  color: var(--muted);
  text-align: center;
  background: var(--panel);
  font-size: 0.78rem;
}

.banner {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 8px 10px;
}

.board::-webkit-scrollbar,
.column-body::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.board::-webkit-scrollbar-thumb,
.column-body::-webkit-scrollbar-thumb {
  background: var(--vscode-scrollbarSlider-background);
  border-radius: 999px;
}

.board::-webkit-scrollbar-thumb:hover,
.column-body::-webkit-scrollbar-thumb:hover {
  background: var(--vscode-scrollbarSlider-hoverBackground);
}

.board::-webkit-scrollbar-thumb:active,
.column-body::-webkit-scrollbar-thumb:active {
  background: var(--vscode-scrollbarSlider-activeBackground);
}

.banner.hidden {
  display: none;
}

@media (max-width: 700px) {
  .shell {
    padding: 10px;
  }

  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  .topbar {
    justify-content: flex-start;
  }

  .board {
    gap: 8px;
  }

  .column {
    flex-basis: 200px;
    min-width: 180px;
  }

  .column.collapsed {
    flex: 0 0 36px !important;
    min-width: 36px !important;
    max-width: 36px !important;
  }
}`;
}
