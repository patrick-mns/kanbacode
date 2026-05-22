import * as vscode from 'vscode';

export async function readMarkdown(fileUri: vscode.Uri) {
  const bytes = await vscode.workspace.fs.readFile(fileUri);
  return Buffer.from(bytes).toString('utf8');
}

export async function writeMarkdown(fileUri: vscode.Uri, markdown: string) {
  await vscode.workspace.fs.writeFile(fileUri, Buffer.from(markdown, 'utf8'));
}
