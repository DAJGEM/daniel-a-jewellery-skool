/* ════════════════════════════════════════════════════════
   DANIEL A JEWELLERY — SKOOL INTRO VIDEO ENGINE
   One master GSAP timeline (introVideoTimeline) · ~30s
   Standalone page: open intro-video.html, press Play,
   screen-record fullscreen → upload as your Skool intro.

   ────────────────────────────────────────────────────────
   VOICEOVER SCRIPT (record separately, lay over the video):

   "Welcome to the Daniel A Jewellery Skool Community —
    where jewellery meets real business, real repairs, and
    real shop experience. Learn how to price work, repair
    with confidence, sell properly, handle customers, build
    custom pieces, understand diamonds, use laser welding,
    and grow like a professional jeweller. This is not
    theory. This is the full jewellery game — from the
    bench to the business."

   Rough sync guide:
   0–3s   "Welcome to the Daniel A Jewellery Skool Community —"
   3–7s   "where jewellery meets real business, real repairs, and real shop experience."
   7–12s  "Learn how to price work, repair with confidence, sell properly, handle customers,"
   12–17s "build custom pieces, understand diamonds, use laser welding, and grow like a professional jeweller."
   17–23s "This is not theory."
   23–30s "This is the full jewellery game — from the bench to the business."
   ──────────────────────────────────────────────────────── */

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
   BUILD: scene 2 gold chain links
   ══════════════════════════════════════ */
const chainGroup = document.getElementById("chainLinks");
const LINKS = 21;
for (let i = 0; i < LINKS; i++) {
  const link = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  const flat = i % 2 === 0;
  link.setAttribute("class", "s2-link");
  link.setAttribute("cx", 40 + i * ((1200 - 80) / (LINKS - 1)));
  link.setAttribute("cy", 60);
  link.setAttribute("rx", flat ? 32 : 19);
  link.setAttribute("ry", flat ? 19 : 32);
  chainGroup.appendChild(link);
}

/* ══════════════════════════════════════
   BUILD: scene 4 game-style level nodes
   ══════════════════════════════════════ */
const S4_LEVELS = [
  { n: 1, icon: "💍", title: "Jewellery Basics", x: 16, y: 88 },
  { n: 2, icon: "🔧", title: "Repairs",          x: 46, y: 74 },
  { n: 3, icon: "💰", title: "Sales",            x: 22, y: 54 },
  { n: 4, icon: "✨", title: "Custom Work",      x: 56, y: 40 },
  { n: 5, icon: "⚡", title: "Laser Welding",    x: 28, y: 22 },
  { n: 6, icon: "📊", title: "Business Systems", x: 64, y: 9, boss: true }
];

const s4Map = document.getElementById("s4Map");
S4_LEVELS.forEach((lv, i) => {
  const node = document.createElement("div");
  node.className = "s4-level" + (lv.boss ? " s4-level--boss" : "");
  node.style.setProperty("--x", lv.x + "%");
  node.style.setProperty("--y", lv.y + "%");
  node.style.setProperty("--lvl", ACCENTS[i % ACCENTS.length]);
  node.innerHTML = `
    <span class="s4-level__badge">${lv.icon}</span>
    <span class="s4-level__meta"><small>Level ${lv.n}</small><strong>${lv.title}</strong></span>`;
  s4Map.appendChild(node);
});

// winding dotted track through the level nodes (viewBox 1000 × 600)
const s4Svg = document.getElementById("s4TrackSvg");
s4Svg.setAttribute("viewBox", "0 0 1000 600");
const s4Pts = S4_LEVELS.map(lv => ({ x: lv.x * 10, y: lv.y * 6 }));
let s4D = `M ${s4Pts[0].x} ${s4Pts[0].y}`;
for (let i = 1; i < s4Pts.length; i++) {
  const p0 = s4Pts[i - 1], p1 = s4Pts[i];
  const midX = (p0.x + p1.x) / 2;
  s4D += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
}
document.getElementById("s4Track").setAttribute("d", s4D);
const s4Draw = document.getElementById("s4Draw");
s4Draw.setAttribute("d", s4D);

