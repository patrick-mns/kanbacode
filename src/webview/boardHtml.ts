import * as vscode from 'vscode';
import { getBoardMarkup } from './boardMarkup';
import { getBoardScript } from './boardScript';
import { getBoardStyles } from './boardStyles';
import { createNonce } from './nonce';

export function getWebviewHtml(webview: vscode.Webview) {
  const nonce = createNonce();

  return `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}';" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>KanbaCode</title>
      <style>
${getBoardStyles()}
      </style>
    </head>
    <body>
${getBoardMarkup()}
      <script nonce="${nonce}">
${getBoardScript()}
      </script>
    </body>
  </html>`;
}
