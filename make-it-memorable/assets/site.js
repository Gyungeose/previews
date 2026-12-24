/* Make It Memorable v2: shared header/footer, arch, petals, reveal, quote basket */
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
</defs></svg>`);

/* header */
const page = document.body.dataset.page;
const NAV = [["index.html", "Home", "home"], ["events.html", "Events", "events"], ["rentals.html", "Rentals", "rentals"], ["gallery.html", "Our work", "gallery"]];
if ($(".hero")) document.body.classList.add("dark-top");
$("#hdr").outerHTML = `<header class="nav" id="nav"><div class="in">
<a class="mark" href="index.html" aria-label="Make It Memorable, home"><img src="assets/logo-240.jpg" alt="" width="46" height="46"><b>Make It Memorable</b></a>
<nav class="links" id="links" aria-label="Main"><span class="pill" aria-hidden="true"></span>${NAV.map(n => `<a href="${n[0]}"${n[2] === page ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav>
<button class="btn basket" type="button" id="openBasket"><span class="t">My quote</span><span class="n" id="count">0</span></button>
<button class="menu" type="button" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button>
</div></header>`;
const nav = $("#nav"), links = $("#links"), pill = $(".pill", links);
const movePill = a => { if (!a) { pill.style.opacity = 0; return; } pill.style.opacity = 1; pill.style.left = a.offsetLeft + "px"; pill.style.width = a.offsetWidth + "px"; };
const cur = $("[aria-current]", links);
requestAnimationFrame(() => movePill(cur));
$$("a", links).forEach(a => a.addEventListener("pointerenter", () => movePill(a)));
links.addEventListener("pointerleave", () => movePill(cur));
$("#menuBtn").addEventListener("click", () => { const o = links.classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); });
let lastY = 0;
const onScroll = () => { const y = scrollY; nav.classList.toggle("solid", y > 40); nav.classList.toggle("hide", y > 400 && y > lastY && !links.classList.contains("open")); lastY = y; };
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* footer */
$("#ftr").outerHTML = `<footer class="foot"><div class="in">
<p class="big">Have a date in mind?<br><a href="quote.html">Let's make it <em>memorable</em> →</a></p>
<div class="cols">
<div><p style="max-width:36ch">Event styling, décor packages and rentals, designed, delivered and set up across Grenada from Hope, St. Andrew's.</p></div>
<div><h4>Explore</h4><ul>${NAV.map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join("")}<li><a href="quote.html">Get a quote</a></li></ul></div>
<div><h4>Talk to us</h4><ul><li><a href="tel:${C.tel}">${C.phone}</a></li><li><a href="${C.wa}">WhatsApp</a></li><li><a href="mailto:${C.email}" style="overflow-wrap:anywhere">${C.email}</a></li></ul></div>
<div><h4>Follow</h4><ul><li><a href="${C.fb}">Facebook</a></li><li>${C.place}</li></ul></div>
</div>
<div class="base"><span>© ${new Date().getFullYear()} Make It Memorable</span><span>Site by <a href="https://mauricefrancis.com">Maurice Francis</a></span></div>
</div></footer>`;

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
const watch = () => $$("[data-rv]:not(.on)").forEach(el => { el.style.transitionDelay = (el.dataset.d || 0) + "ms"; io.observe(el); });
setTimeout(() => $$("[data-rv]").forEach(el => el.classList.add("on")), 5000);

/* petal burst: a small reward wherever something gets added */
const burst = (x, y, n = 7) => {
  if (reduce) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i"); p.className = "petal";
    const a = Math.random() * 6.28, d = 30 + Math.random() * 50;
    p.style.cssText = `left:${x}px;top:${y}px;background:${FLOWERS[i % 4]};--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d - 30).toFixed(0)}px;--r:${(Math.random() * 360).toFixed(0)}deg`;
    document.body.append(p); setTimeout(() => p.remove(), 1500);
  }
};

