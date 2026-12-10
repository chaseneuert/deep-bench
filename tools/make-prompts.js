// Regenerates PROMPTS.md from data.js using the game's own scoring code.
// Usage: node tools/make-prompts.js
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = html.split("<script>")[1].split("</script>")[0];
const el = () => ({ textContent: "", innerHTML: "", classList: { toggle() {} }, style: {}, focus() {} });
const ctx = { window: {}, document: { getElementById: el }, localStorage: { getItem: () => null, setItem() {} },
  performance, requestAnimationFrame() {}, cancelAnimationFrame() {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), ctx);
vm.runInContext(js, ctx);
const { score, PROMPTS } = ctx.window.DeepBench;

let out = `# Deep Bench: Prompt List\n\n`;
out += `${PROMPTS.length} prompts and ${PROMPTS.reduce((n, p) => n + p.answers.length, 0)} accepted answers. `;
out += `Facts are locked through the ${ctx.window.DEEP_BENCH.lockedThrough}, including the 2026 draft.\n\n`;
out += `**Est. %** is the estimated share of players who would give that answer. Rarer answers land deeper on the court and score more points.\n\n`;
out += `| Tier | Est. % of players | Points |\n|---|---|---|\n| Layup | over 13% | 10 to 28 |\n| Mid-range | 3% to 13% | 29 to 48 |\n| Three | 0.75% to 3% | 49 to 70 |\n| Logo shot | under 0.75% | 71 to 100 |\n\n`;
PROMPTS.forEach((p, i) => {
  out += `## ${i + 1}. ${p.q}\n\n`;
  if (p.note) out += `_${p.note}_\n\n`;
  out += `${p.answers.length} answers.\n\n| Answer | Est. % | Tier | Points |\n|---|---:|---|---:|\n`;
  for (const a of [...p.answers].sort((x, y) => y.pct - x.pct)) {
    const s = score(a.pct);
    out += `| ${a.name} | ${a.pct} | ${s.tier.name} | ${s.points} |\n`;
  }
  out += `\n`;
});
fs.writeFileSync(path.join(root, "PROMPTS.md"), out);
console.log("Wrote PROMPTS.md");
