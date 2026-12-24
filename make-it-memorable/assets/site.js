/* Make It Memorable: shared header, reply card, pressed botanicals, quote list */
{
document.documentElement.classList.add("js");
const D = window.MIM_DATA, C = D.contact;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; const setSeed = n => { seed = n; };
const FLOWERS = ["#f2a7b5", "#f7c9cf", "#a98bc9", "#9fb0d8", "#f4eef2"];
const hexPts = (r, rot = 0) => Array.from({ length: 6 }, (_, i) => { const t = (i * 60 + rot) * Math.PI / 180; return `${(Math.cos(t) * r).toFixed(1)},${(Math.sin(t) * r).toFixed(1)}`; }).join(" ");

document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="pet" cx="50%" cy="85%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
<g id="rose"><circle r="19" fill="currentColor" opacity=".4"/><g fill="currentColor">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="9.5" ry="16" transform="rotate(${a}) translate(0,-9)"/>`).join("")}</g>${[36, 108, 180, 252, 324].map(a => `<ellipse rx="6" ry="10" fill="url(#pet)" transform="rotate(${a}) translate(0,-7)"/>`).join("")}<circle r="6" fill="#000" opacity=".12"/><circle r="2.6" fill="#e2c88e"/></g>
<g id="leaf"><path d="M0 0C8-6 22-6 30 0C22 6 8 6 0 0Z" fill="#7f9088"/></g>
<g id="sprig"><path d="M0 0Q20-10 46-6" fill="none" stroke="#5c6c66" stroke-width="1.4"/>${[8, 18, 28, 38].map((x, i) => `<use href="#leaf" transform="translate(${x} ${-3 - i}) rotate(${i % 2 ? 35 : -40}) scale(.45)"/>`).join("")}</g>
<linearGradient id="goldg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6326"/><stop offset=".35" stop-color="#f3dc9c"/><stop offset=".6" stop-color="#b8893d"/><stop offset="1" stop-color="#f0d48d"/></linearGradient>
<filter id="wash" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
</defs></svg>`);

/* pressed botanicals, drawn as single gold lines */
const P = s => s.map(d => `<path pathLength="1" d="${d}"/>`).join("");
const BOT = {
  sprig: P(["M50 96C48 72 53 44 50 8", "M50 78c-14-2-23-10-25-21 12 0 22 8 25 21z", "M50 64c14-2 23-10 25-21-12 0-22 8-25 21z", "M50 48c-12-2-19-9-21-18 10 0 19 7 21 18z", "M50 34c12-2 19-9 21-18-10 0-19 7-21 18z"]) + `<circle pathLength="1" cx="50" cy="7" r="3.5"/>`,
  bloom: [0, 72, 144, 216, 288].map(a => `<path pathLength="1" transform="rotate(${a} 50 40)" d="M50 40C41 30 43 16 50 12 57 16 59 30 50 40Z"/>`).join("") + `<circle pathLength="1" cx="50" cy="40" r="4"/>` + P(["M50 46C52 64 47 80 50 97", "M50 74c10-1 17-7 19-15-9 0-17 6-19 15z"]),
  berry: P(["M30 96C40 70 52 44 74 14", "M44 66C34 60 28 52 26 42", "M56 46C66 42 72 34 74 26", "M38 80c-9-3-14-9-15-16 8 1 14 7 15 16z"]) + [[26, 38], [22, 46], [31, 45], [76, 22], [70, 18], [79, 30], [74, 12]].map(p => `<circle pathLength="1" cx="${p[0]}" cy="${p[1]}" r="3"/>`).join(""),
  fern: P(["M50 98C50 70 46 40 36 6"]) + Array.from({ length: 8 }, (_, i) => { const y = 88 - i * 10, x = 50 - i * 1.6, l = 18 - i * 1.6; return `<path pathLength="1" d="M${x} ${y}q${-l * .6} ${-3} ${-l} ${-9}"/><path pathLength="1" d="M${x} ${y}q${l * .6} ${-3} ${l} ${-9}"/>`; }).join("")
};
const KINDS = Object.keys(BOT);
const bot = (k, cls = "") => `<svg class="bot ${cls}" viewBox="0 0 100 100" aria-hidden="true">${BOT[k] || BOT.sprig}</svg>`;

