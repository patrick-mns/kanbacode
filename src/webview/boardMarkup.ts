export function getBoardMarkup() {
  return `<div class="shell">
  <div id="banner" class="banner hidden"></div>
  <div class="header">
    <div>
      <h1 class="title" id="board-title">KanbaCode</h1>
      <p class="subtitle" id="board-subtitle"></p>
    </div>
    <div class="topbar">
      <button class="toolbar-button" id="open-source" type="button"><span class="toolbar-icon">↗</span><span>Open Markdown</span></button>
    </div>
  </div>
  <div class="board" id="board"></div>
</div>`;
}
