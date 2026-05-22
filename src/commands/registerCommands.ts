import * as vscode from 'vscode';
import { createBoardCommand } from './createBoardCommand';
import { openBoardCommand } from './openBoardCommand';

export function registerCommands(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('kanbacode.createBoard', async () => {
      await createBoardCommand(context);
    }),
    vscode.commands.registerCommand('kanbacode.openBoard', async () => {
      await openBoardCommand(context);
    })
  );
}
