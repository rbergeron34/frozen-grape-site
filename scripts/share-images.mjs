// Renders each app's 1200×630 link-preview image to public/assets/apps/<slug>/og.png.
// Uses the site's own fonts and screenshots, and the installed Google Chrome:
//   node scripts/share-images.mjs [slug …]
// Kartraption and Hoops Trivia 2.0 have their own art and aren't listed here.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const file = (p) => pathToFileURL(path.join(ROOT, p)).href;

const APPS = {
  "guiding-light": { name: "Guiding Light", line: "A verse, then<br>room to answer.", font: "playfair-display-italic", weight: 500, style: "italic", size: 78, bg: "#ece7df", ink: "#14130f", accent: "#835a14", glow: "#c28a2c33" },
  brighterstart: { name: "BrighterStart", line: "Wake up and<br>actually get up.", font: "nunito", weight: 900, size: 80, bg: "linear-gradient(180deg,#87cefa,#e1f3ff 85%)", ink: "#10304a", accent: "#10304a", glow: "#ffffffaa", screen: "home-2-0.png" },
  "daily-proverb": { name: "Daily Proverb", line: "One proverb a day, beautifully set.", font: "lora", weight: 600, size: 72, bg: "#f7f4ec", ink: "#2f4a2b", accent: "#7c6210", glow: "#b08c1e26" },
  lockin: { name: "LockIN", line: "Keep your easy<br>runs easy.", font: "barlow-condensed-700", weight: 700, size: 112, caps: true, bg: "#0a0a0b", ink: "#f4f6ef", accent: "#d2ff3a", glow: "#d2ff3a26", dark: true },
  count21: { name: "Count21", line: "Learn to count cards, one idea at a time.", font: "newsreader", weight: 600, size: 74, bg: "#0e1012", ink: "#f4efe2", accent: "#f0b849", glow: "#f0b84926", dark: true },
  "hoops-connect": { name: "Hoops Slate", line: "Six basketball puzzles. One fresh slate a day.", font: null, weight: 900, size: 70, bg: "#fbf9f4", ink: "#14181e", accent: "#a84f16", glow: "#d2742e33", screen: "home-1-1.png" },
  passphoto: { name: "PassPhoto", line: "Your real photo, checked against US passport rules.", font: "plus-jakarta-sans", weight: 800, size: 62, bg: "#eaf1fa", ink: "#273951", accent: "#365f99", glow: "#bdd5f2", screen: "review-1-0.png" },
};

const html = (slug, a) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Body;src:url("${file("src/fonts/plus-jakarta-sans.woff2")}");font-weight:200 800}
${a.font ? `@font-face{font-family:Display;src:url("${file(`src/fonts/${a.font}.woff2`)}");font-weight:100 900;font-style:${a.style ?? "normal"}}` : ""}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:${a.bg};color:${a.ink};font-family:Body,sans-serif}
.glow{position:absolute;right:-60px;top:-20px;width:680px;height:680px;border-radius:50%;background:radial-gradient(circle,${a.glow},transparent 68%)}
.copy{position:absolute;left:72px;top:64px;bottom:60px;width:680px;display:flex;flex-direction:column}
.app{display:flex;align-items:center;gap:22px;font-size:34px;font-weight:700;letter-spacing:-.02em}
.app img{width:92px;height:92px;border-radius:21px;box-shadow:0 0 0 1px ${a.dark ? "#ffffff24" : "#00000014"}}
h1{margin:auto 0;font-family:${a.font ? "Display" : "Georgia"},serif;font-weight:${a.weight};font-style:${a.style ?? "normal"};font-size:${a.size}px;line-height:${a.caps ? 0.96 : 1.08};letter-spacing:${a.caps ? "-.005em" : "-.02em"};text-wrap:balance;${a.caps ? "text-transform:uppercase;" : ""}}
.studio{font-size:22px;font-weight:600;color:${a.accent}}
.phone{position:absolute;right:84px;top:62px;width:330px;height:718px;padding:9px;border-radius:52px;background:${a.dark ? "#2b2d30" : "#17150f"};box-shadow:0 30px 70px ${a.dark ? "#000000a0" : "#2b20133d"}}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:43px;display:block}
</style><div class="glow"></div><div class="copy"><div class="app"><img src="${file(`public/assets/apps/${slug}/icon.png`)}">${a.name}</div><h1>${a.line}</h1><div class="studio">Frozen Grape Studios</div></div><div class="phone"><img src="${file(`public/assets/apps/${slug}/${a.screen ?? "screen-1.png"}`)}"></div>`;

const wanted = process.argv.slice(2);
const tmp = mkdtempSync(path.join(tmpdir(), "share-images-"));
try {
  for (const [slug, app] of Object.entries(APPS)) {
    if (wanted.length && !wanted.includes(slug)) continue;
    const page = path.join(tmp, `${slug}.html`);
    writeFileSync(page, html(slug, app));
    const out = path.join(ROOT, "public/assets/apps", slug, "og.png");
    execFileSync(CHROME, ["--headless=new", `--user-data-dir=${path.join(tmp, "profile")}`, "--allow-file-access-from-files", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630", "--virtual-time-budget=3000", `--screenshot=${out}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 30000 });
    console.log(path.relative(ROOT, out));
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
