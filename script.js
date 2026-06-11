/* ════════════════════════════════════════════════════════
   DANIEL A JEWELLERY — SKOOL COMMUNITY LANDING PAGE
   GSAP + ScrollTrigger animation engine
   ════════════════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

const PALETTE = {
  gold:  "#F6B73C",
  sky:   "#4FB3F0",
  mint:  "#3FBF8E",
  coral: "#FF7E67",
  lilac: "#B79CF0"
};
const ACCENTS = Object.values(PALETTE);

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer  = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ══════════════════════════════════════
   3. MODULE GRID — flip cards (always built, even without animation)
   ══════════════════════════════════════ */
const MODULES = [
  { icon: "🏗️", title: "Jewellery Business Foundations", desc: "How a real jewellery business actually makes money — and how to build yours on solid ground." },
  { icon: "🧠", title: "Sales & Client Psychology", desc: "Why people buy jewellery, how trust is built, and how to guide clients without pressure." },
  { icon: "📦", title: "Inventory Control", desc: "Track, tag and turn over stock so cash stops hiding in your showcase." },
  { icon: "💸", title: "Pricing Repairs Correctly", desc: "Stop undercharging. Price every job with confidence using real shop formulas." },
  { icon: "🔥", title: "Torch Soldering", desc: "Flame control, solder flow, flux and clean joints — the foundation of all bench work." },
  { icon: "⚡", title: "Laser Welding", desc: "Settings, techniques and jobs where the laser saves the day (and the stone)." },
  { icon: "⛓️", title: "Chain Repair", desc: "From simple link fixes to the chains everyone else refuses to touch." },
  { icon: "💍", title: "Ring Sizing", desc: "Up, down, half sizes, odd alloys — clean sizing without surprises." },
  { icon: "💠", title: "Stone Setting Basics", desc: "Prongs, bezels and beads — set stones securely and beautifully." },
  { icon: "🔍", title: "Appraisals & Gemology", desc: "Identify, grade and value pieces so you can speak with authority." },
  { icon: "🫙", title: "Casting", desc: "From wax to metal: investing, burnout, casting and clean-up that works." },
  { icon: "🖨️", title: "3D Printing", desc: "Resin printing for jewellery — models, supports and prints that cast clean." },
  { icon: "🖥️", title: "CAD Workflow", desc: "A practical design-to-production pipeline that saves hours on every custom job." },
  { icon: "✨", title: "Custom Jewellery Process", desc: "Sketch → quote → CAD → cast → set → deliver. The full custom playbook." },
  { icon: "🧩", title: "Difficult Repair Breakdowns", desc: "Real tricky jobs dissected step by step — what worked, what almost didn't." },
  { icon: "🤝", title: "How to Handle Customer Problems", desc: "Damaged pieces, delays and disputes — scripts to turn problems into loyalty." },
  { icon: "🏆", title: "How to Build Trust & Repeat Clients", desc: "The follow-up systems that turn one repair into a client for life." }
];

const moduleGrid = document.getElementById("moduleGrid");
MODULES.forEach((m, i) => {
  const accent = ACCENTS[i % ACCENTS.length];
  const card = document.createElement("div");
  card.className = "module";
  card.style.setProperty("--accent", accent);
  card.innerHTML = `
    <div class="module__inner">
      <div class="module__face module__front">
        <span class="module__num">${String(i + 1).padStart(2, "0")}</span>
        <span class="module__icon">${m.icon}</span>
        <h3>${m.title}</h3>
      </div>
      <div class="module__face module__back">
        <span class="module__peek">Inside this module</span>
        <p>${m.desc}</p>
      </div>
    </div>`;
  // tap-to-flip for touch devices, Enter/Space for keyboard
  card.tabIndex = 0;
  card.addEventListener("click", () => card.classList.toggle("is-flipped"));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.classList.toggle("is-flipped");
    }
  });
  moduleGrid.appendChild(card);
});

