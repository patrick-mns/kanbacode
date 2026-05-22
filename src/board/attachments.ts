import * as path from 'path';
import * as vscode from 'vscode';
import type { KanbanAttachment } from './types';

export function resolveAttachment(target: string, label: string, boardFileUri: vscode.Uri): KanbanAttachment {
  const attachmentUri = toAttachmentUri(target, boardFileUri);
  return {
    label: label || path.basename(attachmentUri.fsPath),
    path: attachmentUri.fsPath,
    uri: attachmentUri.toString()
  };
}

export function toAttachmentUri(target: string, boardFileUri: vscode.Uri) {
  if (/^file:\/\//i.test(target)) {
    return vscode.Uri.parse(target);
  }

  if (path.isAbsolute(target)) {
    return vscode.Uri.file(target);
  }

  return vscode.Uri.file(path.resolve(path.dirname(boardFileUri.fsPath), target));
}
