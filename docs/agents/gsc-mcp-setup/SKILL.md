---
name: gsc-mcp-setup
description: Set up or repair the Google Search Console MCP (mcp-gsc) for this repo's Work of Ekajaya portfolio. Use when the `gsc-work-of-ekajaya` server is missing, unauthenticated, or needs a credential on a new or headless machine.
---

# GSC MCP — Work of Ekajaya

This repo's `.mcp.json` carries `gsc-work-of-ekajaya`, scoped to this checkout
and read-only. The credential lives outside the repo at
`~/.config/mcp-gsc/work-of-ekajaya/`; it never enters git.

Invariant: the server is configured at the repo root, not in a user-level
config, and the credential directory is mode 700 with its files at mode 600.

## Prereqs

- `uvx` and `jq` on PATH (`command -v uvx jq`). Install uv with `brew install uv`
  or `curl -LsSf https://astral.sh/uv/install.sh | sh`; install jq with
  `brew install jq` or `sudo apt install jq`.
- A Google Cloud project with `searchconsole.googleapis.com` enabled, plus an
  OAuth desktop client or a service-account key.

## Steps

1. **Confirm the entry.** `jq -e '.mcpServers | has("gsc-work-of-ekajaya")' .mcp.json`.
   If missing, merge this into `.mcp.json` and keep the other servers:

   ```json
   "gsc-work-of-ekajaya": {
     "command": "bash",
     "args": [
       "-c",
       "GSC_CONFIG_DIR=\"$HOME/.config/mcp-gsc/work-of-ekajaya\" GSC_OAUTH_CLIENT_SECRETS_FILE=\"$HOME/.config/mcp-gsc/work-of-ekajaya/client_secrets.json\" exec uvx mcp-search-console"
     ]
   }
   ```

2. **Get a credential** in `~/.config/mcp-gsc/work-of-ekajaya/` (mode 700) and
   save every file with mode 600. Pick one:
   - **Desktop OAuth.** In Google Cloud, enable `searchconsole.googleapis.com`,
     create a desktop OAuth client, and save its JSON as `client_secrets.json`.
     Run step 3 and sign in as the account that holds
     `sc-domain:workofekajaya.com`. If the consent screen is in Testing, add
     that account under Test users first.
   - **Headless service account.** Create a service-account key as
     `service_account.json`; add the service-account email as **Full** in
     Search Console -> Settings -> Users and permissions; replace the entry's
     env with `GSC_CREDENTIALS_PATH="$HOME/.config/mcp-gsc/work-of-ekajaya/service_account.json"`
     plus `GSC_SKIP_OAUTH=true`.
   - **Token copy.** From a machine that already finished OAuth, copy
     `token.json` and `client_secrets.json` over SSH into the same directory,
     then `chmod 600`. The token is a refresh token; never commit or paste it.

3. **Verify.**

   ```sh
   { printf '%s\n' \
     '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"gsc-verify","version":"0"}}}' \
     '{"jsonrpc":"2.0","method":"notifications/initialized"}' \
     '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"list_properties","arguments":{}}}'
     sleep 5; } \
   | bash -c "$(jq -r '.mcpServers["gsc-work-of-ekajaya"].args[1]' .mcp.json)" 2>/dev/null \
   | tail -n 1 | jq -r '.result.content[0].text' | jq -r '.properties[].site_url'
   ```

   Expect `sc-domain:workofekajaya.com` and `sc-domain:profill.link`.

4. **Prove the scope.** Run `omp render-system` or `claude mcp list` from this
   repo root and look for `gsc-work-of-ekajaya`. From a parent folder or another
   repo it must be absent. Do not add it to user-level config.

5. **Lock down.** `chmod 600 ~/.config/mcp-gsc/work-of-ekajaya/*.json`;
   `git status` must show no credential file. Do not commit or push.

## Gotchas

- Project MCP is cwd-only: launch the harness in this repo root, not in
  `Work of Ekajaya Portfolio`.
- The old `work-of-ekajaya` OAuth desktop client was deleted upstream. Use the
  `profill-link` desktop client; the consent page says "Profill".
- The OAuth consent screen in **Testing** admits only listed test users; add the
  signing-in account or publish the app, or Google returns `Access blocked`.
- `GSC_CONFIG_DIR` is not tilde-expanded. The `bash -c` entry expands `$HOME`.
- Leave `GSC_ALLOW_DESTRUCTIVE` unset. `GSC_ALLOW_WRITE` stays unset in `.mcp.json`; see Write scope.

## Write scope

The checked-in entry and the token are read-only on purpose: `token.json` carries only
`webmasters.readonly`, and `.mcp.json` leaves `GSC_ALLOW_WRITE` unset. Reading sitemaps and
inspecting URLs never needs more.

A write is a deliberate, manual pass, not a config change. There is no `mcp-gsc` command; the
server is `uvx mcp-search-console`, mounted by `.mcp.json`.

1. **Back up** the read-only token: `cp token.json /tmp/gsc-token-backup.json` and `chmod 600` it.
2. **Start the consent flow.** Write the init, `notifications/initialized`, and a
   `tools/call reauthenticate` request to a file, then run the server with stdin from that file and
   the write env set. Run it as a supervised long-lived process: it blocks on
   `flow.run_local_server()` until the browser callback returns, so a short job deadline kills it.

   ```sh
   GSC_ALLOW_WRITE=true \
   GSC_CONFIG_DIR="$HOME/.config/mcp-gsc/work-of-ekajaya" \
   GSC_OAUTH_CLIENT_SECRETS_FILE="$HOME/.config/mcp-gsc/work-of-ekajaya/client_secrets.json" \
   uvx mcp-search-console < /tmp/gsc-reauth-rpc.txt > /tmp/gsc-reauth.log 2>&1
   ```

   The log prints a `https://accounts.google.com/o/oauth2/auth?...` URL. Open it in a browser that
   has the property owner's Google session, pick the account, and click Continue. The callback
   hits the loopback port in that URL, so the browser must run on this machine.
3. **Confirm the scope.** `token.json` now lists `https://www.googleapis.com/auth/webmasters`.
4. **Mount and write** for that session:
   `o2ctl mcp mount gsc -- bash -c 'GSC_ALLOW_WRITE=true GSC_CONFIG_DIR="$HOME/.config/mcp-gsc/work-of-ekajaya" GSC_OAUTH_CLIENT_SECRETS_FILE="$HOME/.config/mcp-gsc/work-of-ekajaya/client_secrets.json" exec uvx mcp-search-console'`
5. **Unmount and restore** the read-only token from the backup, `chmod 600`, then prove the read
   path with `list_properties` on a default mount. A step-up consent can invalidate the older
   refresh token, so check before deleting the backup.

Do not commit `GSC_ALLOW_WRITE` into `.mcp.json`.

Known state, as of 22 Dec 2026: `https://workofekajaya.com/sitemap.xml` is submitted and valid with
10 URLs. `/` and `/cv/` are indexed; every other published URL has been added to the priority crawl
queue. The old
`https://workofekajaya.com/sitemap-index.xml` entry still appears even though it returns 404; Google
drops a 404 sitemap on its own, so leave it. Deleting it needs `GSC_ALLOW_DESTRUCTIVE`, which also
unlocks `add_site` and `delete_site`.

Request indexing has no API call. Use the inspection page
(`inspect_url_enhanced` returns `inspection_result_link`) and click Request indexing there.
