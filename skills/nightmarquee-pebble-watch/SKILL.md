---
name: "nightmarquee-pebble-watch"
description: "Pebble Watch: A plush otter who turns his whole head to follow your cursor, looks up when you point above him and waves back. Pip, a plush baby sea otter in a knitted neckerchief, holds up the pebble he found. Move the cursor and his whole head turns to follow it, smoothly, from one shoulder to the other; point above him and he faces you and lifts his chin. Press Wave to Pip and he waves back. Leave him alone and he glances about and blinks. His head is a dense run of filmed frames, picked by how far he moves, so he never jumps or stalls. Builds the NightMarquee \"Pebble Watch\" page; live demo at https://nightmarquee.com/demo/pebble-watch."
---

# Pebble Watch

A plush otter who turns his whole head to follow your cursor, looks up when you point above him and waves back. Live demo: https://nightmarquee.com/demo/pebble-watch

Pip, a plush baby sea otter in a knitted neckerchief, holds up the pebble he found. Move the cursor and his whole head turns to follow it, smoothly, from one shoulder to the other; point above him and he faces you and lifts his chin. Press Wave to Pip and he waves back. Leave him alone and he glances about and blinks. His head is a dense run of filmed frames, picked by how far he moves, so he never jumps or stalls.

## Get the prompt

The prompt is kept current on nightmarquee.com, so fetch it rather than writing the page from this summary.

- With the NightMarquee MCP server (https://mcp.nightmarquee.com/mcp): `get_design(slug: "pebble-watch", tool: "claude")`. Pass the `tool` for the editor you are in (lovable, bolt, cursor, claude or codex) and `brand` for the person's brand or site name, up to 24 characters.
- Without it: ask the person to open https://nightmarquee.com/p/pebble-watch, choose their tool and copy the prompt. The page loads it in the browser, so fetching the page will not show it.

## Starter and footage

These need a connected NightMarquee account.

- Starter: `get_starter(slug: "pebble-watch")`. `get_design`'s result has `starter.available`. If you cannot see it, call `get_starter` anyway; a `not_found` answer means there is none. It returns a download link that lasts ten minutes. The zip unpacks to `pebble-watch-starter/`: run `npm install` and `npm run dev` inside it. Each account gets 5 starters a day, and asking again for the same one within ten minutes is not counted twice.
- Footage: `get_footage(slug: "pebble-watch")`. The starter already plays the clips online, so download them only to work offline or to build from the prompt. Save each file into `public/drops/pebble-watch/` under its `name`, while the links work (ten minutes); a starter then uses them when started with `NEXT_PUBLIC_FOOTAGE_LOCAL=1 npm run dev`. Skip the files named `*-original.mp4`: they are the large original masters, needed only to re-encode. Quote each link in the shell, since it contains `&`: `curl -fL --create-dirs -o public/drops/pebble-watch/hero.mp4 "<url>"`.

## Install with shadcn

`npx shadcn@latest add @nightmarquee/pebble-watch`. It needs no account and no key. It adds the design's files to the project the person is in.

Build the page, then compare it with the demo. Prompt licence: https://nightmarquee.com/license
