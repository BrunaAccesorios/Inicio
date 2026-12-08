const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const sharp = require("sharp");

const root = process.cwd();
const output = path.join(root, "assets/optimized");
fs.mkdirSync(output, { recursive: true });
const files = ["index.html"];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".html")) files.push(file);
  }
}
for (const dir of ["productos", "categorias", "buscar"]) walk(dir);
const pages = files.map(file => ({ file, html: fs.readFileSync(file, "utf8") }));
// HTMLParser preserves decoded attribute values without rewriting page markup.
const parser = `import json,sys
from html.parser import HTMLParser
class Images(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True); self.images=[]
 def handle_starttag(self,tag,attrs):
  if tag.lower()=="img": self.images.append(dict(attrs))
 def handle_startendtag(self,tag,attrs): self.handle_starttag(tag,attrs)
result=[]
for page in json.load(sys.stdin):
 p=Images(); p.feed(page); result.append(p.images)
json.dump(result,sys.stdout,ensure_ascii=False)
`;
const parsed = spawnSync(process.env.BRUNA_PYTHON || "python", ["-c", parser], {
  input: JSON.stringify(pages.map(p => p.html)), encoding: "utf8", maxBuffer: 30e6,
  env: { ...process.env, PYTHONIOENCODING: "utf-8" },
});
if (parsed.status !== 0) throw Error(parsed.stderr || "HTML parsing failed");
const imageAttrs = JSON.parse(parsed.stdout);
const cache = new Map();
const sourceBytes = new Map();
const missing = new Set();
let generatedBytes = 0;
let changedPages = 0;
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;");
function resolveSource(file, src) {
  if (!src || /^(?:https?:|data:|\/\/)/i.test(src)) return null;
  const absolute = path.resolve(path.dirname(file), decodeURIComponent(src.split(/[?#]/)[0]));
  if (!absolute.startsWith(root + path.sep) || absolute.startsWith(output + path.sep)) return null;
  if (!fs.existsSync(absolute)) { missing.add(path.relative(root, absolute)); return null; }
  if (!/\.(?:jpe?g|png|webp)$/i.test(absolute)) return null;
  return absolute;
}
async function variants(source, widths) {
  const key = source + ":" + widths.join(",");
  if (cache.has(key)) return cache.get(key);
  const job = (async () => {
    const bytes = fs.readFileSync(source);
    sourceBytes.set(source, bytes.length);
    const id = crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 16);
    const meta = await sharp(bytes).metadata();
    const rotated = [5, 6, 7, 8].includes(meta.orientation);
    const originalWidth = rotated ? meta.height : meta.width;
    const originalHeight = rotated ? meta.width : meta.height;
    const results = [];
    for (const width of [...new Set(widths.map(w => Math.min(w, originalWidth)))]) {
      const relative = `assets/optimized/${id}-${width}.webp`;
      const destination = path.join(root, relative);
      if (!fs.existsSync(destination)) {
        await sharp(bytes).rotate().resize({ width, withoutEnlargement: true })
          .webp({ quality: width >= 1200 ? 90 : 87, effort: 4 }).toFile(destination);
      }
      generatedBytes += fs.statSync(destination).size;
      results.push({ relative, width, height: Math.round(originalHeight * width / originalWidth) });
    }
    return results;
  })();
  cache.set(key, job);
  return job;
}
function urlFor(file, asset) { return path.relative(path.dirname(file), path.join(root, asset)).replaceAll("\\", "/"); }
function serialize(attrs) { return "<img " + Object.entries(attrs).filter(([,v]) => v != null).map(([k,v]) => `${k}="${escape(v)}"`).join(" ") + " />"; }
async function processPage(page, index) {
  const tags = [...page.html.matchAll(/<img\b[^>]*>/gi)];
  if (tags.length !== imageAttrs[index].length) throw Error("Image count mismatch: " + page.file);
  const replacements = [];
  for (let i = 0; i < tags.length; i++) {
    const attrs = { ...imageAttrs[index][i] };
    const source = resolveSource(page.file, attrs.src);
    if (!source) continue;
    const isThumb = page.html.slice(Math.max(0, tags[i].index - 500), tags[i].index).lastIndexOf("bruna-thumb") > page.html.slice(Math.max(0, tags[i].index - 500), tags[i].index).lastIndexOf("</button>");
    const isMain = attrs.id === "product-main-image";
    const isBrand = /marca[\\/]/.test(source) && !/(?:publi|hero)/.test(path.basename(source));
    const images = await variants(source, isMain ? [1600] : isThumb ? [160] : isBrand ? [160] : [400, 800]);
    const largest = images.at(-1);
    attrs.src = urlFor(page.file, largest.relative);
    attrs.width = largest.width;
    attrs.height = largest.height;
    attrs.decoding = "async";
    if (isMain || isBrand) { attrs.loading = "eager"; attrs.fetchpriority = isMain ? "high" : "auto"; }
    else attrs.loading = "lazy";
    if (images.length > 1) {
      attrs.srcset = images.map(v => `${urlFor(page.file, v.relative)} ${v.width}w`).join(", ");
      attrs.sizes = "(max-width: 575px) 46vw, (max-width: 991px) 30vw, 300px";
    }
    replacements.push({ start: tags[i].index, end: tags[i].index + tags[i][0].length, value: serialize(attrs) });
  }
  let html = page.html;
  for (const r of replacements.reverse()) html = html.slice(0, r.start) + r.value + html.slice(r.end);
  // Gallery buttons must open the large photo, never the tiny thumbnail.
  const dataImages = [...html.matchAll(/data-image="([^"]+)"/g)];
  for (const match of dataImages.reverse()) {
    const source = resolveSource(page.file, match[1]);
    if (!source) continue;
    const image = (await variants(source, [1600]))[0];
    html = html.slice(0, match.index) + `data-image="${urlFor(page.file, image.relative)}"` + html.slice(match.index + match[0].length);
  }
  const backgrounds = [...html.matchAll(/background-image:\s*url\('([^']+)'\)/g)];
  for (const match of backgrounds.reverse()) {
    const source = resolveSource(page.file, match[1]);
    if (!source) continue;
    const image = (await variants(source, [1600]))[0];
    html = html.slice(0, match.index) + `background-image: url('${urlFor(page.file, image.relative)}')` + html.slice(match.index + match[0].length);
  }
  html = html.replace(/js\/scripts\.js(?:\?v=[^"]*)?/g, "js/scripts.js?v=20261208-performance");
  html = html.replace(/css\/bruna-modern\.css(?:\?v=[^"]*)?/g, "css/bruna-modern.css?v=20261208-performance");
  if (html !== page.html) {
    fs.writeFileSync(page.file + ".optimize.tmp", html);
    fs.renameSync(page.file + ".optimize.tmp", page.file);
    changedPages++;
  }
}
(async () => {
  for (let i = 0; i < pages.length; i += 4) {
    await Promise.all(pages.slice(i, i + 4).map((p, j) => processPage(p, i + j)));
    if (i % 40 === 0) console.log("Pages: " + Math.min(i + 4, pages.length) + "/" + pages.length);
  }
  const cssFile = "css/bruna-modern.css";
  let css = fs.readFileSync(cssFile, "utf8");
  const backgrounds = [...css.matchAll(/url\("([^"]+)"\)/g)];
  for (const match of backgrounds.reverse()) {
    const source = resolveSource(cssFile, match[1]);
    if (!source) continue;
    const image = (await variants(source, [1600]))[0];
    css = css.slice(0, match.index) + `url("${urlFor(cssFile, image.relative)}")` + css.slice(match.index + match[0].length);
  }
  fs.writeFileSync(cssFile + ".optimize.tmp", css); fs.renameSync(cssFile + ".optimize.tmp", cssFile);
  console.log(JSON.stringify({ changedPages, originalImages: sourceBytes.size, sourceBytes: [...sourceBytes.values()].reduce((a,b) => a+b,0), missing: [...missing] }));
})().catch(error => { console.error(error); process.exit(1); });
