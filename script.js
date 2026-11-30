/* © 2026 Maharaj Karna Beera. All rights reserved. Unauthorised copying or reuse is prohibited. See LICENSE. */
/* =========================================================
   Glass Portfolio — behaviour
   You normally don't need to edit this file.
   All content lives in data.js.
   ========================================================= */
(function () {
  "use strict";
  const D = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const ICONS = {
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    twitter: '<path d="M4 4l16 16M20 4 4 20"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/>',
    dribbble: '<circle cx="12" cy="12" r="9"/><path d="M8.6 3.7c3.6 4.9 5 9.4 6.1 16.6M3.1 10.6c6 .1 11.6-1.2 15.6-4.6M5.4 18.4c3.4-4.6 8.4-6 15.4-4.6"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    /* project cover icons */
    calendar: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18M8 14h2M14 14h2M8 17.5h2M14 17.5h2"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5A6.5 6.5 0 0 1 21.5 20"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="8" cy="12" r="2.5"/><path d="M13 10h5M13 14h3"/>',
    migrate: '<path d="M17 3l4 4-4 4M21 7H8a4 4 0 0 0-4 4M7 21l-4-4 4-4M3 17h13a4 4 0 0 0 4-4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
    workflow: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M6.5 10v4a3 3 0 0 0 3 3H14"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    cloud: '<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1 0 8z"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6"/>',
    rocket: '<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2M14 4c3-1 6-1 6-1s0 3-1 6l-7 7-5-5z"/><circle cx="15" cy="9" r="1.5"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.web}</svg>`;
  const HL_ICONS = ["✦", "⚡", "◆", "✺", "❖", "●"];

  /* ---------- Fill content ---------- */
  const name = D.name || "Your Name";
  const roles = D.roles && D.roles.length ? D.roles : ["Developer"];
  document.title = `${name} — ${roles[0]}`;
  ["brandName", "heroName", "cardName", "footName"].forEach((id) => { $("#" + id).textContent = name; });
  const initials = D.initials || name.slice(0, 2).toUpperCase();
  $("#brandMark").textContent = initials;
  $("#avatarInitials").textContent = initials;

  // Swap the "MK" initials for an image; if the image can't load, the initials stay.
  const useImage = (el, src) => {
    if (!src) return;
    const img = new Image();
    img.alt = name;
    img.onload = () => { el.replaceChildren(img); el.classList.add("has-img"); };
    img.src = src;
  };
  useImage($("#avatar"), D.photo);
  useImage($("#brandMark"), D.logo || D.photo);
  $("#cardRole").textContent = roles[0];
  $("#cardLoc").textContent = D.location || "";
  $("#heroTagline").textContent = D.tagline || "";
  $("#year").textContent = new Date().getFullYear();
  if (!D.available) $("#availBadge").hidden = true;
  if (D.resume) { const r = $("#resumeBtn"); r.href = D.resume; r.hidden = false; }

  const socialsHTML = (D.socials || []).map((s) =>
    `<a class="social" href="${esc(s.url)}" ${/^https?:/.test(s.url) ? 'target="_blank" rel="noopener"' : ""} aria-label="${esc(s.label)}" title="${esc(s.label)}">${icon(s.icon)}</a>`
  ).join("");
  $("#heroSocials").innerHTML = socialsHTML;
  $("#contactSocials").innerHTML = socialsHTML;

  const stats = D.stats || [];
  $("#stats").hidden = !stats.length;
  $("#stats").style.setProperty("--n", Math.min(stats.length, 3) || 1);   // columns adapt to 1–3 stats
  $("#stats").innerHTML = stats.map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");

  const about = D.about || {};
  $("#aboutText").innerHTML = (about.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#aboutHighlights").innerHTML = (about.highlights || []).map((h, i) =>
    `<div class="glass card hl reveal" style="--d:${i * 0.1}s"><span class="hl-icon">${HL_ICONS[i % HL_ICONS.length]}</span><div><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div></div>`
  ).join("");

  $("#skillsGrid").innerHTML = (D.skills || []).map((g, i) =>
    `<div class="glass card skill-card reveal" style="--d:${i * 0.1}s"><h3>${esc(g.group)}</h3><div class="chips">${(g.items || []).map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`
  ).join("");

  const projects = D.projects || [];
  $("#projectsGrid").innerHTML = projects.map((p, i) => {
    const hue = 200 + ((i * 7) % 22);   // cool-grey family (cover tint)
    const badge = p.logo
      ? `<img src="${esc(p.logo)}" alt="${esc(p.title)} logo" loading="lazy">`
      : icon(ICONS[p.icon] ? p.icon : "code");
    const cover = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy">`
      : `<div class="cover-art" style="--h:${hue}"><span class="cover-icon">${badge}</span></div>`;
    const links = [
      p.live ? `<a class="plink" href="${esc(p.live)}" target="_blank" rel="noopener">${icon("external")} Live</a>` : "",
      p.code ? `<a class="plink" href="${esc(p.code)}" target="_blank" rel="noopener">${icon("code")} Code</a>` : ""
    ].join("");
    return `<article class="glass card project tilt reveal" style="--d:${(i % 3) * 0.1}s" data-tags="${esc((p.tags || []).join("|"))}">
      <div class="cover">${cover}</div>
      <div class="project-body">
        ${p.client ? `<span class="client">${esc(p.client)}</span>` : ""}
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${links ? `<div class="project-links">${links}</div>` : ""}
      </div>
    </article>`;
  }).join("");

  // Filters (built from project tags)
  const allTags = [...new Set(projects.flatMap((p) => p.tags || []))];
  const filters = $("#filters");
  if (allTags.length > 1) {
    filters.innerHTML = ["All", ...allTags].map((t, i) =>
      `<button class="filter${i === 0 ? " active" : ""}" role="tab" aria-selected="${i === 0}" data-tag="${esc(t)}">${esc(t)}</button>`
    ).join("");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".filter");
      if (!b) return;
      filters.querySelectorAll(".filter").forEach((f) => { f.classList.toggle("active", f === b); f.setAttribute("aria-selected", f === b); });
      const tag = b.dataset.tag;
      document.querySelectorAll(".project").forEach((card) => {
        const show = tag === "All" || card.dataset.tags.split("|").includes(tag);
        card.classList.toggle("hide", !show);
      });
    });
  } else filters.hidden = true;

  $("#timeline").innerHTML = (D.experience || []).map((x, i) =>
    `<li class="tl-item glass card reveal" style="--d:${i * 0.08}s">
      <div class="tl-top"><h3>${esc(x.role)} <span class="company">· ${esc(x.company)}</span></h3><span class="period">${esc(x.period)}</span></div>
      ${(x.points || []).length ? `<ul>${x.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>` : ""}
    </li>`
  ).join("");

  const c = D.contact || {};
  if (c.heading) $("#contactHeading").textContent = c.heading;
  $("#contactText").textContent = c.text || "";
  if (D.email) {
    $("#emailLink").href = "mailto:" + D.email;
    $("#emailText").textContent = D.email;
  } else $("#emailLink").hidden = true;

  /* ---------- Contact form → opens email app ---------- */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Portfolio enquiry from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${D.email || ""}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $("#formNote").textContent = "Your email app should open now — thanks for reaching out!";
  });

  /* ---------- Typing effect ---------- */
  const typed = $("#typed");
  if (reduceMotion || roles.length === 1) typed.textContent = roles[0];
  else {
    let r = 0, ch = 0, del = false;
    (function tick() {
      const word = roles[r];
      typed.textContent = word.slice(0, ch);
      let wait = del ? 35 : 75;
      if (!del && ch === word.length) { del = true; wait = 1800; }
      else if (del && ch === 0) { del = false; r = (r + 1) % roles.length; wait = 350; }
      ch += del ? -1 : 1;
      if (del && ch < 0) ch = 0;
      setTimeout(tick, wait);
    })();
  }

  /* ---------- Theme toggle ---------- */
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  const nav = $(".nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $("#navLinks").addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Active nav link ---------- */
  const links = [...document.querySelectorAll(".nav-links a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

  /* ---------- Pointer effects (desktop only) ---------- */
  if (finePointer && !reduceMotion) {
    const glow = $(".cursor-glow");
    let gx = 0, gy = 0, tx = 0, ty = 0, raf;
    window.addEventListener("pointermove", (e) => {
      document.body.classList.add("has-pointer");
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(function loop() {
        gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
        glow.style.transform = `translate(${gx - 260}px, ${gy - 260}px)`;
        raf = Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5 ? requestAnimationFrame(loop) : null;
      });
    });

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    });

    document.querySelectorAll(".tilt").forEach((el) => {
      const max = el.classList.contains("hero-card") ? 10 : 5;
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }
})();