/* ══════════════════════════════════════
   BUILD: split headline text into words
   ══════════════════════════════════════ */
function splitWords(el, shineWords = []) {
  el.innerHTML = el.textContent.trim().split(/\s+/).map(w => {
    const shine = shineWords.includes(w.toLowerCase().replace(/[^a-z]/g, "")) ? " word--shine" : "";
    return `<span class="word${shine}">${w}</span>`;
  }).join(" ");
  return el.querySelectorAll(".word");
}
const s1Words = splitWords(document.getElementById("s1Title"), ["jewellery", "business"]);
const s6Words = splitWords(document.getElementById("s6Title"));

/* ══════════════════════════════════════
   FX: gold sparks (scene 3 laser repair)
   ══════════════════════════════════════ */
const sparkLayer = document.getElementById("s3Sparks");
function spawnSpark() {
  const s = document.createElement("span");
  s.className = "s3-spark";
  // weld point ≈ (424, 172) inside the 900×480 bench viewBox
  s.style.left = "47%";
  s.style.top = "36%";
  if (Math.random() > .55) s.style.background = "#FFE9B8";
  sparkLayer.appendChild(s);
  gsap.fromTo(s,
    { scale: gsap.utils.random(.5, 1.3), opacity: 1 },
    {
      x: gsap.utils.random(-120, 120),
      y: gsap.utils.random(-40, 130),
      scale: 0,
      opacity: 0,
      duration: gsap.utils.random(.45, .9),
      ease: "power2.out",
      onComplete: () => s.remove()
    });
}

/* ══════════════════════════════════════
   FX: confetti (scene 6 finale)
   ══════════════════════════════════════ */
const confettiLayer = document.getElementById("s6Confetti");
function confettiBurst(count = 36) {
  const w = confettiLayer.clientWidth || window.innerWidth;
  const h = confettiLayer.clientHeight || window.innerHeight;
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    bit.className = `s6-bit ${Math.random() > .5 ? "s6-bit--diamond" : "s6-bit--circle"}`;
    const size = gsap.utils.random(7, 14);
    bit.style.cssText = `left:${w / 2}px; top:${h * .58}px; width:${size}px; height:${size}px;
      background:${gsap.utils.random(ACCENTS)};`;
    confettiLayer.appendChild(bit);
    const dx = gsap.utils.random(-w * .42, w * .42);
    gsap.timeline({ onComplete: () => bit.remove() })
      .to(bit, {
        x: dx * .7, y: -gsap.utils.random(h * .2, h * .5),
        rotation: gsap.utils.random(-240, 240),
        duration: .55, ease: "power2.out"
      })
      .to(bit, {
        x: dx, y: h * .55,
        rotation: "+=200", opacity: 0,
        duration: 1.1, ease: "power1.in"
      });
  }
}

/* ══════════════════════════════════════
   FX: ambient floating sparkle particles
   ══════════════════════════════════════ */
const particleLayer = document.getElementById("particles");
const SPARKLE_COLORS = ["#F6B73C", "#FFD98A", "#4FB3F0", "#FF7E67", "#FFFFFF"];
let particlesOn = false;
function spawnParticle() {
  if (!particlesOn || document.hidden) return;
  const p = document.createElement("span");
  p.className = "particle";
  const size = gsap.utils.random(6, 15);
  p.style.cssText = `left:${gsap.utils.random(2, 98)}%; top:${gsap.utils.random(30, 102)}%;
    width:${size}px; height:${size}px; color:${gsap.utils.random(SPARKLE_COLORS)};`;
  particleLayer.appendChild(p);
  gsap.fromTo(p,
    { scale: 0, opacity: 0, rotation: 0 },
    {
      scale: 1, opacity: .85, rotation: 180,
      y: -gsap.utils.random(80, 180),
      duration: gsap.utils.random(1.8, 3),
      ease: "sine.out",
      onComplete: () => gsap.to(p, { opacity: 0, scale: 0, duration: .4, onComplete: () => p.remove() })
    });
}
setInterval(spawnParticle, 480);

