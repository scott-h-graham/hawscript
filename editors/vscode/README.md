# HawScript fur VS Code

Syntax colours fur `.haw` files, plus the Language Server Patter: errors as ye type, yer maw's opinions as warnings, autocomplete an hover.

This hasnae been published tae the marketplace. Tae run it fae the repo:

```sh
cd editors/vscode
npm install
```

Then open the `editors/vscode` folder in VS Code an press F5. That starts a second windae wae the extension loaded. Open any `.haw` file in it.

The language server itsel (`lsp/server.js`) has nae dependencies an speaks plain LSP ower stdio, so any editor that does LSP can use it. Neovim, fur example:

```lua
vim.filetype.add({ extension = { haw = 'hawscript' } })
vim.api.nvim_create_autocmd('FileType', {
  pattern = 'hawscript',
  callback = function()
    vim.lsp.start({ name = 'patter', cmd = { 'node', '/path/tae/hawscript/lsp/server.js' } })
  end,
})
```