/* ══════════════════════════════════════
   6. SKILL PATH — game-map nodes (always built)
   ══════════════════════════════════════ */
const LEVELS = [
  { n: 1,  icon: "💍", title: "Jewellery Basics",        sub: "Metals, stones & trade language", x: 16, y: 3 },
  { n: 2,  icon: "🛠️", title: "Tools & Bench Setup",     sub: "Build a bench that works",        x: 72, y: 12.5 },
  { n: 3,  icon: "🔧", title: "Repairs",                 sub: "Sizing, soldering & chains",      x: 25, y: 22 },
  { n: 4,  icon: "💰", title: "Sales & Pricing",         sub: "Charge right, sell with trust",   x: 75, y: 31.5 },
  { n: 5,  icon: "✨", title: "Custom Jewellery",        sub: "From sketch to finished piece",   x: 22, y: 41 },
  { n: 6,  icon: "⚡", title: "Laser Welding",           sub: "Precision next-level repairs",    x: 74, y: 50.5 },
  { n: 7,  icon: "🧊", title: "Casting & 3D Printing",   sub: "Modern production workflow",      x: 24, y: 60 },
  { n: 8,  icon: "📊", title: "Business Systems",        sub: "Inventory, workflow & growth",    x: 74, y: 69.5 },
  { n: 9,  icon: "🦾", title: "Advanced Repairs",        sub: "The jobs others turn away",       x: 28, y: 79 },
  { n: 10, icon: "👑", title: "Master Jeweller Mindset", sub: "Think, price & lead like a pro",  x: 50, y: 91, boss: true }
];

const pathMap = document.getElementById("pathMap");
LEVELS.forEach((lv, i) => {
  const node = document.createElement("div");
  node.className = "level" + (lv.boss ? " level--boss" : "");
  node.style.setProperty("--x", lv.x + "%");
  node.style.setProperty("--y", lv.y + "%");
  node.style.setProperty("--lvl", ACCENTS[i % ACCENTS.length]);
  const stars = lv.boss ? "★★★★★" : "★".repeat(Math.min(3, Math.ceil(lv.n / 3))) + "☆".repeat(3 - Math.min(3, Math.ceil(lv.n / 3)));
  node.innerHTML = `
    <span class="level__badge">${lv.icon}<span class="level__num">${lv.n}</span></span>
    <div class="level__meta">
      <span class="level__stars">${stars}</span>
      <h3>Level ${lv.n}: ${lv.title}</h3>
      <p>${lv.sub}</p>
    </div>`;
  pathMap.appendChild(node);
});

// build the winding SVG track through every node (viewBox coords: 1000 × 1500)
const pathSvg = document.getElementById("pathSvg");
pathSvg.setAttribute("viewBox", "0 0 1000 1500");
const pts = LEVELS.map(lv => ({ x: lv.x * 10, y: lv.y * 15 }));
let d = `M ${pts[0].x} ${pts[0].y}`;
for (let i = 1; i < pts.length; i++) {
  const p0 = pts[i - 1], p1 = pts[i];
  const midY = (p0.y + p1.y) / 2;
  d += ` C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`;
}
document.getElementById("pathTrack").setAttribute("d", d);
const pathDraw = document.getElementById("pathDraw");
pathDraw.setAttribute("d", d);

/* ══════════════════════════════════════
   ALWAYS-ON BEHAVIOUR (works with and without animation)
   ══════════════════════════════════════ */

/* hero title: split words so the gradient shine shows for everyone */
const heroTitle = document.getElementById("heroTitle");
const SHINE_WORDS = ["bench", "business."];
heroTitle.innerHTML = heroTitle.textContent.trim().split(/\s+/).map(w => {
  const shine = SHINE_WORDS.includes(w.toLowerCase()) ? " word--shine" : "";
  return `<span class="word${shine}">${w}</span>`;
}).join(" ");