/* the arch: logo's double hexagon draws itself, a few blooms settle; click anywhere on it to add your own */
const cluster = (cx, cy, spread, n, delay) => {
  let o = "";
  for (let i = 0; i < n; i++) { const x = cx + (rnd() - .5) * spread * 2, y = cy + (rnd() - .5) * spread * .7, k = .45 + rnd() * .6; o += `<g class="bloom" style="animation-delay:${(delay + i * .08).toFixed(2)}s"><use href="${i % 3 === 2 ? "#sprig" : "#rose"}" style="color:${FLOWERS[i % 4]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)}) rotate(${(rnd() * 360).toFixed(0)})"/></g>`; }
  return o;
};
const arch = (el, o = {}) => {
  setSeed(o.seed || 21);
  const R = o.r || 220;
  el.innerHTML = `<svg viewBox="-300 -300 600 600" aria-hidden="true"><g class="par" data-k="10"><polygon class="draw" pathLength="1" points="${hexPts(R)}" fill="none" stroke="url(#goldg)" stroke-width="5" stroke-linejoin="round"/><polygon class="draw b" pathLength="1" points="${hexPts(R - 18, 9)}" fill="none" stroke="url(#goldg)" stroke-width="2" stroke-linejoin="round"/></g><g class="par" data-k="22" id="${el.id}-fl">${cluster(-70, -R * .82, 48, o.n || 8, 1.6)}${cluster(70, R * .82, 48, o.n || 8, 2)}</g></svg>${o.hint ? `<span class="hint">${o.hint}</span>` : ""}`;
  if (reduce) return;
  const svg = $("svg", el), fl = $(`#${el.id}-fl`); let added = 0;
  el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; $$(".par", el).forEach(g => { const k = +g.dataset.k; g.style.transform = `translate(${(dx * k).toFixed(1)}px,${(dy * k).toFixed(1)}px)`; g.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1)"; }); });
  el.addEventListener("click", e => {
    if (added > 36) fl.firstElementChild?.remove();
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    fl.insertAdjacentHTML("beforeend", `<g class="bloom"><use href="${Math.random() > .8 ? "#sprig" : "#rose"}" style="color:${FLOWERS[added % 4]}" transform="translate(${p.x.toFixed(0)} ${p.y.toFixed(0)}) scale(${(.45 + Math.random() * .5).toFixed(2)}) rotate(${(Math.random() * 360).toFixed(0)})"/></g>`);
    added++; burst(e.clientX, e.clientY, 5);
  });
};

/* a few petals drifting in the dark hero; they lean away from the cursor */
const drift = cv => {
  if (reduce) return;
  const ctx = cv.getContext("2d"), host = cv.parentElement, cols = ["#f7c9cf", "#f2a7b5", "#c9b5e0", "#b9c6e6"];
  let W = 0, H = 0, mx = -999, my = -999, on = true;
  const fit = () => { const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  new ResizeObserver(fit).observe(cv);
  const P = Array.from({ length: 14 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: 4 + Math.random() * 5, v: .2 + Math.random() * .35, a: Math.random() * 6.28, w: .008 + Math.random() * .015, c: cols[i % 4] }));
  host.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(cv);
  const tick = () => {
    if (on && W) {
      ctx.clearRect(0, 0, W, H);
      for (const p of P) {
        p.a += p.w; let x = p.x * W + Math.sin(p.a) * 30, y = p.y * H; const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { p.x += dx / W * .03; p.y += dy / H * .015; }
        p.y += p.v / H * 1.4; if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); }
        ctx.save(); ctx.translate(x, y); ctx.rotate(p.a); ctx.scale(1, .5 + Math.sin(p.a * 2) * .35); ctx.globalAlpha = .55; ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .6, 0, 0, 6.28); ctx.fill(); ctx.restore();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

/* small hexagon for light page headers: draws in, one bloom; hover to shake loose a petal */
const miniHex = el => {
  el.innerHTML = `<svg viewBox="-110 -110 220 220" aria-hidden="true"><polygon class="draw" pathLength="1" points="${hexPts(96)}" fill="none" stroke="url(#goldg)" stroke-width="3"/><polygon class="draw b" pathLength="1" points="${hexPts(86, 9)}" fill="none" stroke="url(#goldg)" stroke-width="1.2"/><g class="bloom" style="animation-delay:1.8s"><use href="#rose" style="color:#f2a7b5" transform="translate(-58 -70) scale(.8)"/></g><g class="bloom" style="animation-delay:2s"><use href="#rose" style="color:#a98bc9" transform="translate(-30 -84) scale(.55)"/></g><g class="bloom" style="animation-delay:2.15s"><use href="#sprig" transform="translate(-92 -52) rotate(-50) scale(.8)"/></g></svg>`;
  let t = 0; el.addEventListener("pointermove", e => { const n = Date.now(); if (n - t > 180) { t = n; burst(e.clientX, e.clientY, 2); } });
};

/* splits a heading into words that rise in */
const rise = h => { if (reduce) return; let i = 0; h.innerHTML = h.innerHTML.split(/(<em[^>]*>.*?<\/em>|\s+)/).filter(Boolean).map(w => /^\s+$/.test(w) ? " " : `<span class="w"><span style="animation-delay:${(.15 + i++ * .07).toFixed(2)}s">${w}</span></span>`).join(""); };

/* floral vignette, lighter than before */
const vignette = (pal, w, h, n, sd, img, alt) => {
  if (img) return `<img class="photo" src="${esc(img)}" alt="${esc(alt || "")}" loading="lazy" decoding="async" width="${w}" height="${h}" style="aspect-ratio:${w}/${h}">`;
  setSeed(sd); let fl = pal.filter(c => !["#ffffff", "#e6cb8f", "#b48a45", "#2a2226", "#fcf2f4", "#f4eef2"].includes(c.toLowerCase())); if (fl.length < 2) fl = fl.concat(["#f2a7b5", "#a98bc9"]);
  let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" style="fill:color-mix(in srgb, ${pal[0]} 14%, #fbf7f6)"/><polygon points="${hexPts(h * .36)}" transform="translate(${w / 2} ${h / 2})" fill="none" stroke="#b08a4a" stroke-width="1.6" opacity=".75"/>`;
  for (let i = 0; i < n; i++) { const top = i % 2 === 0, x = w / 2 + (rnd() - .5) * h * .5, y = h / 2 + (top ? -1 : 1) * h * .34 + (rnd() - .5) * 18, k = .45 + rnd() * .55; s += `<use href="${i % 4 === 3 ? "#sprig" : "#rose"}" style="color:${fl[i % fl.length]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${k.toFixed(2)}) rotate(${(rnd() * 360).toFixed(0)})"/>`; }
  return s + "</svg>";
};

/* quote basket */
const store = { get() { try { const b = JSON.parse(sessionStorage.getItem("mim-basket") || "{}"); return { items: b.items || [], look: b.look || null }; } catch { return { items: [], look: null }; } }, set(v) { try { sessionStorage.setItem("mim-basket", JSON.stringify(v)); } catch {} } };
let basket = store.get(); const listeners = [];
document.body.insertAdjacentHTML("beforeend", `<div class="scrim" id="scrim"></div><aside class="drawer" id="drawer" aria-label="My quote" aria-hidden="true"><header><h3>My quote</h3><button class="x" type="button" id="closeBasket" aria-label="Close">×</button></header><ul id="dlist"></ul><footer><a class="btn solid" href="quote.html">Request a quote <span class="ar">→</span></a><a class="btn" href="rentals.html">Keep browsing</a></footer></aside><div class="toast" id="toast" role="status"></div>`);
const renderDrawer = () => { $("#dlist").innerHTML = (basket.items.length || basket.look) ? basket.items.map(x => `<li><span>${esc(x.title)}</span><button class="x" type="button" data-rm="${esc(x.id)}" aria-label="Remove ${esc(x.title)}">×</button></li>`).join("") + (basket.look ? `<li><span>Table look: ${esc(basket.look.name)}</span><button class="x" type="button" data-rm="look" aria-label="Remove table look">×</button></li>` : "") : `<li style="background:none;border-style:dashed"><span class="note">Nothing yet. Add rentals or a table look as you browse.</span></li>`; };
const changed = () => { store.set(basket); const c = $("#count"); c.textContent = basket.items.length + (basket.look ? 1 : 0); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); renderDrawer(); listeners.forEach(f => f(basket)); };
const openD = o => { $("#drawer").classList.toggle("open", o); $("#scrim").classList.toggle("on", o); $("#drawer").setAttribute("aria-hidden", !o); if (o) $("#closeBasket").focus(); };
$("#openBasket").addEventListener("click", () => openD(true));
$("#closeBasket").addEventListener("click", () => openD(false));
$("#scrim").addEventListener("click", () => openD(false));
addEventListener("keydown", e => { if (e.key === "Escape") openD(false); });
$("#dlist").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (!b) return; if (b.dataset.rm === "look") basket.look = null; else basket.items = basket.items.filter(x => x.id !== b.dataset.rm); changed(); });
let tt; const toast = m => { const t = $("#toast"); t.innerHTML = `<svg viewBox="-22 -22 44 44"><use href="#rose" style="color:#f2a7b5" transform="scale(.9)"/></svg>${esc(m)}`; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); };
let lastPt = null; addEventListener("pointerdown", e => { lastPt = [e.clientX, e.clientY]; }, true);
const reward = () => { if (lastPt) burst(lastPt[0], lastPt[1]); };

window.MIM = {
  $, $$, esc, rnd, setSeed, reduce, hexPts, arch, drift, miniHex, rise, vignette, watch, toast, burst, FLOWERS,
  basket: () => basket, has: id => basket.items.some(x => x.id === id),
  toggle(item) { const i = basket.items.findIndex(x => x.id === item.id); if (i > -1) basket.items.splice(i, 1); else { basket.items.push({ id: item.id, title: item.title }); toast(`${item.title} added`); reward(); } changed(); },
  setLook(look) { basket.look = look; changed(); toast("Table look added to your quote"); reward(); },
  removeLook() { basket.look = null; changed(); }, clear() { basket = { items: [], look: null }; changed(); },
  onChange: f => listeners.push(f)
};
changed(); $("#count").classList.remove("pop");
$$("canvas.drift").forEach(drift); $$(".phead .hx").forEach(miniHex); $$("[data-rise]").forEach(rise);
}
