/* Shared header, footer, ambient background, hero scenes, motion and the quote basket. */
{
document.documentElement.classList.add("js");
const D = window.MIM_DATA, C = D.contact;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const setSeed = n => { seed = n; };
const FLOWERS = ["#f2a7b5", "#f7c9cf", "#a98bc9", "#9fb0d8", "#f4eef2"];

/* shared drawing symbols */
document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="pet" cx="50%" cy="85%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
<g id="rose"><circle r="19" fill="currentColor" opacity=".45"/><g fill="currentColor">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="9.5" ry="16" transform="rotate(${a}) translate(0,-9)"/>`).join("")}</g>${[36, 108, 180, 252, 324].map(a => `<ellipse rx="6" ry="10" fill="url(#pet)" transform="rotate(${a}) translate(0,-7)"/>`).join("")}<circle r="6" fill="#000" opacity=".14"/><circle r="2.6" fill="#e6cb8f"/></g>
<g id="leaf"><path d="M0 0C8-6 22-6 30 0C22 6 8 6 0 0Z" fill="#7f9088"/><path d="M2 0H26" stroke="#5c6c66" stroke-width="1"/></g>
<g id="bud"><circle r="6" fill="currentColor"/><circle r="3" fill="#fff" opacity=".35"/></g>
<g id="sprig"><path d="M0 0Q20-10 46-6" fill="none" stroke="#5c6c66" stroke-width="1.4"/>${[8, 18, 28, 38].map((x, i) => `<use href="#leaf" transform="translate(${x} ${-3 - i}) rotate(${i % 2 ? 35 : -40}) scale(.45)"/>`).join("")}</g>
<linearGradient id="goldg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6326"/><stop offset=".35" stop-color="#f3dc9c"/><stop offset=".6" stop-color="#b8893d"/><stop offset="1" stop-color="#f0d48d"/></linearGradient>
</defs></svg>`);

/* header and footer */
const page = document.body.dataset.page;
const NAV = [["index.html", "Home", "home"], ["events.html", "Event options", "events"], ["rentals.html", "Rentals", "rentals"], ["gallery.html", "Our work", "gallery"], ["quote.html", "Get a quote", "quote"]];
const hdr = $("#hdr");
if (hdr) hdr.outerHTML = `<header class="nav"><div class="in">
  <a class="mark" href="index.html" aria-label="Make It Memorable, home"><img src="assets/logo-240.jpg" alt="Make It Memorable event planning logo" width="60" height="60"></a>
  <nav class="links" id="links" aria-label="Main">${NAV.slice(0, 4).map(n => `<a href="${n[0]}"${n[2] === page ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav>
  <button class="btn basket" type="button" id="openBasket">My quote <span id="count">0</span></button>
  <button class="menu" type="button" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="links">☰</button>
</div></header>`;
const ftr = $("#ftr");
if (ftr) ftr.outerHTML = `<footer class="foot"><div class="in band" style="padding-block:56px 28px">
  <div><img src="assets/logo-240.jpg" alt="" width="120" height="120"><p>Let us design your special event and make it a memorable one.</p></div>
  <div><h3>Visit</h3><ul>${NAV.map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join("")}</ul></div>
  <div><h3>Contact</h3><ul><li>Call <a href="tel:${C.tel}">${C.phone}</a></li><li>WhatsApp <a href="${C.wa}">${C.phone}</a></li><li><a href="mailto:${C.email}">${C.email}</a></li></ul></div>
  <div><h3>Find us</h3><ul><li>${C.place}</li><li><a href="${C.fb}">Facebook</a></li></ul></div>
  <div class="base"><span>© Make It Memorable · Event styling, décor packages, rentals and backdrops</span><span>Site by <a href="https://mauricefrancis.com">Maurice Francis</a></span></div>
</div></footer>`;
const menuBtn = $("#menuBtn");
menuBtn?.addEventListener("click", () => { const o = $("#links").classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });

/* ambient background on light pages */
const amb = document.createElement("div"); amb.className = "ambient"; amb.setAttribute("aria-hidden", "true");
setSeed(99);
let ah = `<div class="wash a"></div><div class="wash b"></div><div class="wash c"></div>`;
for (let i = 0; i < 7; i++) { const s = 60 + rnd() * 140; ah += `<svg class="hx" viewBox="-52 -52 104 104" width="${s.toFixed(0)}" height="${s.toFixed(0)}" style="left:${(rnd() * 96).toFixed(1)}%;top:${(rnd() * 96).toFixed(1)}%;animation-duration:${(22 + rnd() * 20).toFixed(0)}s;animation-delay:-${(rnd() * 20).toFixed(0)}s"><polygon points="50,0 25,43 -25,43 -50,0 -25,-43 25,-43" stroke-width="1"/>${i % 2 ? '<polygon points="46,4 24,40 -22,44 -46,4 -24,-40 22,-44" stroke-width=".6"/>' : ""}</svg>`; }
for (let i = 0; i < 22; i++) ah += `<i class="dust" style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 100).toFixed(1)}%;animation-delay:${(rnd() * 5).toFixed(1)}s;animation-duration:${(3 + rnd() * 4).toFixed(1)}s"></i>`;
amb.innerHTML = ah; document.body.prepend(amb);

