#!/usr/bin/env node
/* Language Server Patter: a wee LSP server fur HawScript. Speaks JSON-RPC ower stdio.
   Gies ye: errors as ye type, yer maw's opinions as warnings, autocomplete, an hover.
   Start it wae: node lsp/server.js   (or: haw lsp) */
'use strict';
const Tools = require('../tooling.js');

const docs = new Map();
let buf = Buffer.alloc(0);

function send(msg) {
  const body = Buffer.from(JSON.stringify(Object.assign({ jsonrpc: '2.0' }, msg)), 'utf8');
  process.stdout.write('Content-Length: ' + body.length + '\r\n\r\n');
  process.stdout.write(body);
}
function diagnose(uri) {
  const text = docs.get(uri) || '';
  const lines = text.split('\n');
  const r = Tools.maw(text);
  const diagnostics = r.notes.map(n => {
    const i = Math.max(0, Math.min(lines.length - 1, n.line - 1));
    return {
      range: { start: { line: i, character: 0 }, end: { line: i, character: (lines[i] || '').length } },
      severity: r.syntax ? 1 : n.fmt ? 3 : 2, source: r.syntax ? 'hawscript' : 'yer maw', message: n.msg
    };
  });
  send({ method: 'textDocument/publishDiagnostics', params: { uri, diagnostics } });
}
function before(params) {
  const lines = (docs.get(params.textDocument.uri) || '').split('\n');
  const line = lines[params.position.line] || '';
  return { line, upTo: line.slice(0, params.position.character) };
}
function handle(msg) {
  const { id, method, params } = msg;
  switch (method) {
    case 'initialize':
      return send({ id, result: {
        capabilities: { textDocumentSync: 1, hoverProvider: true, completionProvider: { triggerCharacters: ['.', ' '] } },
        serverInfo: { name: 'Language Server Patter', version: '2.2.0' }
      } });
    case 'shutdown': return send({ id, result: null });
    case 'exit': return process.exit(0);
    case 'textDocument/didOpen': docs.set(params.textDocument.uri, params.textDocument.text); return diagnose(params.textDocument.uri);
    case 'textDocument/didChange': docs.set(params.textDocument.uri, params.contentChanges[params.contentChanges.length - 1].text); return diagnose(params.textDocument.uri);
    case 'textDocument/didClose': docs.delete(params.textDocument.uri); return send({ method: 'textDocument/publishDiagnostics', params: { uri: params.textDocument.uri, diagnostics: [] } });
    case 'textDocument/completion': {
      const { upTo } = before(params);
      const items = Tools.complete(upTo).map((c, i) => ({
        label: c.label, detail: c.detail, kind: /\($/.test(c.insert) ? 3 : 14, sortText: String(i).padStart(3, '0'),
        textEdit: { range: { start: { line: params.position.line, character: params.position.character - c.replace }, end: params.position }, newText: c.insert }
      }));
      return send({ id, result: { isIncomplete: false, items } });
    }
    case 'textDocument/hover': {
      const { line } = before(params); const ch = params.position.character;
      const re = /[A-Za-z_']+/g; let m, word = null;
      while ((m = re.exec(line))) if (m.index <= ch && ch <= m.index + m[0].length) word = m[0];
      const text = word && Tools.hover(word);
      return send({ id, result: text ? { contents: { kind: 'markdown', value: text } } : null });
    }
    default:
      if (id !== undefined) send({ id, error: { code: -32601, message: "Ah don't know how tae dae '" + method + "'" } });
  }
}
process.stdin.on('data', chunk => {
  buf = Buffer.concat([buf, chunk]);
  for (;;) {
    const head = buf.indexOf('\r\n\r\n');
    if (head < 0) return;
    const m = /Content-Length: *(\d+)/i.exec(buf.slice(0, head).toString('ascii'));
    if (!m) { buf = buf.slice(head + 4); continue; }
    const len = parseInt(m[1], 10);
    if (buf.length < head + 4 + len) return;
    const body = buf.slice(head + 4, head + 4 + len).toString('utf8');
    buf = buf.slice(head + 4 + len);
    let msg; try { msg = JSON.parse(body); } catch (e) { continue; }
    try { handle(msg); } catch (e) { if (msg.id !== undefined) send({ id: msg.id, error: { code: -32603, message: String(e && e.message) } }); }
  }
});
