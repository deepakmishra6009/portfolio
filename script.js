// Work archive data: [file, category, brand, title, long]
const W = "assets/work/";
const items = [
  ["gif-pop.gif", "motion", "Spring Hill", "Flowering trees, animated email inset"],
  ["mail-lily.jpg", "email", "Breck's", "Lily trees: year 1, 2, 3 growth story", true],
  ["gif-vipbox.gif", "motion", "Bits & Pieces", "Holiday VIP list gift-box animation"],
  ["mail-sunshade.jpg", "email", "Breck's", "Sun & Shade Spectacular sale", true],
  ["gif-amaryllis.gif", "motion", "Breck's Gifts", "Amaryllis Lovers homepage animation"],
  ["mail-roses.jpg", "email", "Breck's", "Roses promotional email", true],
  ["gif-cyber.gif", "motion", "Breck's Gifts", "Cyber Monday extended, animated"],
  ["mail-cats.jpg", "email", "Breck's Gifts", "Limited-edition fall gifts", true],
  ["soc-brecktober.jpg", "social", "Breck's", "Brecktoberfest campaign key art"],
  ["hero-02.jpg", "email", "Breck's", "Begonia bargains hero"],
  ["web-bc.jpg", "web", "Breck's Canada", "Fall-planted bulbs homepage"],
  ["gif-loading.gif", "motion", "Gurney's", "Sprouting-seed loading animation"],
  ["soc-cyber.jpg", "social", "Breck's Canada", "Cyber Monday Facebook creative"],
  ["mail-signup.jpg", "email", "Breck's", "Welcome series, email 1", true],
  ["hero-09.jpg", "email", "Breck's", "Exclusives hero"],
  ["gif-advent.gif", "motion", "Michigan Bulb", "12 Days of Christmas advent email"],
  ["web-gu.jpg", "web", "Gurney's", "Fall garlic homepage"],
  ["soc-waxed.jpg", "social", "Breck's Gifts", "Waxed Amaryllis story post"],
  ["hero-03.jpg", "email", "Breck's Canada", "Pollinator sale hero"],
  ["mail-mothers.jpg", "email", "Breck's Gifts", "Mother's Day amaryllis sale", true],
  ["gif-bf.gif", "motion", "Breck's Gifts", "Black Friday extended, animated"],
  ["hp-asparagus.jpg", "web", "Gurney's", "AsparaBest mobile hero"],
  ["hero-07.jpg", "email", "Breck's", "End-of-season dahlia sale hero"],
  ["soc-gifts40.jpg", "social", "Breck's Gifts", "Gifts under $40 story post"],
  ["mail-ace.jpg", "email", "Breck's", "Abandoned-cart email", true],
  ["gif-spruce.gif", "motion", "Breck's Gifts", "Choose Your Spruce social animation"],
  ["web-sh.jpg", "web", "Spring Hill", "New fall plants homepage"],
  ["hero-13.jpg", "email", "Breck's Canada", "Fall bulbs ship-free hero"],
  ["soc-medley.jpg", "social", "K. van Bourgondien", "End-of-season sale post"],
  ["mail-hosta.jpg", "email", "Breck's", "Sun-tolerant hosta collection", true],
  ["gif-wishlist.gif", "motion", "Breck's", "Wishlist feature walkthrough"],
  ["hero-04.jpg", "email", "K. van Bourgondien", "Sun vs. shade perennials hero"],
  ["web-kvb.jpg", "web", "K. van Bourgondien", "Wholesale bulbs homepage"],
  ["soc-picotee.jpg", "social", "Breck's Gifts", "Amaryllis now shipping, Instagram"],
  ["hero-15.jpg", "email", "Breck's Canada", "Boxing Day special hero"],
  ["mail-catalog.jpg", "email", "Breck's Canada", "Catalogue request thank-you", true],
  ["gif-countdown.gif", "motion", "Breck's Gifts", "Holiday countdown banner"],
  ["hp-xmas.jpg", "web", "Gurney's", "Christmas delivery mobile hero"],
  ["hero-08.jpg", "email", "Breck's", "Happy 250th, America hero"],
  ["soc-bf.jpg", "social", "Breck's Canada", "Black Friday week creative"],
  ["mail-kvb.jpg", "email", "K. van Bourgondien", "Fall and spring sale", true],
  ["gif-july.gif", "motion", "Spring Hill", "4th of July sale, animated"],
  ["web-dg.jpg", "web", "Dutch Gardens", "Free gifts homepage"],
  ["hero-16.jpg", "email", "K. van Bourgondien", "Perfect time to plant hero"],
  ["cat-cut.jpg", "web", "Spring Hill", "Cut flower garden category tile"],
  ["mail-apology.jpg", "email", "Gurney's", "Service-recovery apology email", true],
  ["gif-climbing.gif", "motion", "Breck's Gifts", "Climbing character stakes animation"],
  ["hero-11.jpg", "email", "Breck's", "Fall BOGO hero"],
  ["soc-composite.jpg", "social", "Breck's", "Houseplant composite, Instagram"],
  ["web-bg.jpg", "web", "Breck's Gifts", "Holiday amaryllis homepage"],
  ["hero-10.jpg", "email", "Breck's Canada", "Fall planting for spring blooms"],
  ["mail-tropics.jpg", "email", "Breck's", "Bring the Tropics Home: hibiscus", true],
  ["mail-hellebore.jpg", "email", "Breck's", "Hellebore collection launch", true],
  ["gif-arbor.gif", "motion", "Spring Hill", "Privacy-screen trees, animated inset"],
  ["mail-thanks.jpg", "email", "Breck's", "Customer appreciation event", true],
  ["gif-sms.gif", "motion", "Breck's", "SMS add-to-cart animation"],
  ["gif-rejoice.gif", "motion", "Breck's Canada", "Holiday Rejoice email, animated"],
  ["hero-12.jpg", "email", "Breck's", "Labor Day sale hero"],
  ["web-br-m.jpg", "web", "Breck's", "Holiday mobile homepage"],
  ["hero-14.jpg", "email", "Breck's Canada", "Surplus sale hero"],
  ["gif-tulips.gif", "motion", "Breck's", "It's not too late, animated hero"],
  ["mail-catalog26.jpg", "email", "Breck's", "New fall catalog announcement", true],
  ["ico-1.jpg", "icons", "Breck's", "Zone finder icon"],
  ["ico-2.jpg", "icons", "Breck's", "Bloom icon"],
  ["ico-3.jpg", "icons", "Breck's", "Plant height icon"],
  ["ico-4.jpg", "icons", "Breck's", "Planting icon"],
  ["ico-5.jpg", "icons", "Breck's", "Fragrance icon"],
  ["ico-6.jpg", "icons", "Breck's", "Bulb icon"],
  ["ico-7.jpg", "icons", "Breck's", "Foliage icon"],
  ["ico-8.jpg", "icons", "Breck's", "Pollinator icon"],
];

