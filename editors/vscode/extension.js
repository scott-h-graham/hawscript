/* Starts the Language Server Patter fur .haw files. */
'use strict';
const path = require('path');
const vscode = require('vscode');
const { LanguageClient, TransportKind } = require('vscode-languageclient/node');

let client;
function activate(context) {
  const configured = vscode.workspace.getConfiguration('hawscript').get('serverPath');
  const server = configured || context.asAbsolutePath(path.join('..', '..', 'lsp', 'server.js'));
  client = new LanguageClient('hawscript', 'Language Server Patter',
    { run: { module: server, transport: TransportKind.stdio }, debug: { module: server, transport: TransportKind.stdio } },
    { documentSelector: [{ scheme: 'file', language: 'hawscript' }] });
  client.start();
}
function deactivate() { return client ? client.stop() : undefined; }
module.exports = { activate, deactivate };
