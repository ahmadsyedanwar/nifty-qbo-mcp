# AIT-local QuickBooks MCP copy

This is the workspace-local copy of the QuickBooks Online MCP server for the `ait-bookkeeper` agent.

## Location

- Server root: `/home/azureuser/.openclaw/workspace-ait/quickbooks-mcp`
- Entry point: `/home/azureuser/.openclaw/workspace-ait/quickbooks-mcp/dist/index.js`
- Env file: `/home/azureuser/.openclaw/workspace-ait/quickbooks-mcp/.env`

## Why this exists

Keeping a copy inside the workspace makes it easier for the `ait-bookkeeper` agent and related local tooling to find and use a stable path.

## Notes

- The compiled `dist/` directory is present.
- Dependencies are installed in local `node_modules/`.
- `.env` is copied locally so the MCP server can resolve credentials relative to its own module path.
- Live verification was done by running `node fetch-ait-data.mjs` from this local copy.

## Refresh / sync from source

Source repo currently lives at:
`/home/azureuser/project/quickbooks-online-mcp-server`

To refresh this workspace-local copy from the source repo:

```bash
rsync -a --delete \
  --exclude node_modules \
  --exclude .git \
  /home/azureuser/project/quickbooks-online-mcp-server/ \
  /home/azureuser/.openclaw/workspace-ait/quickbooks-mcp/

cd /home/azureuser/.openclaw/workspace-ait/quickbooks-mcp
npm install --ignore-scripts
cp /home/azureuser/project/quickbooks-online-mcp-server/.env .env
```

## Verification

```bash
cd /home/azureuser/.openclaw/workspace-ait/quickbooks-mcp
node fetch-ait-data.mjs
```