const grid = document.getElementById("grid");
let current = [];

function render(filter) {
  grid.innerHTML = "";
  current = items.filter(i => filter === "all" ? i[1] !== "icons" : i[1] === filter);
  if (filter === "all") current = current.concat(items.filter(i => i[1] === "icons").slice(0, 4));
  current.forEach(([file, cat, brand, title, long], idx) => {
    const f = document.createElement("figure");
    f.className = "tile" + (long ? " is-long" : "") + (cat === "icons" ? " icon-tile" : "");
    f.tabIndex = 0;
    f.innerHTML =
      (file.endsWith(".gif") ? '<span class="badge">ANIMATED</span>' : "") +
      `<img loading="lazy" src="${W + file}" alt="${title}, ${brand}">` +
      `<figcaption><b>${brand}</b><span>${title}</span></figcaption>`;
    f.addEventListener("click", () => openLB(idx, current.map(c => ({ src: W + c[0], cap: `${c[2]} · ${c[3]}`, long: c[4] }))));
    f.addEventListener("keydown", e => { if (e.key === "Enter") f.click(); });
    grid.appendChild(f);
  });
}

document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(x => x.classList.toggle("is-active", x === c));
  render(c.dataset.filter);
}));
render("all");

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector(".lb-cap");
let set = [], pos = 0, lastFocus;

function show() {
  const s = set[pos];
  lbImg.src = s.src; lbImg.alt = s.cap; lbCap.textContent = s.cap;
  lbImg.classList.toggle("fit", !s.long);
  lb.scrollTop = 0;
  lb.querySelectorAll(".lb-nav").forEach(b => b.hidden = set.length < 2);
}
function openLB(i, list) {
  set = list; pos = i; lastFocus = document.activeElement;
  lb.hidden = false; document.body.style.overflow = "hidden"; show();
  lb.querySelector(".lb-close").focus();
}
function closeLB() { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
lb.querySelector(".lb-close").onclick = closeLB;
lb.querySelector(".lb-prev").onclick = () => { pos = (pos - 1 + set.length) % set.length; show(); };
lb.querySelector(".lb-next").onclick = () => { pos = (pos + 1) % set.length; show(); };
lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLB(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowRight") lb.querySelector(".lb-next").click();
  if (e.key === "ArrowLeft") lb.querySelector(".lb-prev").click();
});

// Case study and ad-board images open in the lightbox too
document.querySelectorAll(".case-media, .ad-board, .voice-grid").forEach(group => {
  const imgs = [...group.querySelectorAll("img")];
  imgs.forEach((img, i) => img.addEventListener("click", () =>
    openLB(i, imgs.map(m => ({ src: m.src, cap: m.alt, long: m.naturalHeight > m.naturalWidth * 1.8 })))));
});

// Reveal on scroll
const revealTargets = document.querySelectorAll(".section-head, .case, .bf, .brand-list, .ad-board, .steps li, .timeline > li, .toolkit, .contact h2");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  revealTargets.forEach(el => { el.classList.add("reveal"); io.observe(el); });
}

// Nav border on scroll
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