/* ══════════════════════════════════════
   SCENE TIMELINES
   Each scene fades itself in, performs, and hands off.
   ══════════════════════════════════════ */
function sceneOut(sel) {
  return gsap.timeline()
    .to(sel, { autoAlpha: 0, scale: 1.06, duration: .45, ease: "power2.in" })
    .set(sel, { scale: 1 });
}

/* ─── Scene 1 · 0–3s · Welcome ─── */
function scene1() {
  const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });
  tl.set("#scene1", { autoAlpha: 1 })
    .to("#stageBg", { opacity: 1, duration: 1, ease: "power2.out" }, 0)
    .from(".s1-float", {
      scale: 0, opacity: 0, rotation: () => gsap.utils.random(-45, 45),
      duration: .8, stagger: .07, ease: "back.out(2.2)"
    }, .1)
    .from(".s1__badge", { y: -34, opacity: 0, duration: .6 }, .35)
    .from(s1Words, {
      y: 60, opacity: 0, scale: .7, rotation: () => gsap.utils.random(-8, 8),
      duration: .7, stagger: .055
    }, .55)
    .to(".s1-float", {
      y: () => gsap.utils.random(-18, 18),
      rotation: () => gsap.utils.random(-8, 8),
      duration: 1.1, ease: "sine.inOut"
    }, 1.6)
    .add(sceneOut("#scene1"), 2.55);
  return tl;
}

/* ─── Scene 2 · 3–7s · The chain of skills ─── */
function scene2() {
  const tl = gsap.timeline({ defaults: { ease: "back.out(1.8)" } });
  tl.set("#scene2", { autoAlpha: 1 })
    .from(".s2-link", {
      scale: 0, opacity: 0, transformOrigin: "center center",
      duration: .55, stagger: .035, ease: "back.out(2.4)"
    }, .05)
    .from(".s2-chip", {
      y: 50, opacity: 0, scale: .6, rotation: () => gsap.utils.random(-10, 10),
      duration: .6, stagger: .09
    }, .7)
    .from(".s2__text", { y: 30, opacity: 0, duration: .6, ease: "power3.out" }, 1.5)
    .to(".s2-chip", {
      y: -8, duration: .9, ease: "sine.inOut", yoyo: true, repeat: 1, stagger: .07
    }, 2.1)
    .add(sceneOut("#scene2"), 3.55);
  return tl;
}

/* ─── Scene 3 · 7–12s · The repair bench ─── */
function scene3() {
  const patch = document.getElementById("s3Patch");
  const patchLen = patch.getTotalLength();
  gsap.set(patch, { strokeDasharray: patchLen, strokeDashoffset: patchLen });

  const tl = gsap.timeline();
  tl.set("#scene3", { autoAlpha: 1 })
    .from(".s3-benchtop", { y: 60, opacity: 0, duration: .6, ease: "back.out(1.6)", stagger: .05 }, .05)
    .from(".s3-tool", { y: 40, opacity: 0, duration: .55, ease: "back.out(1.8)", stagger: .1 }, .25)
    .from(".s3-ring", {
      scale: 0, opacity: 0, svgOrigin: "350 260",
      duration: .7, ease: "back.out(1.8)"
    }, .4)
    .from("#s3Laser", { x: 120, y: -60, opacity: 0, duration: .6, ease: "power3.out" }, .8)
    .from(".s3__text", { y: 30, opacity: 0, duration: .6, ease: "power3.out" }, 1)
    // laser fires
    .to("#s3Beam", { opacity: 1, duration: .15 }, 1.5)
    .to("#s3BeamDot", { opacity: 1, duration: .15 }, 1.5)
    .fromTo("#s3Beam", { attr: { x2: 596, y2: 88 } }, { attr: { x2: 424, y2: 172 }, duration: .3, ease: "power2.in" }, 1.5)
    // the gap welds shut — gold sparks fly while the patch draws in
    .to(patch, {
      strokeDashoffset: 0,
      duration: 1.7,
      ease: "power1.inOut",
      onUpdate: () => { if (Math.random() > .45) spawnSpark(); }
    }, 1.8)
    .to(".s3-ringGlow", { opacity: .5, duration: .3, ease: "power2.out" }, 3.3)
    .to(".s3-ringGlow", { opacity: 0, duration: .6, ease: "power2.out" }, 3.6)
    .to(["#s3Beam", "#s3BeamDot"], { opacity: 0, duration: .25 }, 3.5)
    // repaired ring victory pulse
    .to([".s3-ring", "#s3Patch"], {
      scale: 1.07, svgOrigin: "350 260",
      duration: .35, ease: "back.out(3)", yoyo: true, repeat: 1
    }, 3.7)
    .add(sceneOut("#scene3"), 4.55);
  return tl;
}