/* header */
const page = document.body.dataset.page;
const NAV = [["events.html", "Events", "events"], ["rentals.html", "Rentals", "rentals"], ["gallery.html", "Our work", "gallery"], ["quote.html", "Reply", "quote"]];
const env = `<svg viewBox="0 0 24 17" fill="none" stroke="currentColor" stroke-width="1.3"><rect x=".7" y=".7" width="22.6" height="15.6"/><path d="M.7 .7l11.3 9 11.3-9"/></svg>`;
$("#hdr").outerHTML = `<header class="top" id="top"><div class="in">
<a class="mark" href="index.html" aria-label="Make It Memorable, home"><span class="seal" aria-hidden="true"></span><b>Make it Memorable</b></a>
<nav class="links" id="links" aria-label="Main">${NAV.map(n => `<a href="${n[0]}"${n[2] === page ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav>
<button class="list-btn" type="button" id="openList" aria-label="Your list">${env}<span class="t">Your list</span><span class="n" id="count">0</span></button>
<button class="menu" type="button" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 8h18M3 16h18"/></svg></button>
</div></header>`;
const top = $("#top"), links = $("#links");
$("#menuBtn").addEventListener("click", () => { const o = links.classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; });
let lastY = 0;
const onScroll = () => { const y = scrollY; top.classList.toggle("solid", y > 30); top.classList.toggle("hide", y > 500 && y > lastY && !links.classList.contains("open")); lastY = y; };
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* footer: the reply card */
const orn = `<svg class="orn" viewBox="0 0 180 14" fill="none" stroke="#c9a45c" aria-hidden="true"><path d="M0 7h70M110 7h70"/><path d="M90 1l6 6-6 6-6-6z" fill="#c9a45c"/><circle cx="76" cy="7" r="2"/><circle cx="104" cy="7" r="2"/></svg>`;
$("#ftr").outerHTML = `<footer class="foot"><div class="in">
${page === "quote" ? "" : `<div class="paper ruled reply" data-rv><span class="k">Have a date in mind?</span><h2>Kindly reply</h2>${orn}<p>Tell us the day, the guest count and the feeling you're after. We'll reply with what's free and a tailored quote.</p>
<div class="ways"><a href="quote.html">Send a request</a><a href="${C.wa}">WhatsApp</a><a href="tel:${C.tel}">${C.phone}</a><a href="mailto:${C.email}" style="overflow-wrap:anywhere">Email</a><a href="${C.fb}">Facebook</a></div></div>`}
<div class="fine"><span>© ${new Date().getFullYear()} Make It Memorable</span><span>${C.place}</span><span>Site by <a href="https://mauricefrancis.com">Maurice Francis</a></span></div>
</div></footer>`;

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
const watch = () => $$("[data-rv]:not(.on)").forEach(el => { el.style.transitionDelay = (el.dataset.d || 0) + "ms"; io.observe(el); });
setTimeout(() => $$("[data-rv]").forEach(el => el.classList.add("on")), 4500);

/* tap the bare linen and a flower is pressed into it */
let pressN = 0;
const press = (x, y, k) => {
  if (reduce) return;
  const el = document.createElement("div"); el.className = "press";
  el.style.cssText = `left:${x}px;top:${y}px;transform:rotate(${(Math.random() * 70 - 35).toFixed(0)}deg) scale(${(.7 + Math.random() * .5).toFixed(2)})`;
  el.innerHTML = bot(k || KINDS[pressN % KINDS.length], pressN % 3 === 1 ? "rose" : ""); pressN++;
  document.body.append(el);
  setTimeout(() => el.classList.add("gone"), 5200); setTimeout(() => el.remove(), 6600);
};
addEventListener("click", e => {
  if (e.target.closest("a,button,input,label,select,textarea,summary,dialog,.paper,.print,.drawer,.top,[data-nopress]")) return;
  press(e.pageX, e.pageY);
});

/* photo placeholder: a soft wash of the event's colours and one pressed sprig, until her photo goes in */
const vignette = (pal, w, h, n, sd, img, alt) => {
  if (img) return `<img class="photo" src="${esc(img)}" alt="${esc(alt || "")}" loading="lazy" decoding="async" width="${w}" height="${h}" style="aspect-ratio:${w}/${h};object-fit:cover">`;
  setSeed(sd); const lum = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; }; const cols = pal.filter(c => !["#ffffff", "#fcf2f4", "#f4eef2"].includes(c.toLowerCase())).map(c => lum(c) < .35 ? "#d9b979" : c);
  let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="aspect-ratio:${w}/${h}"><rect width="${w}" height="${h}" fill="#fbf3ee"/><g filter="url(#wash)" opacity=".55">`;
  for (let i = 0; i < 5; i++) s += `<circle cx="${(w * (.15 + rnd() * .7)).toFixed(0)}" cy="${(h * (.15 + rnd() * .7)).toFixed(0)}" r="${(Math.min(w, h) * (.18 + rnd() * .16)).toFixed(0)}" fill="${cols[i % cols.length] || "#f2a7b5"}"/>`;
  const k = KINDS[sd % KINDS.length], sz = Math.min(w, h) * .62;
  return s + `</g><g transform="translate(${((w - sz) / 2).toFixed(0)} ${((h - sz) / 2).toFixed(0)}) scale(${(sz / 100).toFixed(3)})" fill="none" stroke="#a0763a" stroke-width="${(100 / sz * 1.4).toFixed(2)}" stroke-linecap="round" opacity=".7">${BOT[k]}</g></svg>`;
};

