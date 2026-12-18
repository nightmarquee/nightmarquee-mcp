---
name: "nightmarquee-alder-court"
description: "Alder Court: A residential building's site where scrolling films it going up, from red earth to a living room. One continuous camera move, scrubbed by scroll: red earth is thrown at the lens, the slab is poured, the camera threads between concrete columns, pulls back to the frame, finds a welder's sparks, watches the facade close up, then rises up the building and into a top-floor living room. The headline and the site's counters change with every stage. Below it, drag the block on day 1 into the building on day 540, tap a level for its homes and save a residence brief. Builds the NightMarquee \"Alder Court\" page; live demo at https://nightmarquee.com/demo/alder-court."
---

# Alder Court

A residential building's site where scrolling films it going up, from red earth to a living room. Live demo: https://nightmarquee.com/demo/alder-court

One continuous camera move, scrubbed by scroll: red earth is thrown at the lens, the slab is poured, the camera threads between concrete columns, pulls back to the frame, finds a welder's sparks, watches the facade close up, then rises up the building and into a top-floor living room. The headline and the site's counters change with every stage. Below it, drag the block on day 1 into the building on day 540, tap a level for its homes and save a residence brief.

## Get the prompt

The prompt is kept current on nightmarquee.com, so fetch it rather than writing the page from this summary.

- With the NightMarquee MCP server (https://mcp.nightmarquee.com/mcp): `get_design(slug: "alder-court", tool: "claude")`. Pass the `tool` for the editor you are in (lovable, bolt, cursor, claude or codex) and `brand` for the person's brand or site name, up to 24 characters.
- Without it: ask the person to open https://nightmarquee.com/p/alder-court, choose their tool and copy the prompt. The page loads it in the browser, so fetching the page will not show it.

## Starter and footage

These need a connected NightMarquee account.

- Starter: `get_starter(slug: "alder-court")`. `get_design`'s result has `starter.available`. If you cannot see it, call `get_starter` anyway; a `not_found` answer means there is none. It returns a download link that lasts ten minutes. The zip unpacks to `alder-court-starter/`: run `npm install` and `npm run dev` inside it. Each account gets 5 starters a day, and asking again for the same one within ten minutes is not counted twice.
- Footage: `get_footage(slug: "alder-court")`. The starter already plays the clips online, so download them only to work offline or to build from the prompt. Save each file into `public/drops/alder-court/` under its `name`, while the links work (ten minutes); a starter then uses them when started with `NEXT_PUBLIC_FOOTAGE_LOCAL=1 npm run dev`. Skip the files named `*-original.mp4`: they are the large original masters, needed only to re-encode. Quote each link in the shell, since it contains `&`: `curl -fL --create-dirs -o public/drops/alder-court/hero.mp4 "<url>"`.

## Install with shadcn

`npx shadcn@latest add @nightmarquee/alder-court`. It needs no account and no key. It adds the design's files to the project the person is in.

Build the page, then compare it with the demo. Prompt licence: https://nightmarquee.com/license
