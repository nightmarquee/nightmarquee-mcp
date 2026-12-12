# Connect the NightMarquee server

The public check needs NightMarquee's MCP server, https://mcp.nightmarquee.com/mcp, and a NightMarquee account. A free account is enough.

- Claude Code: `claude mcp add --transport http nightmarquee https://mcp.nightmarquee.com/mcp`
- Codex: `codex mcp add nightmarquee --url https://mcp.nightmarquee.com/mcp`
- Claude, ChatGPT, Cursor or VS Code: the steps on https://nightmarquee.com/mcp

Some hosts show a new server's tools only in a new session. If `check_site` is still missing after adding it, say so and ask the user to start one.

The first call opens a NightMarquee sign-in in the browser. Never ask for a code, a password or a token in chat.

## Without the server

The user can enter the address at https://slop.nightmarquee.com, with no account. Before they submit, tell them its box that adds the result to the public board starts ticked, and that they untick it to keep the result private.
