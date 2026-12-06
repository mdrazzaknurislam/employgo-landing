#!/usr/bin/env node
// Render a recruitment circular poster from a JSON spec to PNG.
//
//   node render.cjs <spec.json> <out.png> [--theme coffee|royal] [--size portrait|square|story|classic] [--scale 1|2] [--html out.html]
//
// Exit codes: 0 ok, 1 bad input, 2 rendered but content did not fit (PNG still written; shorten text).
const fs = require("fs");
const path = require("path");
const { icon } = require("./icons.cjs");

const SIZES = {
  portrait: [1080, 1350], // Facebook / Instagram feed 4:5 (default)
  square: [1080, 1080],
  story: [1080, 1920], // Reels / Stories / WhatsApp status 9:16
  classic: [1200, 1600], // 3:4, same shape as the original barista circular
};

function arg(name, def) {
  const i = process.argv.indexOf("--" + name);
  return i > -1 ? process.argv[i + 1] : def;
}
const [specPath, outPath] = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !(all[i - 1] || "").startsWith("--"));
if (!specPath || !outPath) {
  console.error("usage: node render.cjs <spec.json> <out.png> [--theme coffee|royal] [--size portrait|square|story|classic] [--scale 1|2] [--html out.html]");
  process.exit(1);
}

const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
const specDir = path.dirname(path.resolve(specPath));
const theme = arg("theme", spec.theme || "coffee");
const sizeName = arg("size", spec.size || "portrait");
const scale = Number(arg("scale", spec.scale || 1));
if (!["coffee", "royal"].includes(theme)) { console.error(`unknown theme "${theme}" (coffee | royal)`); process.exit(1); }
if (!SIZES[sizeName]) { console.error(`unknown size "${sizeName}" (${Object.keys(SIZES).join(" | ")})`); process.exit(1); }
const [W, H] = SIZES[sizeName];

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ic = (name) => `<span class="ico">${icon(name)}</span>`;
const fileUrl = (p) => {
  if (/^(https?:|data:|file:)/.test(p)) return p;
  const abs = path.resolve(specDir, p);
  if (!fs.existsSync(abs)) { console.error(`photo not found: ${abs}`); process.exit(1); }
  return "file://" + abs.split(path.sep).map(encodeURIComponent).join("/");
};

// ---------- sections ----------
function header() {
  const visa = spec.visaCode ? `<div class="visa"><small>Visa Code</small><b>${esc(spec.visaCode)}</b></div>` : "";
  return `<header class="header">
    <div class="emblem${String(spec.emblem || "").startsWith("flag") ? " flag" : ""}">${ic(spec.emblem || "saudiEmblem")}</div>
    <div class="titles">
      ${spec.kicker ? `<div class="kicker" data-fit>${esc(spec.kicker)}</div>` : ""}
      <div class="title bn" data-fit>${esc(spec.title)}</div>
      ${spec.highlight ? `<div class="highlight bn" data-fit>${esc(spec.highlight)}</div>` : ""}
    </div>
    ${visa}
  </header>`;
}

function photos() {
  const list = (spec.photos || []).slice(0, 3);
  if (!list.length) {
    return `<section class="photos icon-hero n1"><div class="frame"><div class="inner">${ic(spec.icon || "briefcase")}</div></div></section>`;
  }
  const frames = list.map((p) => `<div class="frame"><div class="inner" style="background-image:url('${fileUrl(p)}')"></div></div>`).join("");
  return `<section class="photos n${list.length}">${frames}</section>`;
}

function jobcard() {
  if (spec.jobs && spec.jobs.length) {
    // several positions: one pill row each, "title - count"
    return `<section class="jobs">${spec.jobs
      .map((j) => `<div class="jobrow"><div class="badge">${ic(j.icon || spec.icon || "worker")}</div><div class="jn" data-fit>${esc(j.title)}${j.count ? ` - <b>${esc(j.count)}</b>` : ""}</div></div>`)
      .join("")}</section>`;
  }
  if (!spec.job) return "";
  return `<section class="jobcard">
    <div class="badge">${ic(spec.icon || "briefcase")}</div>
    <div class="jt">
      ${spec.job.en ? `<div class="en" data-fit>${esc(spec.job.en)}</div>` : ""}
      ${spec.job.bn ? `<div class="bnt bn" data-fit>${esc(spec.job.bn)}</div>` : ""}
    </div>
  </section>`;
}

