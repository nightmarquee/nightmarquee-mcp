import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const src = join(dirname(fileURLToPath(import.meta.url)), "..", "src");

/** Source with comments removed, so only text a person can see is checked. */
function visibleText(file: string): string {
  return readFileSync(join(src, file), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
}

// The house style has no long dashes in anything a person reads, and every
// string here reaches someone: in a tool result, a slash command title or
// stderr.
describe("package copy", () => {
  it.each(readdirSync(src).filter((f) => f.endsWith(".ts")))("%s has no long dashes", (file) => {
    const lines = visibleText(file)
      .split("\n")
      .filter((line) => /[\u2013\u2014]/.test(line));
    expect(lines).toEqual([]);
  });
});

// npm shows the README until the next publish, so its tool lines must say what the remote server does now.
describe("README tool list", () => {
  const readme = readFileSync(join(src, "..", "README.md"), "utf8");

  it("says open_in_studio links to the new studio, not to the design's page", () => {
    const line = readme.split("\n").find((l) => l.startsWith("- `open_in_studio`"));
    expect(line).toContain("a link to the new studio on nightmarquee.com");
    expect(line).not.toContain("the design's page");
  });

  it.each(["create_scene", "start_photo_upload", "add_photo_from_url", "quote", "confirm_spend", "pick_take"])("does not offer the removed tool %s", (tool) => {
    expect(readme).not.toContain(`\`${tool}\``);
  });
});
