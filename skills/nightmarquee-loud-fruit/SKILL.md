---
name: "nightmarquee-loud-fruit"
description: "Loud Fruit: Drag sideways and the next fruit drink fills the whole page. Five cold drinks, each with its own bright color. Drag to pour the next one up the page, or drag back to drain it. Scroll to fill an empty cup step by step, then choose a size and a topping and place a demo order. Builds the NightMarquee \"Loud Fruit\" page; live demo at https://nightmarquee.com/demo/loud-fruit."
---

# Loud Fruit

Drag sideways and the next fruit drink fills the whole page. Live demo: https://nightmarquee.com/demo/loud-fruit

Five cold drinks, each with its own bright color. Drag to pour the next one up the page, or drag back to drain it. Scroll to fill an empty cup step by step, then choose a size and a topping and place a demo order.

## Get the prompt

The prompt is kept current on nightmarquee.com, so fetch it rather than writing the page from this summary.

- With the NightMarquee MCP server (https://mcp.nightmarquee.com/mcp): `get_design(slug: "loud-fruit", tool: "claude")`. Pass the `tool` for the editor you are in (lovable, bolt, cursor, claude or codex) and `brand` for the person's brand or site name, up to 24 characters.
- Without it: ask the person to open https://nightmarquee.com/p/loud-fruit, choose their tool and copy the prompt. The page loads it in the browser, so fetching the page will not show it.

## Starter and footage

These need a connected NightMarquee account.

- Starter: `get_starter(slug: "loud-fruit")`. `get_design`'s result has `starter.available`. If you cannot see it, call `get_starter` anyway; a `not_found` answer means there is none. It returns a download link that lasts ten minutes. The zip unpacks to `loud-fruit-starter/`: run `npm install` and `npm run dev` inside it. Each account gets 5 starters a day, and asking again for the same one within ten minutes is not counted twice.
- Footage: `get_footage(slug: "loud-fruit")`. The starter already plays the clips online, so download them only to work offline or to build from the prompt. Save each file into `public/drops/loud-fruit/` under its `name`, while the links work (ten minutes); a starter then uses them when started with `NEXT_PUBLIC_FOOTAGE_LOCAL=1 npm run dev`. Skip the files named `*-original.mp4`: they are the large original masters, needed only to re-encode. Quote each link in the shell, since it contains `&`: `curl -fL --create-dirs -o public/drops/loud-fruit/hero.mp4 "<url>"`.

## Install with shadcn

`npx shadcn@latest add @nightmarquee/loud-fruit`. It needs no account and no key. It adds the design's files to the project the person is in.

Build the page, then compare it with the demo. Prompt licence: https://nightmarquee.com/license
