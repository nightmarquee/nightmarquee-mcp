# Changelog

## 0.1.14 (2026-12-23)

- A locked prompt says only why the site keeps it locked. Someone who bought one prompt and has not opened it yet is told to open it on its scene page, and no longer reads first that it comes with any plan.
- The skills say a paid design needs a plan, unless the account already owns that design's prompt.
- The routes it calls are unchanged.

## 0.1.13 (2026-12-21)

- The remote studio address, `https://mcp.nightmarquee.com/studio`, no longer lists `create_scene`, `start_photo_upload`, `add_photo_from_url`, `quote`, `confirm_spend` or `pick_take`, nor the quote card. Scenes are no longer made from chat: sites are made in the new studio on nightmarquee.com. The studio address keeps `search_designs`, `get_scene`, `get_job`, `list_scenes`, `get_footage` and `get_account`, to read what you made before. Listed in step with the remote server's change.
- The README says `open_in_studio` links to the new studio, where you ask for changes in a chat.
- The code and the routes it calls are unchanged.

## 0.1.12 (2026-12-14)

- The remote server's `open_in_studio` takes an optional `project`, the id of one of your own projects on a design, and once the new studio opens to everyone it returns a link to that studio. Listed in step with the remote server's change.
- The code and the routes it calls are unchanged.

## 0.1.11 (2026-11-25)

- The README lists the remote server's tools near the top, and puts this package's own tools and footage under "The older way", so a listing copied from the README names the right tools.
- The package, registry and manifest descriptions match the remote server's: cinematic website designs with build prompts and starters, plus a check for AI-look problems.
- The code and the routes it calls are unchanged.

## 0.1.10 (2026-11-25)

- The README's ChatGPT step says to name the connection NightMarquee and add the icon, since ChatGPT shows only what you enter.
- The README says the remote server also serves the skills over MCP, which Claude Code 2.1.331 and later load once the server is added.
- The code and the routes it calls are unchanged.

## 0.1.9 (2026-11-23)

- The README gives ChatGPT's current steps: open chatgpt.com/plugins, add a custom MCP server, choose OAuth or no authentication, then install it. Developer mode is no longer needed.
- The README and the manifest name the package's new home, `nightmarquee/nightmarquee-mcp`, for the plugin, the skills and support, and the README lists the plugin under Claude Code's remote install.
- The code and the routes it calls are unchanged.

## 0.1.8 (2026-11-13)

- Listings point at the remote server, `https://mcp.nightmarquee.com/mcp`, and name this package as the older way. The registry entry gains the remote address next to the npm package, and the package's repository link is the public one, `ant-dev-lab/nightmarquee-mcp`.
- The README leads with the remote address, one line per editor, and lists the network calls this package makes.
- The README says a revoked token is kept and marked revoked, instead of deleted.
- Carries everything 0.1.7 held, which was never published to npm: the wording below.
- The code and the routes it calls are unchanged.

## 0.1.7 (2026-10-30)

- Says "a plan" where it named the retired tier: the locked line is `Locked: "slug" comes with any plan.`, the upsell falls back to "See plans:", and footage and the catalogue count say "with a plan". The `tier: "unlimited"` value in tool input and output is unchanged.
- Says "live demos" instead of "live previews".