/* mobile menu */
const navBurger = document.getElementById("navBurger");
const mobileMenu = document.getElementById("mobileMenu");
if (navBurger && mobileMenu) {
  const setMenu = open => {
    mobileMenu.hidden = !open;
    navBurger.classList.toggle("is-open", open);
    navBurger.setAttribute("aria-expanded", String(open));
    navBurger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  navBurger.addEventListener("click", () => setMenu(mobileMenu.hidden));
  mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
}

/* anchor links: block the "#" placeholder, smooth-scroll when motion is allowed */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id === "#") { e.preventDefault(); return; } // placeholder link — swap for the real Skool URL
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  });
});

/* reduced motion: show final counter values instead of animating from 0 */
if (prefersReduced) {
  document.querySelectorAll(".counter").forEach(el => {
    el.textContent = (+el.dataset.target).toLocaleString("en-US");
  });
}

/* ══════════════════════════════════════
   ANIMATIONS — skipped entirely for reduced-motion users
   ══════════════════════════════════════ */
if (!prefersReduced) {

  /* ─── Hero entrance ─── */
  const intro = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });
  intro
    .from(".nav", { y: -70, opacity: 0, duration: .7, ease: "power3.out" })
    .from(".hero__title .word", {
      y: 60, opacity: 0, scale: .7, rotation: () => gsap.utils.random(-8, 8),
      duration: .8, stagger: .07
    }, "-=.25")
    .from(".pop-item", { y: 36, opacity: 0, duration: .7, stagger: .12 }, "-=.45")
    .from(".floater", {
      scale: 0, opacity: 0, rotation: () => gsap.utils.random(-40, 40),
      duration: .9, stagger: .08, ease: "back.out(2.2)"
    }, "-=.8");

  /* ─── Floating jewellery objects (endless drift) ─── */
  document.querySelectorAll(".floater").forEach(f => {
    gsap.to(f.querySelector("svg"), {
      y: () => gsap.utils.random(-26, 26),
      x: () => gsap.utils.random(-16, 16),
      rotation: () => gsap.utils.random(-10, 10),
      duration: () => gsap.utils.random(2.8, 4.6),
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: () => gsap.utils.random(0, 1.5)
    });
  });

  /* ─── Hero mouse parallax (desktop only) ─── */
  if (isFinePointer) {
    const hero = document.getElementById("hero");
    const movers = [...document.querySelectorAll(".floater")].map(f => ({
      depth: parseFloat(f.dataset.depth || 1),
      xTo: gsap.quickTo(f, "x", { duration: .9, ease: "power3.out" }),
      yTo: gsap.quickTo(f, "y", { duration: .9, ease: "power3.out" })
    }));
    hero.addEventListener("mousemove", e => {
      const nx = (e.clientX / window.innerWidth - .5);
      const ny = (e.clientY / window.innerHeight - .5);
      movers.forEach(m => { m.xTo(nx * 28 * m.depth); m.yTo(ny * 22 * m.depth); });
    });
  }

  /* ─── Drifting sparkles ─── */
  const sparkleLayer = document.getElementById("heroSparkles");
  const SPARKLE_COLORS = ["#F6B73C", "#FFD98A", "#4FB3F0", "#FF7E67", "#FFFFFF"];
  function spawnSparkle() {
    if (document.hidden) return;
    const s = document.createElement("span");
    s.className = "sparkle";
    const size = gsap.utils.random(7, 17);
    s.style.cssText = `left:${gsap.utils.random(2, 98)}%; top:${gsap.utils.random(35, 100)}%;
      width:${size}px; height:${size}px; color:${gsap.utils.random(SPARKLE_COLORS)};`;
    sparkleLayer.appendChild(s);
    gsap.fromTo(s,
      { scale: 0, opacity: 0, rotation: 0 },
      {
        scale: 1, opacity: .9, rotation: 180,
        y: -gsap.utils.random(70, 150),
        duration: gsap.utils.random(1.6, 2.6),
        ease: "sine.out",
        onComplete: () => { gsap.to(s, { opacity: 0, scale: 0, duration: .4, onComplete: () => s.remove() }); }
      });
  }
  setInterval(spawnSparkle, 650);

  /* ─── Magnetic buttons (desktop only) ─── */
  if (isFinePointer) {
    document.querySelectorAll(".magnetic").forEach(btn => {
      const xTo = gsap.quickTo(btn, "x", { duration: .4, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: .4, ease: "power3.out" });
      btn.addEventListener("mousemove", e => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * .35);
        yTo((e.clientY - r.top - r.height / 2) * .45);
      });
      btn.addEventListener("mouseleave", () => { xTo(0); yTo(0); });
    });
  }

  /* ─── Scroll-triggered card reveals ─── */
  gsap.utils.toArray(".section__head").forEach(head => {
    gsap.from(head.children, {
      y: 44, opacity: 0, duration: .8, stagger: .12, ease: "back.out(1.6)",
      scrollTrigger: { trigger: head, start: "top 82%" }
    });
  });

  ScrollTrigger.batch(".reveal-card", {
    start: "top 86%",
    once: true,
    onEnter: batch => gsap.from(batch, {
      y: 60, opacity: 0, scale: .92,
      rotation: () => gsap.utils.random(-3, 3),
      duration: .8, stagger: .1, ease: "back.out(1.7)"
    })
  });

  ScrollTrigger.batch(".reveal-item", {
    start: "top 90%",
    once: true,
    onEnter: batch => gsap.from(batch, {
      x: -34, opacity: 0, duration: .6, stagger: .08, ease: "power3.out"
    })
  });

  /* ─── Module grid stagger ─── */
  gsap.from(".module", {
    y: 50, opacity: 0, scale: .85,
    duration: .65,
    ease: "back.out(1.8)",
    stagger: { each: .05, grid: "auto", from: "start" },
    scrollTrigger: { trigger: "#moduleGrid", start: "top 84%" }
  });

  /* ─── Number counters ─── */
  document.querySelectorAll(".counter").forEach(el => {
    const target = +el.dataset.target;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: "power2.out",
      snap: { val: 1 },
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString("en-US"); }
    });
  });

  /* ─── Skool dashboard: leaderboard bars ─── */
  gsap.from(".skool .bar i", {
    scaleX: 0,
    duration: 1.1,
    ease: "power3.out",
    stagger: .12,
    scrollTrigger: { trigger: ".skool__rank", start: "top 85%", once: true }
  });

  /* ─── Game-map learning path ─── */
  const desktopPath = window.matchMedia("(min-width: 769px)");
  if (desktopPath.matches) {
    const len = pathDraw.getTotalLength();
    gsap.set(pathDraw, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(pathDraw, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: "#pathMap", start: "top 65%", end: "bottom 80%", scrub: .6 }
    });
  }
  gsap.utils.toArray(".level").forEach((node, i) => {
    gsap.from(node, {
      scale: 0, opacity: 0,
      duration: .7,
      ease: "back.out(2.4)",
      scrollTrigger: { trigger: node, start: "top 88%", once: true }
    });
    gsap.from(node.querySelector(".level__stars"), {
      opacity: 0, y: 10, duration: .5, delay: .3,
      scrollTrigger: { trigger: node, start: "top 88%", once: true }
    });
  });

  /* ─── Before / After transformation reveal ─── */
  gsap.from(".t-item--before", {
    x: -60, opacity: 0, duration: .55, stagger: .09, ease: "power3.out",
    scrollTrigger: { trigger: ".transform__wrap", start: "top 78%", once: true }
  });
  gsap.from(".t-item--after", {
    x: 60, opacity: 0, duration: .55, stagger: .09, ease: "back.out(1.7)",
    scrollTrigger: { trigger: ".transform__wrap", start: "top 78%", once: true }
  });
  gsap.from(".transform__vs", {
    scale: 0, rotation: 360, duration: .9, ease: "back.out(1.8)",
    scrollTrigger: { trigger: ".transform__wrap", start: "top 78%", once: true }
  });

  /* ─── Final CTA: floating minis + confetti ─── */
  document.querySelectorAll(".join__mini").forEach(m => {
    gsap.to(m, {
      y: () => gsap.utils.random(-22, 22),
      rotation: () => gsap.utils.random(-18, 18),
      duration: () => gsap.utils.random(2.4, 4),
      ease: "sine.inOut", yoyo: true, repeat: -1,
      delay: () => gsap.utils.random(0, 1.2)
    });
  });

  const confettiLayer = document.getElementById("confettiLayer");
  const joinPanel = document.getElementById("joinPanel");

  function confettiBurst(x, y, count = 26) {
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("span");
      const shape = Math.random() > .5 ? "confetti-bit--diamond" : "confetti-bit--circle";
      bit.className = `confetti-bit ${shape}`;
      const size = gsap.utils.random(6, 13);
      bit.style.cssText = `left:${x}px; top:${y}px; width:${size}px; height:${size}px;
        background:${gsap.utils.random(ACCENTS)};`;
      confettiLayer.appendChild(bit);
      const dx = gsap.utils.random(-160, 160);
      gsap.timeline({ onComplete: () => bit.remove() })
        .to(bit, {
          x: dx * .7, y: -gsap.utils.random(60, 190),
          rotation: gsap.utils.random(-220, 220),
          duration: .5, ease: "power2.out"
        })
        .to(bit, {
          x: dx, y: gsap.utils.random(120, 260),
          rotation: "+=180", opacity: 0,
          duration: .9, ease: "power1.in"
        });
    }
  }

  // celebratory burst when the launch screen scrolls into view
  ScrollTrigger.create({
    trigger: joinPanel,
    start: "top 65%",
    once: true,
    onEnter: () => {
      const r = joinPanel.getBoundingClientRect();
      confettiBurst(r.width * .3, r.height * .35, 30);
      confettiBurst(r.width * .7, r.height * .35, 30);
    }
  });

  // burst on CTA hover (throttled) and on click
  let lastBurst = 0;
  document.querySelectorAll(".confetti-btn").forEach(btn => {
    const fire = () => {
      const now = Date.now();
      if (now - lastBurst < 700) return;
      lastBurst = now;
      const pr = joinPanel.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      confettiBurst(br.left - pr.left + br.width / 2, br.top - pr.top + br.height / 2, 22);
    };
    btn.addEventListener("mouseenter", fire);
    btn.addEventListener("click", fire);
  });

  /* ─── Nav: lift shadow once scrolled ─── */
  ScrollTrigger.create({
    start: 80,
    onUpdate: self => {
      gsap.to("#nav", {
        boxShadow: self.scroll() > 80 ? "0 8px 30px -12px rgba(120,84,20,.25)" : "0 0 0 rgba(0,0,0,0)",
        duration: .3, overwrite: "auto"
      });
    }
  });

} /* end !prefersReduced */

/* ══════════════════════════════════════
   1.5 INTRO VIDEO — lazy-load the standalone player on click
   (intro-video.html is also recordable on its own, fullscreen)
   ══════════════════════════════════════ */
const introFrame = document.getElementById("introFrame");
const introPoster = document.getElementById("introPoster");
if (introFrame && introPoster) {
  introPoster.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = "intro-video.html?autoplay=1";
    iframe.title = "Daniel A Jewellery Skool community intro video";
    iframe.allow = "autoplay; fullscreen";
    introFrame.appendChild(iframe);
    gsap.to(introPoster, {
      autoAlpha: 0, scale: 1.04, duration: .5, ease: "power2.in",
      onComplete: () => introPoster.remove()
    });
  });
}
