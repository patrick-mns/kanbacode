import * as vscode from 'vscode';
import { openBoardPanel } from '../webview/boardPanel';

export async function openBoardCommand(context: vscode.ExtensionContext) {
  const selection = await vscode.window.showOpenDialog({
    canSelectFiles: true,
    canSelectFolders: false,
    canSelectMany: false,
    filters: {
      Markdown: ['md', 'markdown']
    },
    openLabel: 'Open Kanban Markdown'
  });

  const fileUri = selection?.[0];
  if (!fileUri) {
    return;
  }

  await openBoardPanel(context, fileUri);
}