/* ─── Scene 4 · 12–17s · The learning path ─── */
function scene4() {
  const drawLen = s4Draw.getTotalLength();
  gsap.set(s4Draw, { strokeDasharray: drawLen, strokeDashoffset: drawLen });

  const tl = gsap.timeline();
  tl.set("#scene4", { autoAlpha: 1 })
    .from("#s4Track", { opacity: 0, duration: .5 }, .05)
    .to(s4Draw, { strokeDashoffset: 0, duration: 2.6, ease: "power1.inOut" }, .25)
    .from(".s4-level", {
      scale: 0, opacity: 0,
      duration: .55, ease: "back.out(2.4)",
      stagger: .38
    }, .35)
    .from(".s4__text", { y: 30, opacity: 0, duration: .6, ease: "power3.out" }, 2.3)
    .to(".s4-level--boss .s4-level__badge", {
      scale: 1.25, duration: .35, ease: "back.out(3)", yoyo: true, repeat: 3
    }, 3)
    .add(sceneOut("#scene4"), 4.55);
  return tl;
}

/* ─── Scene 5 · 17–23s · The community ─── */
function scene5() {
  const tl = gsap.timeline();
  tl.set("#scene5", { autoAlpha: 1 })
    .from("#s5Dash", {
      y: 90, opacity: 0, scale: .88, rotation: -2,
      duration: .8, ease: "back.out(1.5)"
    }, .05)
    .from(".s5-pop", {
      y: 26, opacity: 0,
      duration: .5, ease: "back.out(1.8)",
      stagger: .14
    }, .6)
    .from(".s5__text", { y: 30, opacity: 0, duration: .6, ease: "power3.out" }, 2.2)
    .to(".s5-card", {
      y: -6, duration: .8, ease: "sine.inOut", yoyo: true, repeat: 1, stagger: .15
    }, 3.2)
    .add(sceneOut("#scene5"), 5.55);
  return tl;
}

/* ─── Scene 6 · 23–30s · Finale ─── */
function scene6() {
  const tl = gsap.timeline();
  tl.set("#scene6", { autoAlpha: 1 })
    .from(".s6__gem", {
      scale: 0, rotation: 360, opacity: 0,
      duration: .8, ease: "back.out(1.8)"
    }, .05)
    .from(s6Words, {
      y: 50, opacity: 0, scale: .75,
      duration: .65, ease: "back.out(1.7)", stagger: .07
    }, .45)
    .from(".s6__tagline span", {
      y: 34, opacity: 0, scale: .5, rotation: () => gsap.utils.random(-14, 14),
      duration: .55, ease: "back.out(2.2)", stagger: .14
    }, 1.25)
    .from("#s6Cta", {
      scale: 0, opacity: 0,
      duration: .65, ease: "back.out(2)"
    }, 2)
    .call(() => confettiBurst(44), null, 2.35)
    .to(".s6__gem", {
      y: -14, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 2
    }, 2.6)
    .to("#s6Cta", {
      scale: 1.06, duration: .55, ease: "sine.inOut", yoyo: true, repeat: 5
    }, 2.8)
    .call(() => confettiBurst(30), null, 4.8);
  return tl;
}

