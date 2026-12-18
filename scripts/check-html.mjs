import { readFile } from "node:fs/promises";
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
const inline = scripts.map((match) => match[1]).filter((body) => body.trim());
if (!inline.length) throw new Error("No inline application script found.");
for (const [index, body] of inline.entries()) {
  try { new Function(body); }
  catch (error) { throw new Error("Inline script " + (index + 1) + " has invalid JavaScript: " + error.message); }
}
console.log("Validated " + inline.length + " inline script(s).");
