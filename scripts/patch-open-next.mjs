// Works around an OpenNext bundling bug: cookie@1.x is an __esModule CJS build with no default
// export, so `import_cookie.default.parse` throws and every request carrying a Cookie header
// returns 500. Run after `opennextjs-cloudflare build`, before deploy.
import { readFileSync, writeFileSync } from "node:fs";

const files = [".open-next/middleware/handler.mjs", ".open-next/server-functions/default/handler.mjs", ".open-next/server-functions/default/index.mjs"];
let patched = 0;
for (const f of files) {
  let src;
  try { src = readFileSync(f, "utf8"); } catch { continue; }
  const out = src.replace(/\b(import_cookie\d*)\.default\.parse\(/g, (_, m) => (patched++, `(${m}.default ?? ${m}).parse(`));
  if (out !== src) writeFileSync(f, out);
}
console.log(`patch-open-next: ${patched} cookie import(s) fixed`);
