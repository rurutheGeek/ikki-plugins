// Checks plugins.json, and that every entry leads to a plugin: node check.js
const fs = require("node:fs");
const path = require("node:path");

const list = JSON.parse(fs.readFileSync(path.join(__dirname, "plugins.json"), "utf8"));
const problems = [];
const seen = new Set();
const text = (x) => (typeof x === "string" ? x : x?.en)?.trim();

async function check(x) {
  const bad = (what) => problems.push(`${x.id ?? JSON.stringify(x)}: ${what}`);
  for (const key of Object.keys(x)) if (!["id", "name", "description", "author", "github", "ikki"].includes(key)) bad(`"${key}" is not a field`);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(x.id ?? "")) return bad("id is not usable");
  if (seen.has(x.id)) bad("the id is on the list twice");
  seen.add(x.id);
  for (const key of ["name", "description"]) if (!text(x[key])) bad(`${key} is missing, or has no English`);
  if (!x.author?.trim()) bad("author is missing");
  if (x.ikki !== undefined && !/^\d+(\.\d+){0,2}$/.test(x.ikki)) bad('ikki is not a version such as "0.1.34"');
  const at = /^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)(?:\/tree\/([\w.-]+)((?:\/[\w.-]+)*))?$/.exec(x.github ?? "");
  if (!at) return bad("github is not the address of a repository, or of a folder in it");
  const [, repo, ref = "HEAD", folder = ""] = at;
  const r = await fetch(`https://raw.githubusercontent.com/${repo}/${ref}${folder}/plugin.json`);
  if (!r.ok) return bad(`there is no plugin.json at ${x.github} (${r.status})`);
  const manifest = await r.json().catch(() => null);
  if (!manifest) return bad("plugin.json cannot be read");
  if (manifest.id !== x.id) bad(`plugin.json has the id "${manifest.id}"`);
  if (!manifest.version) bad("plugin.json has no version");
}

(async () => {
  for (const x of list) await check(x);
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(`${list.length} plugins`);
})();