/* hero scene: the logo's gold double hexagon, drawn then dressed with blooms */
const hexPts = (r, rot) => Array.from({ length: 6 }, (_, i) => { const t = (i * 60 + rot) * Math.PI / 180; return `${(Math.cos(t) * r).toFixed(1)},${(Math.sin(t) * r * .98).toFixed(1)}`; }).join(" ");
const cluster = (cx, cy, spread, n, up, delay) => {
  let o = "";
  for (let i = 0; i < n * .6; i++) { const a = (up ? 180 : 0) + (rnd() - .5) * 220; o += `<g class="bloom" style="animation-delay:${(delay + rnd() * .5).toFixed(2)}s"><use href="#sprig" transform="translate(${(cx + (rnd() - .5) * spread).toFixed(1)} ${(cy + (rnd() - .5) * spread * .4).toFixed(1)}) rotate(${a.toFixed(0)}) scale(${(1 + rnd() * .8).toFixed(2)})"/></g>`; }
  for (let i = 0; i < n; i++) { const x = cx + (rnd() - .5) * spread * 2.1, y = cy + (rnd() - .5) * spread * .85, k = .5 + rnd() * .75; o += `<g class="bloom" style="animation-delay:${(delay + .3 + i * .06).toFixed(2)}s"><use href="${rnd() > .84 ? "#bud" : "#rose"}" style="color:${FLOWERS[i % 5]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)}) rotate(${(rnd() * 360).toFixed(0)})"/></g>`; }
  return o;
};
const chair = x => `<g transform="translate(${x} 430)"><g class="sway"><path d="M0 0h70v8H0z M6 8l-6 100M64 8l6 100M20 8l-4 100M50 8l4 100" stroke="url(#goldg)" stroke-width="5" fill="none"/><path d="M4 50h62" stroke="url(#goldg)" stroke-width="4"/><path d="M-2 -70q37-26 74 0v70H-2z" fill="none" stroke="url(#goldg)" stroke-width="5"/><path d="M8 -60v58M22 -66v64M36 -68v66M50 -66v64M62 -60v58" stroke="url(#goldg)" stroke-width="2.5"/><rect x="-2" y="-4" width="74" height="10" rx="5" fill="#f6e1e5"/></g></g>`;
const scene = (el, o = {}) => {
  setSeed(o.seed || 21);
  el.innerHTML = `<svg viewBox="0 0 600 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <defs><radialGradient id="glow${o.seed || 0}" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#2e2529"/><stop offset="1" stop-color="#0e0c0d" stop-opacity="0"/></radialGradient><radialGradient id="flr${o.seed || 0}"><stop offset="0" stop-color="#241e21"/><stop offset="1" stop-color="#0e0c0d" stop-opacity="0"/></radialGradient></defs>
  <rect width="600" height="640" fill="url(#glow${o.seed || 0})"/>
  <g class="layer" data-depth="6"><polygon points="${hexPts(272, 30)}" transform="translate(300 290)" fill="none" stroke="#b48a45" stroke-opacity=".18" stroke-width="1"/></g>
  ${o.chairs ? `<ellipse cx="300" cy="560" rx="300" ry="70" fill="url(#flr${o.seed || 0})"/>` : ""}
  <g class="layer" data-depth="14"><g transform="translate(300 290)"><polygon class="hexdraw" pathLength="1" points="${hexPts(226, 0)}" fill="none" stroke="url(#goldg)" stroke-width="7" stroke-linejoin="round"/><polygon class="hexdraw b" pathLength="1" points="${hexPts(208, 9)}" fill="none" stroke="url(#goldg)" stroke-width="3.5" stroke-linejoin="round"/>${o.inner || ""}</g></g>
  ${o.chairs ? chair(150) + chair(380) : ""}
  <g class="layer" data-depth="24">${cluster(300, 82, 62, 16, false, 1.4)}${cluster(300, 498, 62, 16, true, 1.8)}${cluster(118, 290, 16, 3, false, 2.2)}${cluster(482, 290, 16, 3, true, 2.3)}</g>
  </svg>`;
  if (reduce) return;
  const host = el.closest(".hero") || el;
  host.addEventListener("pointermove", e => { const r = host.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; $$(".layer", el).forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate(${(dx * d).toFixed(1)}px,${(dy * d).toFixed(1)}px)`; }); });
};

/* petals and gold dust on dark heroes */
const fx = cv => {
  if (reduce) return;
  const ctx = cv.getContext("2d"), host = cv.parentElement, cols = ["#f7c9cf", "#f2a7b5", "#c9b5e0", "#b9c6e6", "#e6cb8f"];
  let W = 0, H = 0, mx = -999, my = -999, on = true, CR = null;
  const fit = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); const c = $(".copy", host)?.getBoundingClientRect(); CR = c && { l: c.left - r.left, t: c.top - r.top, r: c.right - r.left, b: c.bottom - r.top }; };
  const fitRO = new ResizeObserver(fit); fitRO.observe(cv);
  const P = Array.from({ length: 30 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: 5 + Math.random() * 7, v: .25 + Math.random() * .45, a: Math.random() * 6.28, w: .01 + Math.random() * .02, c: cols[i % 5] }));
  const S = [];
  host.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if (S.length < 80) S.push({ x: mx, y: my, vx: (Math.random() - .5) * .8, vy: -Math.random() * .6, l: 1 }); });
  host.addEventListener("pointerleave", () => { mx = my = -999; });
  const fxIO = new IntersectionObserver(es => { on = es[0].isIntersecting; }); fxIO.observe(cv);
  const tick = () => {
    if (on && W) {
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.a += p.w; const x = p.x * W + Math.sin(p.a) * 24, y = p.y * H, dx = x - mx, dy = y - my;
        if (dx * dx + dy * dy < 9000) { p.x += dx / W * .04; p.y += dy / H * .02; }
        p.y += p.v / H * 1.6; if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); }
        ctx.save(); ctx.translate(x, y); ctx.rotate(p.a); ctx.scale(1, .55 + Math.sin(p.a * 2) * .35);
        ctx.globalAlpha = CR && x > CR.l && x < CR.r && y > CR.t && y < CR.b ? .2 : .85; ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .62, 0, 0, 6.28); ctx.fill(); ctx.restore();
      }
      for (let i = S.length - 1; i >= 0; i--) { const s = S[i]; s.x += s.vx; s.y += s.vy; s.vy += .02; s.l -= .02; if (s.l <= 0) { S.splice(i, 1); continue; } ctx.globalAlpha = s.l; ctx.fillStyle = "#f3dc9c"; ctx.beginPath(); ctx.arc(s.x, s.y, 1.6 * s.l + .4, 0, 6.28); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

/* small floral vignette in a palette, for cards */
const vignette = (pal, w, h, n, sd) => {
  setSeed(sd); let fl = pal.filter(c => !/^#f[0-9a-f]f/i.test(c) && !["#ffffff", "#e6cb8f", "#b48a45", "#2a2226"].includes(c.toLowerCase())); if (fl.length < 2) fl = fl.concat(["#f2a7b5", "#a98bc9"]); let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" style="fill:color-mix(in srgb, ${pal[0]} 16%, #fdf8f9)"/><polygon points="${hexPts(h * .42, 0)}" transform="translate(${w / 2} ${h / 2})" fill="none" stroke="#b48a45" stroke-width="2" opacity=".7"/>`;
  for (let i = 0; i < n; i++) { const x = rnd() * w, y = h * .3 + rnd() * h * .8, k = .6 + rnd() * 1.1; s += `<use href="${i % 4 === 0 ? "#sprig" : "#rose"}" style="color:${i % 5 === 1 ? "#f4eef2" : fl[i % fl.length]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)}) rotate(${(rnd() * 360).toFixed(0)})"/>`; }
  return s + "</svg>";
};

/* reveal on scroll, with a safety net so nothing stays hidden */
const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); revIO.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
const watch = () => $$("[data-rv]:not(.on)").forEach((el, i) => { el.style.transitionDelay = (el.dataset.d || 0) + "ms"; revIO.observe(el); });
setTimeout(() => $$("[data-rv]").forEach(el => el.classList.add("on")), 4000);

/* gentle 3D tilt on cards */
const tilt = () => { if (reduce || matchMedia("(hover: none)").matches) return; $$(".tilt:not([data-t])").forEach(c => { c.dataset.t = 1; c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(800px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg) translateY(-4px)`; }); c.addEventListener("pointerleave", () => { c.style.transform = ""; }); }); };

/* quote basket, kept for this browser session */
const store = { get() { try { const b = JSON.parse(sessionStorage.getItem("mim-basket") || "{}"); return { items: b.items || [], look: b.look || null }; } catch { return { items: [], look: null }; } }, set(v) { try { sessionStorage.setItem("mim-basket", JSON.stringify(v)); } catch {} } };
let basket = store.get();
const listeners = [];
const changed = () => { store.set(basket); const c = $("#count"); if (c) { c.textContent = basket.items.length; c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); } renderDrawer(); listeners.forEach(f => f(basket)); };
document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="My quote" aria-hidden="true"><header><h3>My quote</h3><button class="x" type="button" id="closeBasket" aria-label="Close">×</button></header><ul id="dlist"></ul><footer><a class="btn gold" href="quote.html">Request a quote</a><a class="btn" href="rentals.html">Keep browsing</a></footer></aside><div class="toast" id="toast" role="status"></div>`);
function renderDrawer() {
  const L = $("#dlist"); if (!L) return;
  L.innerHTML = (basket.items.length ? basket.items.map(x => `<li><span>${esc(x.title)}</span><button class="x" type="button" data-rm="${esc(x.id)}" aria-label="Remove ${esc(x.title)}">×</button></li>`).join("") : `<li><span class="note">Nothing added yet. Tap “Add to quote” on any rental.</span></li>`) + (basket.look ? `<li><span>Table look: ${esc(basket.look.name)}</span><button class="x" type="button" data-rm="look" aria-label="Remove table look">×</button></li>` : "");
}
const openD = o => { $("#drawer").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); $("#drawer").setAttribute("aria-hidden", !o); if (o) $("#closeBasket").focus(); };
$("#openBasket")?.addEventListener("click", () => openD(true));
$("#closeBasket").addEventListener("click", () => openD(false));
$("#scrim").addEventListener("click", () => openD(false));
addEventListener("keydown", e => { if (e.key === "Escape") openD(false); });
$("#dlist").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (!b) return; if (b.dataset.rm === "look") basket.look = null; else basket.items = basket.items.filter(x => x.id !== b.dataset.rm); changed(); });
let tt; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };

/* soft page-to-page fade */
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]"); if (!a || reduce || e.metaKey || e.ctrlKey) return;
  const h = a.getAttribute("href"); if (!/^[a-z-]+\.html(#.*)?$/.test(h) || a.target) return;
  e.preventDefault(); document.body.classList.add("leaving"); setTimeout(() => { location.href = h; }, 170);
});
addEventListener("pageshow", () => document.body.classList.remove("leaving"));

window.MIM = {
  $, $$, esc, rnd, setSeed, reduce, scene, fx, vignette, watch, tilt, toast, hexPts, FLOWERS,
  basket: () => basket,
  has: id => basket.items.some(x => x.id === id),
  toggle(item) { const i = basket.items.findIndex(x => x.id === item.id); if (i > -1) basket.items.splice(i, 1); else { basket.items.push({ id: item.id, title: item.title }); toast(`${item.title} added to your quote`); } changed(); },
  setLook(look) { basket.look = look; changed(); toast("Table look added to your quote"); },
  removeLook() { basket.look = null; changed(); },
  clear() { basket = { items: [], look: null }; changed(); },
  onChange: f => listeners.push(f)
};
changed(); $("#count")?.classList.remove("pop");
$$("canvas.fx").forEach(fx);
}
