/* Value Health Clinic: header, live status, heartbeat line, footer, shared store helpers */
{
document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const C = { phone: "+1 (473) 456-4886", tel: "+14734564886", email: "drfrancis18@gmail.com", addr: "Eastern Main Road, Petite Esperance, St. David", plus: "28XJ+HRX",
  map: "https://www.google.com/maps/search/?api=1&query=28XJ%2BHRX%20Petite%20Esperance%2C%20Grenada" };
const page = document.body.dataset.page;

/* hours, in Grenada time (UTC-4 all year) */
const H = { doctor: { 1: [13, 18], 2: [13, 18], 3: [13, 18], 4: [13, 18], 5: [13, 18], 6: [9, 13] }, store: { 1: [9, 17], 2: [9, 17], 3: [9, 17], 4: [9, 17], 5: [9, 17], 6: [9, 13] } };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const fmtH = h => { const ap = h >= 12 ? "PM" : "AM", x = h % 12 || 12; return `${x} ${ap}`; };
const gdNow = () => { const d = new Date(Date.now() - 4 * 3600e3); return { day: d.getUTCDay(), h: d.getUTCHours() + d.getUTCMinutes() / 60 }; };
const nextOpen = (which, now) => { for (let i = 0; i < 8; i++) { const day = (now.day + i) % 7, s = H[which][day]; if (!s) continue; if (i === 0 && now.h >= s[0]) continue; return { day, at: s[0], i }; } };
const status = () => {
  const n = gdNow(), d = H.doctor[n.day], s = H.store[n.day];
  const docIn = d && n.h >= d[0] && n.h < d[1], storeOpen = s && n.h >= s[0] && n.h < s[1];
  const when = o => o.i === 0 ? `today ${fmtH(o.at)}` : o.i === 1 ? `tomorrow ${fmtH(o.at)}` : `${DAYS[o.day]} ${fmtH(o.at)}`;
  let text;
  if (docIn) text = `Doctor in now · walk in until ${fmtH(d[1])}`;
  else if (storeOpen) text = `Store open · Doctor in ${when(nextOpen("doctor", n))}`;
  else text = `Closed now · Doctor back ${when(nextOpen("doctor", n))}`;
  return { docIn, storeOpen, open: docIn || storeOpen, text, now: n };
};

/* icons */
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  walk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="M10 22l2-6 3 3v3M8 12l3-4 4 3 3 1M11 8l-1 6"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 12v5M9.5 14.5h5"/></svg>'
};
const SHI = {
  braces: '<path d="M8 3c0 4 1 6 1 9s-1 5-1 9M16 3c0 4-1 6-1 9s1 5 1 9"/><path d="M8.5 8h7M8.5 12h7M8.5 16h7"/>',
  mobility: '<circle cx="12" cy="4" r="2"/><path d="M12 7v7l-3 7M12 14l3 7M7 10h10"/>',
  monitors: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M6 11h3l2-3 2 6 2-3h3M9 21h6"/>',
  breathing: '<path d="M12 3v8M12 11c-3 0-6 2-6 6v3c2 0 4-1 5-3M12 11c3 0 6 2 6 6v3c-2 0-4-1-5-3"/>',
  bedside: '<path d="M3 18V7M3 13h18v5M21 13v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10.5" r="1.8"/>',
  firstaid: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M9 6V4h6v2M12 10v6M9 13h6"/>',
  mother: '<circle cx="12" cy="7" r="3"/><path d="M6 21c0-4 2.5-7 6-7s6 3 6 7"/><circle cx="15.5" cy="15.5" r="2"/>',
  nurses: '<path d="M6 3v5a6 6 0 0 0 12 0V3"/><path d="M12 14v2a4 4 0 0 0 8 0v-2"/><circle cx="20" cy="12" r="2"/>',
  wellness: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>'
};
const shIcon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SHI[k] || SHI.wellness}</svg>`;

/* utility bar + header */
const NAV = [["services.html", "Services & prices", "services"], ["store.html", "Medical store", "store"], ["doctor.html", "Our doctor", "doctor"], ["visit.html", "Visit us", "visit"]];
const P = (() => { let d = "M0 14"; for (let x = 0; x < 2000; x += 200) d += ` H${x + 120} l6 -3 5 3 h6 l4 9 5 -21 5 16 4 -4 h8 l7 -4 6 4 H${x + 200}`; return d; })();
$("#hdr").outerHTML = `<a class="skip" href="#main">Skip to content</a>
<div class="util"><div class="in"><span class="status" id="status"><span class="dot" id="sdot"></span><span id="stext">Checking hours…</span></span><span class="sp"><a class="hide-s" href="visit.html">Hours &amp; directions</a><a href="tel:${C.tel}">${C.phone}</a></span></div></div>
<header class="top" id="top"><div class="in">
<a class="brand" href="index.html" aria-label="Value Health Clinic, home"><img src="assets/logo-green.png" alt="" width="50" height="50"><span><b>Value Health Clinic</b><small>Medical clinic &amp; store</small></span></a>
<nav class="nav" id="nav" aria-label="Main">${NAV.map(n => `<a href="${n[0]}"${n[2] === page ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("")}</nav>
<a class="btn" href="tel:${C.tel}">${I.phone}<span class="t">Call the clinic</span></a>
<button class="menu" id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div><div class="ecg" id="ecg" aria-hidden="true"><svg viewBox="0 0 2000 24" preserveAspectRatio="none"><path d="${P}" opacity=".18"/><path class="trace" d="${P}"/></svg></div></header>`;
$("#menuBtn").addEventListener("click", () => { const o = $("#nav").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); });
const paint = () => { const s = status(); $("#stext").textContent = s.text; $("#sdot").classList.toggle("open", s.open); $("#ecg").classList.toggle("live", s.docIn); document.dispatchEvent(new CustomEvent("vhc:status", { detail: s })); };
paint(); setInterval(paint, 60000);

/* footer */
const hrs = w => [1, 6].map(d => H[w][d]).map((x, i) => `${i ? "Sat" : "Mon–Fri"} ${fmtH(x[0])}–${fmtH(x[1])}`).join(" · ");
$("#ftr").outerHTML = `<footer class="foot"><div class="in"><div class="fgrid">
<div><a class="brand" href="index.html"><img src="assets/logo-white.png" alt="" width="50" height="50"><span><b>Value Health Clinic</b><small>Medical clinic &amp; store</small></span></a><p style="max-width:34ch">Walk-in family care in St. David since 2018, with fair prices you'll know before we begin.</p><p class="em"><b style="color:#fff">In an emergency</b>, call 911 or go to the nearest hospital emergency department.</p></div>
<div><h4>Visit</h4><ul><li>${C.addr}</li><li><a href="${C.map}" target="_blank" rel="noopener">Open in Google Maps</a></li></ul></div>
<div><h4>Hours</h4><ul><li><b style="color:#fff">Doctor</b><br>${hrs("doctor")}</li><li><b style="color:#fff">Medical store</b><br>${hrs("store")}</li><li>Closed Sundays</li></ul></div>
<div><h4>Contact</h4><ul><li><a href="tel:${C.tel}">${C.phone}</a></li><li><a href="mailto:${C.email}" style="overflow-wrap:anywhere">${C.email}</a></li>${NAV.map(n => `<li><a href="${n[0]}">${n[1]}</a></li>`).join("")}</ul></div>
</div><div class="fine"><span>© ${new Date().getFullYear()} Value Health Clinic</span><span>Website by <a href="https://mauricefrancis.com">Maurice Francis</a></span></div></div></footer>`;

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
const watch = () => $$("[data-rv]:not(.on)").forEach(el => { el.style.transitionDelay = (el.dataset.d || 0) + "ms"; io.observe(el); });
setTimeout(() => $$("[data-rv]").forEach(el => el.classList.add("on")), 3500);

/* store helpers */
const PR = window.VHC_PRODUCTS || [], SH = window.VHC_SHELVES || [];
const shelfName = k => (SH.find(s => s.k === k) || {}).t || "";
const money = n => "EC$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const priceOf = p => p.p == null ? "Ask for price" : p.p2 ? `${money(p.p)} – ${money(p.p2)}` : money(p.p);
const tile = (p, tag = "button") => `<${tag} class="pt" ${tag === "a" ? `href="store.html?p=${esc(p.id)}"` : `type="button" data-pid="${esc(p.id)}"`}><div class="im${p.f ? "" : " none"}">${p.f ? `<img src="${esc(p.f)}" alt="" loading="lazy" decoding="async" width="300" height="300">` : `${shIcon(p.s)}<span>Photo coming soon</span>`}</div><div class="bd"><span class="sh">${esc(shelfName(p.s))}${p.v ? ` · <span class="vb">▶ Video</span>` : ""}</span><h3>${esc(p.n)}</h3><span class="price">${priceOf(p)}</span></div></${tag}>`;

window.VHC = { $, $$, esc, C, H, DAYS, fmtH, status, I, shIcon, PR, SH, shelfName, money, priceOf, tile, watch };
}