/* ══════════════════════════════════════
   MASTER TIMELINE — introVideoTimeline
   Scene starts: 0 · 3 · 7 · 12 · 17 · 23  (ends ~30s)
   ══════════════════════════════════════ */
const progressFill = document.getElementById("progressFill");

const introVideoTimeline = gsap.timeline({
  paused: true,
  onUpdate: () => {
    progressFill.style.transform = `scaleX(${introVideoTimeline.progress()})`;
  },
  onComplete: () => {
    particlesOn = false;
    gsap.fromTo("#replayBtn", { scale: 1 }, { scale: 1.18, duration: .4, ease: "back.out(3)", yoyo: true, repeat: 3 });
  }
});
window.introVideoTimeline = introVideoTimeline;

introVideoTimeline
  .add(scene1(), 0)
  .add(scene2(), 3)
  .add(scene3(), 7)
  .add(scene4(), 12)
  .add(scene5(), 17)
  .add(scene6(), 23);

/* ══════════════════════════════════════
   PLAYBACK CONTROLS
   ══════════════════════════════════════ */
const startOverlay = document.getElementById("startOverlay");
const controls = document.getElementById("controls");
const progressBar = document.getElementById("progress");

function startIntro() {
  gsap.to(startOverlay, {
    autoAlpha: 0, duration: .5, ease: "power2.in",
    onComplete: () => startOverlay.style.display = "none"
  });
  gsap.to([controls, progressBar], { autoAlpha: 1, duration: .6, delay: .4 });
  particlesOn = true;
  if (prefersReduced) {
    // respect reduced motion: jump straight to the final frame
    introVideoTimeline.progress(1).pause();
  } else {
    introVideoTimeline.play(0);
  }
}

document.getElementById("playBtn").addEventListener("click", startIntro);

document.getElementById("replayBtn").addEventListener("click", () => {
  confettiLayer.innerHTML = "";
  sparkLayer.innerHTML = "";
  particlesOn = true;
  if (prefersReduced) introVideoTimeline.progress(1).pause();
  else introVideoTimeline.restart();
});

// mute toggle — placeholder until a real soundtrack/voiceover is added
const muteBtn = document.getElementById("muteBtn");
let muted = false;
muteBtn.addEventListener("click", () => {
  muted = !muted;
  muteBtn.textContent = muted ? "🔇" : "🔊";
  muteBtn.classList.toggle("is-muted", muted);
  // hook real audio here later: audioEl.muted = muted;
});

/* ─── Magnetic hover on replay + join + play buttons ─── */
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

/* ─── Autoplay when embedded (intro-video.html?autoplay=1) ─── */
const urlParams = new URLSearchParams(location.search);
if (urlParams.get("autoplay") === "1") {
  // tiny delay so fonts settle before the first frame
  gsap.delayedCall(.45, startIntro);
}

/* ─── Freeze-frame: intro-video.html?t=14 pauses at that second ─── */
const seekT = parseFloat(urlParams.get("t"));
if (!isNaN(seekT)) {
  startOverlay.style.display = "none";
  gsap.set([controls, progressBar], { autoAlpha: 1 });
  gsap.set("#stageBg", { opacity: 1 });
  introVideoTimeline.pause(Math.min(seekT, introVideoTimeline.duration()));
}

/* ─── Placeholder join link ─── */
document.getElementById("s6Cta").addEventListener("click", e => {
  if (document.getElementById("s6Cta").getAttribute("href") === "#") e.preventDefault();
});