/* the list (quote basket) */
const store = { get() { try { const b = JSON.parse(sessionStorage.getItem("mim-basket") || "{}"); return { items: b.items || [], look: b.look || null }; } catch { return { items: [], look: null }; } }, set(v) { try { sessionStorage.setItem("mim-basket", JSON.stringify(v)); } catch {} } };
let basket = store.get(); const listeners = [];
document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="Your list" aria-hidden="true"><header><h3>Your list</h3><button class="x" type="button" id="closeList" aria-label="Close">×</button></header><ul id="dlist"></ul><footer><a class="b s" href="quote.html" style="justify-content:center">Request a quote</a><a class="b" href="rentals.html" style="justify-content:center">Keep browsing</a></footer></aside><div class="toast" id="toast" role="status"></div>`);
const renderDrawer = () => { $("#dlist").innerHTML = (basket.items.length || basket.look) ? basket.items.map(x => `<li><span>${esc(x.title)}</span><button class="x" type="button" data-rm="${esc(x.id)}" aria-label="Remove ${esc(x.title)}">×</button></li>`).join("") + (basket.look ? `<li><span>Table: ${esc(basket.look.name)}</span><button class="x" type="button" data-rm="look" aria-label="Remove table look">×</button></li>` : "") : `<li style="border:0"><span class="note">Nothing yet. Add rentals or a table look as you browse.</span></li>`; };
const changed = () => { store.set(basket); const c = $("#count"); c.textContent = basket.items.length + (basket.look ? 1 : 0); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); renderDrawer(); listeners.forEach(f => f(basket)); };
const openD = o => { $("#drawer").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); $("#drawer").setAttribute("aria-hidden", !o); if (o) $("#closeList").focus(); };
$("#openList").addEventListener("click", () => openD(true));
$("#closeList").addEventListener("click", () => openD(false));
$("#scrim").addEventListener("click", () => openD(false));
addEventListener("keydown", e => { if (e.key === "Escape") { openD(false); if (links.classList.contains("open")) $("#menuBtn").click(); } });
$("#dlist").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (!b) return; if (b.dataset.rm === "look") basket.look = null; else basket.items = basket.items.filter(x => x.id !== b.dataset.rm); changed(); });
let tt; const toast = m => { const t = $("#toast"); t.innerHTML = `<i></i>${esc(m)}`; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };
let lastPt = null; addEventListener("pointerdown", e => { lastPt = [e.pageX, e.pageY]; }, true);
const reward = () => { if (lastPt) press(lastPt[0], lastPt[1] - 40, "bloom"); };

window.MIM = {
  $, $$, esc, rnd, setSeed, reduce, hexPts, vignette, watch, toast, press, bot, BOT, orn, FLOWERS,
  basket: () => basket, has: id => basket.items.some(x => x.id === id),
  toggle(item) { const i = basket.items.findIndex(x => x.id === item.id); if (i > -1) basket.items.splice(i, 1); else { basket.items.push({ id: item.id, title: item.title }); toast(`${item.title} added to your list`); reward(); } changed(); },
  setLook(look) { basket.look = look; changed(); toast("Table look added to your list"); reward(); },
  removeLook() { basket.look = null; changed(); }, clear() { basket = { items: [], look: null }; changed(); },
  onChange: f => listeners.push(f)
};
changed(); $("#count").classList.remove("pop");
$$("[data-orn]").forEach(el => { el.outerHTML = orn; });
}
