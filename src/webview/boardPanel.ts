import * as path from 'path';
import * as vscode from 'vscode';
import { readMarkdown, writeMarkdown } from '../board/file';
import { parseBoard } from '../board/markdownParser';
import { serializeBoard } from '../board/markdownSerializer';
import { moveCard, updateCard, updateSubtask } from '../board/operations';
import type { BoardPayload } from '../board/types';
import { getWebviewHtml } from './boardHtml';
import {
  isMoveMessage,
  isOpenAttachmentMessage,
  isOpenLinkMessage,
  isOpenSourceMessage,
  isReadyMessage,
  isSubtaskToggleMessage,
  isToggleMessage
} from './messages';

export async function openBoardPanel(context: vscode.ExtensionContext, fileUri: vscode.Uri) {
  const panel = vscode.window.createWebviewPanel(
    'kanbacode.board',
    `KanbaCode: ${path.basename(fileUri.fsPath)}`,
    vscode.ViewColumn.One,
    {
      enableScripts: true,
      retainContextWhenHidden: true
    }
  );

  let isWriting = false;

  const pushBoard = async (contentOverride?: string) => {
    try {
      const markdown = contentOverride ?? (await readMarkdown(fileUri));
      const board = parseBoard(markdown, fileUri);
      panel.webview.postMessage({
        type: 'board:update',
        payload: {
          board,
          fileName: path.basename(fileUri.fsPath)
        } satisfies BoardPayload
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      vscode.window.showErrorMessage(`KanbaCode failed to load board: ${message}`);
    }
  };

  panel.webview.html = getWebviewHtml(panel.webview);

  const relativePattern = new vscode.RelativePattern(
    path.dirname(fileUri.fsPath),
    path.basename(fileUri.fsPath)
  );
  const watcher = vscode.workspace.createFileSystemWatcher(relativePattern);

  const refreshFromDisk = async () => {
    if (isWriting) {
      return;
    }

    await pushBoard();
  };

  const documentChangeSubscription = vscode.workspace.onDidChangeTextDocument(async (event) => {
    if (event.document.uri.toString() !== fileUri.toString()) {
      return;
    }

    await pushBoard(event.document.getText());
  });

  const saveSubscription = vscode.workspace.onDidSaveTextDocument(async (document) => {
    if (document.uri.toString() !== fileUri.toString()) {
      return;
    }

    await pushBoard(document.getText());
  });

  const watcherSubscriptions = [
    watcher.onDidChange(refreshFromDisk),
    watcher.onDidCreate(refreshFromDisk),
    watcher.onDidDelete(() => {
      panel.webview.postMessage({ type: 'board:deleted' });
    })
  ];

  const messageSubscription = panel.webview.onDidReceiveMessage(async (message: unknown) => {
    try {
      if (isReadyMessage(message)) {
        await pushBoard();
        return;
      }

      if (isMoveMessage(message)) {
        isWriting = true;
        const markdown = await readMarkdown(fileUri);
        const board = parseBoard(markdown, fileUri);
        const movedBoard = moveCard(board, message.cardId, message.targetColumnIndex, message.targetCardIndex);
        const nextMarkdown = serializeBoard(movedBoard);
        await writeMarkdown(fileUri, nextMarkdown);
        await pushBoard(nextMarkdown);
        return;
      }

      if (isToggleMessage(message)) {
        isWriting = true;
        const markdown = await readMarkdown(fileUri);
        const board = parseBoard(markdown, fileUri);
        const updatedBoard = updateCard(board, fileUri, message.cardId, (card) => ({
          ...card,
          done: message.done
        }));
        const nextMarkdown = serializeBoard(updatedBoard);
        await writeMarkdown(fileUri, nextMarkdown);
        await pushBoard(nextMarkdown);
        return;
      }

      if (isSubtaskToggleMessage(message)) {
        isWriting = true;
        const markdown = await readMarkdown(fileUri);
        const board = parseBoard(markdown, fileUri);
        const updatedBoard = updateSubtask(board, fileUri, message.cardId, message.subtaskId, message.done);
        const nextMarkdown = serializeBoard(updatedBoard);
        await writeMarkdown(fileUri, nextMarkdown);
        await pushBoard(nextMarkdown);
        return;
      }

      if (isOpenLinkMessage(message)) {
        await vscode.env.openExternal(vscode.Uri.parse(message.url));
        return;
      }

      if (isOpenAttachmentMessage(message)) {
        const attachmentUri = vscode.Uri.parse(message.uri);
        await vscode.workspace.fs.stat(attachmentUri);
        await vscode.commands.executeCommand('vscode.open', attachmentUri);
        return;
      }

      if (isOpenSourceMessage(message)) {
        const document = await vscode.workspace.openTextDocument(fileUri);
        await vscode.window.showTextDocument(document, { preview: false });
      }
    } catch (error) {
      const messageText = error instanceof Error ? error.message : 'Unknown error';
      vscode.window.showErrorMessage(`KanbaCode failed to update board: ${messageText}`);
    } finally {
      isWriting = false;
    }
  });

  const viewStateSubscription = panel.onDidChangeViewState(async (event) => {
    if (event.webviewPanel.visible) {
      await pushBoard();
    }
  });

  panel.onDidDispose(() => {
    watcher.dispose();
    documentChangeSubscription.dispose();
    saveSubscription.dispose();
    messageSubscription.dispose();
    viewStateSubscription.dispose();
    for (const subscription of watcherSubscriptions) {
      subscription.dispose();
    }
  });

  context.subscriptions.push(panel, watcher, documentChangeSubscription, saveSubscription, messageSubscription, viewStateSubscription, ...watcherSubscriptions);

  await pushBoard();
}