function stats() {
  const s = (spec.stats || []).slice(0, 3);
  if (!s.length) return "";
  return `<section class="stats">${s
    .map((x) => {
      const textOnly = !/\d|[০-৯]/.test(String(x.value || ""));
      return `<div class="stat${textOnly ? " textonly" : ""}">${ic(x.icon || "check")}<div class="st">
        ${x.label ? `<div class="lab bn">${esc(x.label)}</div>` : ""}
        <div class="val bn"${textOnly ? "" : " data-fit"}>${esc(x.value)}</div>
        ${x.unit ? `<div class="unit bn">${esc(x.unit)}</div>` : ""}
      </div></div>`;
    })
    .join("")}</section>`;
}

function listBlock(title, items, bulletIcon) {
  if (!items || !items.length) return "";
  const li = items
    .map((it) => {
      const o = typeof it === "string" ? { text: it } : it;
      return `<li class="${o.warn ? "warn" : ""}"><span class="bul">${ic(o.warn ? "warning" : bulletIcon)}</span><span>${esc(o.text)}</span></li>`;
    })
    .join("");
  const texts = items.map((it) => (typeof it === "string" ? it : it.text));
  const short = texts.length >= 4 && Math.max(...texts.map((t) => t.length)) <= 22;
  return `<div class="list">${title ? `<h3 class="bn">${esc(title)}</h3>` : ""}<ul class="bn${short ? " short" : ""}">${li}</ul></div>`;
}

function lists() {
  const bullet = theme === "coffee" ? "bean" : "check";
  const a = listBlock(spec.detailsTitle ?? "চাকরির বিবরণ", spec.details, bullet);
  const b = listBlock(spec.benefitsTitle ?? "সুবিধাসমূহ", spec.benefits, bullet);
  if (!a && !b) return "";
  const html = `<section class="lists ${a && b ? "two" : "one"}">${a}${b}</section>`;
  // a single list of short items reads better in two columns
  return a && b ? html : html.replace('class="bn short"', 'class="bn short cols2"');
}

function contact() {
  const c = spec.contact || {};
  const phones = c.phones || [];
  if (!phones.length) return "";
  return `<section class="contact">${ic("phone")}<div class="nums" data-fit>${esc(c.label ?? "Call")} ${phones.map(esc).join(" &amp; ")}</div></section>`;
}

function agency() {
  const a = spec.agency;
  if (!a || (!a.name && !a.license)) return "";
  const parts = [a.name, a.license && `RL-${String(a.license).replace(/^RL-?/i, "")}`, a.address].filter(Boolean).map(esc);
  return `<div class="agency bn" data-fit>${parts.join(" · ")}</div>`;
}

function footer() {
  const f = spec.footer || [];
  if (!f.length) return "";
  return `<div class="footer bn" data-fit>${f.map(esc).join(`<span class="dot">•</span>`)}</div>`;
}

function deco() {
  if (theme === "coffee") {
    // Scattered beans along the edges, deterministic positions.
    const spots = [
      [4, 34, 40, -20], [92, 31, 34, 30], [2, 62, 46, 15], [94, 66, 40, -35], [3, 80, 54, 40],
      [95, 84, 56, -10], [8, 94, 60, 70], [88, 95, 64, 20], [15, 98, 44, -50], [80, 99, 48, 60], [50, 99.5, 36, 10],
    ];
    const beans = spots
      .map(([x, y, s, r]) => `<span class="ico" style="position:absolute;left:${x}%;top:${y}%;width:${s * 0.75}px;height:${s}px;color:#5a321c;transform:translate(-50%,-50%) rotate(${r}deg);opacity:.9">${icon("bean")}</span>`)
      .join("");
    const swirl = `<svg viewBox="0 0 1080 1350" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:.55">
      <path d="M1080 420 C 900 520, 1040 700, 880 820 S 1000 1100, 860 1350" stroke="#fff6ea" stroke-width="70" fill="none" stroke-linecap="round"/>
      <path d="M0 500 C 120 600, 20 760, 140 880" stroke="#fff6ea" stroke-width="50" fill="none" stroke-linecap="round"/></svg>`;
    return `<div class="deco">${swirl}${beans}</div>`;
  }
  return `<div class="deco"><svg viewBox="0 0 1080 1350" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%">
    <path d="M-40 1180 L 1120 760 L 1120 820 L -40 1240 Z" fill="#f2b705" opacity=".35"/>
    <path d="M-40 1250 L 1120 830 L 1120 850 L -40 1270 Z" fill="#0f2a52" opacity=".12"/>
    <circle cx="980" cy="300" r="220" fill="#ffffff" opacity=".5"/><circle cx="80" cy="640" r="160" fill="#ffffff" opacity=".45"/></svg></div>`;
}

