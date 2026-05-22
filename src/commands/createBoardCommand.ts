import * as path from 'path';
import * as vscode from 'vscode';
import { createStarterMarkdown } from '../board/starter';
import { openBoardPanel } from '../webview/boardPanel';

export async function createBoardCommand(context: vscode.ExtensionContext) {
  const fileUri = await createBoardFile();
  if (!fileUri) {
    return;
  }

  const document = await vscode.workspace.openTextDocument(fileUri);
  await vscode.window.showTextDocument(document, { preview: false });
  await openBoardPanel(context, fileUri);
}

async function createBoardFile() {
  const targetFolder = await pickTargetFolder();
  if (!targetFolder) {
    return undefined;
  }

  const suggestedName = suggestBoardFileName(targetFolder);
  const fileName = await vscode.window.showInputBox({
    prompt: 'Choose the Markdown file name for the new KanbaCode board',
    value: suggestedName,
    validateInput: (value) => validateBoardFileName(value)
  });

  if (!fileName) {
    return undefined;
  }

  const fileUri = vscode.Uri.joinPath(targetFolder, fileName.trim());

  try {
    await vscode.workspace.fs.stat(fileUri);
    const overwrite = await vscode.window.showWarningMessage(
      `The file ${fileName.trim()} already exists. Replace it?`,
      { modal: true },
      'Replace'
    );

    if (overwrite !== 'Replace') {
      return undefined;
    }
  } catch {
    // File does not exist yet.
  }

  const boardName = path.parse(fileName.trim()).name;
  const content = createStarterMarkdown(boardName);
  await vscode.workspace.fs.writeFile(fileUri, Buffer.from(content, 'utf8'));
  vscode.window.showInformationMessage(`KanbaCode board created: ${fileName.trim()}`);
  return fileUri;
}

async function pickTargetFolder() {
  const workspaceFolders = vscode.workspace.workspaceFolders ?? [];

  if (workspaceFolders.length === 1) {
    return workspaceFolders[0].uri;
  }

  if (workspaceFolders.length > 1) {
    const pickedFolder = await vscode.window.showWorkspaceFolderPick({
      placeHolder: 'Choose where to create the KanbaCode board'
    });
    return pickedFolder?.uri;
  }

  const selection = await vscode.window.showOpenDialog({
    canSelectFiles: false,
    canSelectFolders: true,
    canSelectMany: false,
    openLabel: 'Create KanbaCode Board Here'
  });

  return selection?.[0];
}

function suggestBoardFileName(targetFolder: vscode.Uri) {
  const workspaceFolder = vscode.workspace.getWorkspaceFolder(targetFolder);
  const folderName = workspaceFolder ? workspaceFolder.name : path.basename(targetFolder.fsPath);
  return `${folderName || 'kanban'}.md`;
}

function validateBoardFileName(value: string) {
  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return 'Enter a file name.';
  }

  if (trimmedValue.includes('/') || trimmedValue.includes('\\')) {
    return 'Use only a file name, not a path.';
  }

  if (!trimmedValue.toLowerCase().endsWith('.md')) {
    return 'The file name must end with .md.';
  }

  return undefined;
}
