"use strict";
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const two = ([zh, en]) => `<i class="zh">${zh}</i><i class="en">${en}</i>`;
const ext = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const xyzUrl = (id) => "https://www.xiaoyuzhoufm.com/episode/" + id;
const ytUrl = (id) => "https://www.youtube.com/watch?v=" + id;
const links = (e) =>
  (e.xyz ? ext(xyzUrl(e.xyz), two(["小宇宙", "Xiaoyuzhou"])) : "") + (e.yt ? ext(ytUrl(e.yt), "YouTube") : "");
const numbered = (e) => /^\d+$/.test(e.ep);

/* ── 内容 ── */
const LISTEN = [
  ["https://www.xiaoyuzhoufm.com/podcast/681b47122ad01a51a21cd515", two(["小宇宙", "Xiaoyuzhou"])],
  ["https://podcasts.apple.com/gb/podcast/%E6%94%AF%E6%97%A0%E4%B8%8D%E8%A8%80/id1819524421", "Apple Podcasts"],
  ["https://open.spotify.com/show/4wwIzznkDVFCPPhhiczcEV", "Spotify"],
  ["https://www.youtube.com/@PodOur2Cents", "YouTube"],
  ["https://x.com/PodOur2Cents", "X"],
];
document.querySelectorAll("[data-listen]").forEach((el) => (el.innerHTML = LISTEN.map(([u, t]) => ext(u, t)).join("")));

const last = EPISODES[0];
$("#latest").innerHTML = `<canvas id="num" role="img" aria-label="EP${last.ep}"></canvas><div>
  <p class="tag">${two(["最新一期", "Latest episode"])} · ${last.date} · ${two([last.min + " 分钟", last.min + " min"])}</p>
  <h2>${two(last.title)}</h2><p>${two(last.guest)}</p><div class="btns">${links(last)}</div></div>`;

let topic = "all", open = false;
const FIRST = 8;
function drawRows() {
  const hit = EPISODES.filter((e) => topic === "all" || e.topic === topic);
  const show = open ? hit : hit.slice(0, FIRST);
  $("#rows").innerHTML = show.map((e) => `<li id="ep-${e.ep}">
    <span class="no${numbered(e) ? "" : " w"}">${e.epEn ? two([e.ep, e.epEn]) : e.ep}</span>
    <div><h3 class="t">${two(e.title)}</h3><p class="m">${two(e.guest)} · ${e.date} · ${two([e.min + " 分钟", e.min + " min"])}</p></div>
    <div class="go">${links(e)}</div></li>`).join("");
  $("#more").hidden = show.length === hit.length;
  $("#more").innerHTML = two([`展开全部 ${hit.length} 期`, `Show all ${hit.length} episodes`]);
}
function drawChips() {
  $("#chips").innerHTML = Object.entries(TOPICS).map(([k, t]) => `<button type="button" id="t-${k}" data-t="${k}" aria-pressed="${k === topic}">${two(t)}</button>`).join("");
}
drawChips();
drawRows();
$("#chips").addEventListener("click", (ev) => {
  const b = ev.target.closest("button");
  if (!b) return;
  topic = b.dataset.t;
  open = false;
  drawChips();
  drawRows();
  $("#t-" + topic).focus();
});
$("#more").addEventListener("click", () => { open = true; drawRows(); });

$("#wall").innerHTML = GUESTS.map((g) => {
  const e = EPISODES.find((x) => x.ep === g.ep);
  return `<li><a href="${e.xyz ? xyzUrl(e.xyz) : ytUrl(e.yt)}" target="_blank" rel="noopener"><img src="/img/guest-${g.img}.webp" alt="" width="440" height="440" loading="lazy">
    <div><b>${g.nameEn ? two([g.name, g.nameEn]) : g.name}</b><strong>${g.org}</strong><span>${two(g.role)}</span><span>EP${g.ep}</span></div></a></li>`;
}).join("");
$("#ev").innerHTML = EVENTS.map((e) => `<li><a href="${e.url}" target="_blank" rel="noopener"><span>${two(e.date)}</span><b>${e.name}</b><span>${two(e.place)} · ${two(e.as)}</span></a></li>`).join("");
$("#pt").innerHTML = PARTNERS.map(([n, u]) => `<li>${ext(u, n)}</li>`).join("");
$("#yr").textContent = new Date().getFullYear();