const cssHref = "file://" + path.join(__dirname, "..", "assets", "poster.css");
const html = `<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8"><link rel="stylesheet" href="${cssHref}">
<style>:root{--w:${W}px;--h:${H}px}</style></head>
<body><main class="poster theme-${theme} size-${sizeName}">${deco()}${header()}${photos()}${jobcard()}${stats()}${lists()}${contact()}${agency()}${footer()}</main></body></html>`;

// ---------- layout pass run inside the page ----------
function layoutInPage() {
  const poster = document.querySelector(".poster");
  const H = poster.clientHeight;
  const issues = [];

  // 1. single-line elements shrink until they fit their width (down to 55%).
  const fitWidth = () => {
    document.querySelectorAll("[data-fit]").forEach((el) => {
      el.style.fontSize = "";
      let size = parseFloat(getComputedStyle(el).fontSize);
      const min = size * 0.55;
      el.style.whiteSpace = "nowrap";
      while (el.scrollWidth > el.clientWidth + 1 && size > min) { size -= 1; el.style.fontSize = size + "px"; }
      if (el.scrollWidth > el.clientWidth + 1) issues.push(`too wide even at 55%: "${el.textContent.trim().slice(0, 60)}"`);
    });
  };

  // 2. photos: size frames from the space the flex column left them.
  const sizePhotos = () => {
    const box = document.querySelector(".photos");
    if (!box) return;
    const frames = [...box.querySelectorAll(".frame")];
    const n = frames.length;
    const ratio = box.classList.contains("icon-hero") ? 1 : n === 1 ? 1.5 : n === 2 ? 1 : 0.82;
    const availW = box.clientWidth - 80 - 22 * (n - 1);
    const cap = box.classList.contains("icon-hero") ? 340 : ratio < 1 ? 560 : 420;
    const h = Math.min(box.clientHeight, cap, availW / n / ratio);
    frames.forEach((f) => { f.style.height = h + "px"; f.style.width = h * ratio + "px"; f.style.aspectRatio = "auto"; });
    return h;
  };

  const overflow = () => {
    const last = poster.lastElementChild.getBoundingClientRect().bottom;
    const photos = document.querySelector(".photos");
    const floor = photos && photos.classList.contains("icon-hero") ? 150 : 190;
    return last > H - 12 || (photos && photos.getBoundingClientRect().height < floor);
  };

  fitWidth();
  // 3. if the column is too tall, shrink list text step by step (down to ~65%).
  let step = 0;
  const lis = [...document.querySelectorAll(".list li, .list h3")];
  const base = lis.map((el) => parseFloat(getComputedStyle(el).fontSize));
  while (overflow() && step < 6) {
    step++;
    lis.forEach((el, i) => (el.style.fontSize = base[i] * (1 - step * 0.035) + "px"));
  }
  const ph = sizePhotos();
  if (overflow()) issues.push("content is taller than the poster: cut list items, use --size story, or drop photos");
  if (ph !== undefined && ph < 150) issues.push(`photos squeezed to ${Math.round(ph)}px tall`);
  // 4. multi-line list items that wrap off the right edge.
  document.querySelectorAll(".list li").forEach((li) => { if (li.scrollWidth > li.clientWidth + 2) issues.push(`list item overflows: "${li.textContent.trim().slice(0, 50)}"`); });
  return { issues, listScale: +(1 - step * 0.035).toFixed(3) };
}

(async () => {
  let chromium;
  try { ({ chromium } = require("playwright")); } catch {
    try { ({ chromium } = require(require("child_process").execSync("npm root -g").toString().trim() + "/playwright")); } catch {
      console.error("playwright not found: npm i -g playwright && npx playwright install chromium"); process.exit(1);
    }
  }
  const htmlOut = arg("html") ? path.resolve(arg("html")) : path.join(require("os").tmpdir(), `circular-${process.pid}.html`);
  fs.writeFileSync(htmlOut, html);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
  await page.goto("file://" + htmlOut, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const missing = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "error").map((f) => f.family));
  const { issues, listScale } = await page.evaluate(layoutInPage);
  await page.waitForTimeout(150);
  await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: W, height: H } });
  await browser.close();
  if (!arg("html")) fs.unlinkSync(htmlOut);

  console.log(`wrote ${outPath} (${W * scale}x${H * scale}, theme ${theme}, size ${sizeName}${listScale < 1 ? `, list text scaled to ${Math.round(listScale * 100)}%` : ""})`);
  if (missing.length) console.log("font load errors: " + [...new Set(missing)].join(", "));
  if (issues.length) { console.log("FIT PROBLEMS:\n  - " + issues.join("\n  - ")); process.exit(2); }
})();
