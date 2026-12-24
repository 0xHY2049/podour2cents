"use strict";
const $ = (s) => document.querySelector(s);
const root = document.documentElement;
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
$("#latest").innerHTML = `<p>${two(["最新一期", "Latest episode"])} · EP${last.ep}</p><h2>${two(last.title)}</h2>
  <p>${two(last.guest)} · ${two([last.min + " 分钟", last.min + " min"])}</p><div class="btns">${links(last)}</div>`;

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

const guestUrl = (g) => {
  const e = EPISODES.find((x) => x.ep === g.ep);
  return e.xyz ? xyzUrl(e.xyz) : ytUrl(e.yt);
};
const guestName = (g) => (g.nameEn ? two([g.name, g.nameEn]) : g.name);
$("#faces").innerHTML = GUESTS.slice(0, 6).map((g) => `<li><a href="${guestUrl(g)}" target="_blank" rel="noopener"><img src="/img/guest-${g.img}.webp" alt="" width="440" height="440"><span><b>${guestName(g)}</b> ${g.org}</span></a></li>`).join("");
$("#wall").innerHTML = GUESTS.map((g) => {
  return `<li><a href="${guestUrl(g)}" target="_blank" rel="noopener"><img src="/img/guest-${g.img}.webp" alt="" width="440" height="440" loading="lazy">
    <div><b>${guestName(g)}</b><strong>${g.org}</strong><span>${two(g.role)}</span><span>EP${g.ep}</span></div></a></li>`;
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