/* ── 语言：默认中文，?lang=en 可直接分享英文版 ── */
function setLang(l) {
  root.dataset.lang = l;
  root.lang = l === "zh" ? "zh-CN" : "en";
  $("#lang").textContent = l === "zh" ? "EN" : "中文";
  $("#lang").setAttribute("aria-label", l === "zh" ? "Switch to English" : "切换到中文");
  try { localStorage.setItem("lang", l); } catch {}
}
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
const asked = new URLSearchParams(location.search).get("lang");
setLang((asked || saved) === "en" ? "en" : "zh");
$("#lang").addEventListener("click", () => setLang(root.dataset.lang === "zh" ? "en" : "zh"));

/* ── 像素画布 ── */
function fit(c) {
  const r = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
  c.width = w * r; c.height = h * r;
  const g = c.getContext("2d");
  g.scale(r, r);
  g.fillStyle = getComputedStyle(c).color;
  return { g, w, h };
}

// 首屏的声波：站在点阵上的像素，鼠标靠近时会更大声
{
  const c = $("#voice"), hero = $(".hero"), S = 20;
  let v = fit(c), mx = -999, seen = true, t = 40;
  const base = () => (($(".hero h1").offsetTop + $(".hero h1").offsetHeight + $(".foot").offsetTop) / 2);
  const draw = () => {
    const { g, w, h } = v, y0 = Math.round(base() / S), room = Math.max(1, Math.floor(($(".foot").offsetTop - $(".hero h1").offsetTop - $(".hero h1").offsetHeight) / S / 2 - 1.5));
    g.clearRect(0, 0, w, h);
    for (let x = 0; x * S < w; x++) {
      const speech = 0.35 + 0.65 * Math.abs(Math.sin(x * 0.085 - t * 0.05) * Math.sin(x * 0.031 + t * 0.023));
      const jitter = 0.5 + 0.5 * Math.sin(x * 1.9 + t * 0.55) * Math.cos(x * 0.7 - t * 0.31);
      const near = Math.exp(-(((x * S - mx) / 130) ** 2));
      const a = Math.min(room, Math.round(room * (speech * jitter * 0.95 + near * 0.7)));
      for (let k = -a; k <= a; k++) {
        const s = a === 0 ? 6 : 15 - 8 * (Math.abs(k) / (a + 1));
        g.fillRect(x * S + S / 2 - s / 2, (y0 + k) * S + S / 2 - s / 2, s, s);
      }
    }
  };
  const ro = new ResizeObserver(() => { v = fit(c); draw(); });
  ro.observe(hero);
  hero.addEventListener("pointermove", (e) => (mx = e.clientX));
  hero.addEventListener("pointerleave", () => (mx = -999));
  const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
  io.observe(hero);
  if (!still) setInterval(() => { if (seen && !document.hidden) { t++; draw(); } }, 80);
}

// 最新一期的期号，用像素点画出来；换一期自动换数字
{
  const c = $("#num");
  const paint = () => {
    const { g, w, h } = fit(c), N = 34, S = w / N, M = Math.floor(h / S);
    const o = document.createElement("canvas"), q = 8;
    o.width = N * q; o.height = M * q;
    const k = o.getContext("2d", { willReadFrequently: true });
    k.textAlign = "center"; k.textBaseline = "alphabetic";
    let size = M * q * 1.25;
    k.font = `${size}px Smiley, sans-serif`;
    let m = k.measureText(last.ep);
    size *= Math.min((N * q * 0.94) / m.width, (M * q * 0.94) / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
    k.font = `${size}px Smiley, sans-serif`;
    m = k.measureText(last.ep);
    k.fillText(last.ep, (N * q) / 2, (M * q + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    const px = k.getImageData(0, 0, o.width, o.height).data;
    for (let y = 0; y < M; y++) for (let x = 0; x < N; x++) {
      let sum = 0;
      for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) sum += px[((y * q + j) * o.width + x * q + i) * 4 + 3];
      const f = sum / (255 * q * q), s = f > 0.08 ? S * (0.3 + 0.55 * f) : S * 0.12;
      g.globalAlpha = f > 0.08 ? 1 : 0.35;
      g.fillRect((x + 0.5) * S - s / 2, (y + 0.5) * S - s / 2, s, s);
    }
  };
  const ro = new ResizeObserver(paint);
  ro.observe(c);
  document.fonts.load("40px Smiley", last.ep).then(paint);
}
