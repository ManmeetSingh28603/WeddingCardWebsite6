(function () {
  "use strict";

  const D = window.CARD_DATA;
  const A = D.assets;

  const RELIGION_PRESETS = {
    hindu: { symbol: "ॐ", blessing: "With the blessings of Lord Ganesha", ceremony: "Vivah Sanskar" },
    muslim: { symbol: "☪", blessing: "With the blessings of Allah", ceremony: "Nikah" },
    christian: { symbol: "✝", blessing: "With the blessings of God", ceremony: "Holy Matrimony" },
    sikh: { symbol: "ੴ", blessing: "With the blessings of Shri Guru Nanak Dev Ji", ceremony: "Anand Karaj" },
    jain: { symbol: "ॐ", blessing: "With the blessings of Bhagwan Mahavir", ceremony: "Vivah Sanskar" },
    buddhist: { symbol: "☸", blessing: "With the blessings of Lord Buddha", ceremony: "Wedding Ceremony" },
    other: { symbol: "", blessing: "With the blessings of the Almighty", ceremony: "Wedding Ceremony" },
  };

  const SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>',
    facebook: '<svg viewBox="0 0 320 512" aria-hidden="true"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>',
    youtube: '<svg viewBox="0 0 576 512" aria-hidden="true"><path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg>',
    whatsapp: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>',
    twitter: '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z"/></svg>',
    linkedin: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>',
    link: '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M326.612 185.391c59.747 59.809 58.927 155.698.36 214.59-.11.12-.24.25-.36.37l-67.2 67.2c-59.27 59.27-155.699 59.262-214.96 0-59.27-59.26-59.27-155.7 0-214.96l37.106-37.106c9.84-9.84 26.786-3.3 27.294 10.606.648 17.722 3.826 35.527 9.69 52.721 1.986 5.822.567 12.262-3.783 16.612l-13.087 13.087c-28.026 28.026-28.905 73.66-1.155 101.96 28.024 28.579 74.086 28.749 102.325.51l67.2-67.19c28.191-28.191 28.073-73.757 0-101.83-3.701-3.694-7.429-6.564-11.341-8.569a16.037 16.037 0 0 1-6.947-12.606c-.396-10.567 3.348-21.456 11.698-29.806l21.054-21.055c5.521-5.521 14.182-6.199 20.584-1.731a152.482 152.482 0 0 1 20.522 17.197zM467.547 44.449c-59.261-59.262-155.69-59.27-214.96 0l-67.2 67.2c-.12.12-.25.25-.36.37-58.566 58.892-59.387 154.781.36 214.59a152.454 152.454 0 0 0 20.521 17.196c6.402 4.468 15.064 3.789 20.584-1.731l21.054-21.055c8.35-8.35 12.094-19.239 11.698-29.806a16.037 16.037 0 0 0-6.947-12.606c-2.912-2.005-6.64-4.875-10.341-8.569-28.073-28.073-28.191-73.639 0-101.83l67.2-67.19c28.239-28.239 74.3-28.069 102.325.51 27.75 28.3 26.872 73.934-1.155 101.96l-13.087 13.087c-4.35 4.35-5.769 10.79-3.783 16.612 5.864 17.194 9.042 34.999 9.69 52.721.509 13.906 17.454 20.446 27.294 10.606l37.106-37.106c59.271-59.259 59.271-155.699.001-214.959z"/></svg>',
  };

  const escapeHtml = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const joinPair = (a, b) => [a?.trim(), b?.trim()].filter(Boolean).join(" & ");

  function mulberry32(seed) {
    let e = seed;
    return function () {
      let t = Math.imul((e = (e + 0x6d2b79f5) | 0) ^ (e >>> 15), 1 | e);
      return (((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t) ^ (t >>> 14)) >>> 0) / 0x100000000;
    };
  }

  function safeMapUrl(ev) {
    const raw = (ev.mapUrl || "").trim();
    if (raw) return raw;
    const venue = /^at\s+residence$/i.test((ev.venue || "").trim()) ? "" : ev.venue;
    const parts = [venue, ev.address].filter(Boolean).join(", ");
    if (!parts || /^\[.*\]$/.test((ev.venue || "").trim())) return "";
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(parts)}`;
  }

  // Update page metadata
  if (D.pageTitle) document.title = D.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && D.pageDescription) metaDesc.setAttribute("content", D.pageDescription);

  // Build main HTML
  function renderCard() {
    const root = document.getElementById("invitation-root");
    const preset = RELIGION_PRESETS[D.religion] || RELIGION_PRESETS.other;
    const symbol = D.customBlessingSymbol || preset.symbol;
    const blessing = D.customBlessingLine || preset.blessing;
    const ceremony = D.customCeremonyName || preset.ceremony;

    const isBrideHost = D.hostSide === "bride";
    const gElders = joinPair(D.groomFamily.grandfather, D.groomFamily.grandmother);
    const gParents = joinPair(D.groomFamily.father, D.groomFamily.mother);
    const bElders = joinPair(D.brideFamily.grandfather, D.brideFamily.grandmother);
    const bParents = joinPair(D.brideFamily.father, D.brideFamily.mother);

    const firstSide = isBrideHost
      ? { name: D.brideName, elders: bElders, parents: bParents }
      : { name: D.groomName, elders: gElders, parents: gParents };
    const secondSide = isBrideHost
      ? { name: D.groomName, parents: gParents, label: "beloved son of" }
      : { name: D.brideName, parents: bParents, label: "beloved daughter of" };

    const hasHostFamily = !!(firstSide.elders || firstSide.parents);
    const dateLines = [D.weddingDateDisplay, D.weddingTimeDisplay].filter(Boolean);
    const venueText = [D.weddingVenue, D.weddingCity].filter(Boolean).join(", ");
    let lineIdx = 0;
    const li = () => `--i: ${lineIdx++}`;

    // Falling flowers (exact seeded mulberry32(7) generator)
    const randFlower = mulberry32(7);
    const flowerSources = [A.flower1, A.flower2, A.flower3];
    const flowersHtml = Array.from({ length: 20 }, (_, idx) => {
      const src = flowerSources[idx % flowerSources.length];
      const left = 94 * randFlower();
      const size = 20 + 18 * randFlower();
      const dur = 9 + 8 * randFlower();
      const delay = -(16 * randFlower());
      const dx = (randFlower() - 0.5) * 24;
      const rot = (randFlower() < 0.5 ? -1 : 1) * (180 + 540 * randFlower());
      return `<img class="events-flower" alt="" loading="lazy" decoding="async" src="${src}" style="--l:${left}%;--s:${size}px;--d:${dur}s;--delay:${delay}s;--dx:${dx}vw;--rot:${rot}deg;">`;
    }).join("");

    // Hanging lamps (exact seeded mulberry32(11) generator)
    const randLamp = mulberry32(11);
    const lampsHtml = Array.from({ length: 6 }, (_, idx) => {
      const left = idx === 0 ? 50 : 6 + (((0.5 + 0.618 * idx) % 1) * 88);
      const k = idx === 0 ? 1.1 : 0.55 + 0.45 * randLamp();
      const amp = 2.5 + 3.5 * randLamp();
      const dur = 4 + 4 * randLamp();
      const delay = -(8 * randLamp());
      return `<div class="save-lamp" style="--l:${left}%;--k:${k};--amp:${amp}deg;--d:${dur}s;--delay:${delay}s;"><span class="save-lamp-glow"></span><img alt="" decoding="async" src="${A.lamp}"></div>`;
    }).join("");

    // Event scrolls
    const eventsHtml = (D.events || [])
      .map((ev) => {
        const mapHref = safeMapUrl(ev);
        const isPlaceholder = /^\[.*\]$/.test((ev.venue || "").trim());
        const mapBtn = mapHref
          ? `<a class="event-map" href="${escapeHtml(mapHref)}" target="_blank" rel="noopener noreferrer">View Map</a>`
          : isPlaceholder
            ? `<span class="event-map event-map-disabled" aria-disabled="true">View Map</span>`
            : "";
        return `
        <div class="rolling-scroll" style="--paper: url('${A.scrollPaper}'); --p: 0;">
          <div class="rolling-body">
            <div class="rolling-paper-clip">
              <div class="rolling-paper">
                <div class="rolling-content">
                  <div class="event-card">
                    <h3 class="event-title">${escapeHtml(ev.title)}</h3>
                    <img class="event-divider" alt="" loading="lazy" decoding="async" src="${A.divider}">
                    ${ev.date ? `<p class="event-date">${escapeHtml(ev.date)}</p>` : ""}
                    ${ev.time ? `<p class="event-time">${escapeHtml(ev.time)}</p>` : ""}
                    ${ev.venue ? `<p class="event-venue">${escapeHtml(ev.venue)}</p>` : ""}
                    ${ev.address ? `<p class="event-text event-addr">${escapeHtml(ev.address)}</p>` : ""}
                    ${ev.note ? `<p class="event-text event-note">${escapeHtml(ev.note)}</p>` : ""}
                    ${mapBtn}
                  </div>
                </div>
              </div>
            </div>
            <img class="rolling-roller rolling-roller-top" alt="" src="${A.scrollRoller}">
            <img class="rolling-roller rolling-roller-bottom" alt="" src="${A.scrollRoller}">
          </div>
        </div>`;
      })
      .join("");

    // Optional Family Members section
    const hasFamily = Array.isArray(D.familyMembers) && D.familyMembers.length > 0;
    const familyHtml = hasFamily
      ? `
      <div id="family">
        <section class="family-section">
          <img class="family-border-top" alt="" src="${A.borderTop}">
          <div class="family-bg" style="background-image:url('${A.familyBg}')"></div>
          ${["tl", "tr", "bl", "br"]
            .map(
              (pos, i) =>
                `<span class="family-corner ${pos}" aria-hidden="true"><img alt="" src="${A.corner}" style="animation-delay:${-1.3 * i}s"></span>`
            )
            .join("")}
          <div class="family-scroll-wrap">
            <div class="rolling-scroll" style="--paper: url('${A.familyPaper}'); --p: 0;">
              <div class="rolling-body">
                <div class="rolling-paper-clip">
                  <div class="rolling-paper">
                    <div class="rolling-content">
                      <div class="family-sheet">
                        <div class="family-inner">
                          <header>
                            <h2 class="family-title">${escapeHtml(D.familyTitle)}</h2>
                            <p class="family-subtitle">${escapeHtml(D.familySubtitle)}</p>
                            <p class="family-tagline">${escapeHtml(D.familyTagline)}</p>
                          </header>
                          <ul class="family-list ${D.familyMembers.length % 2 === 0 ? "divider" : ""}">
                            ${D.familyMembers
                              .map((m, idx) => {
                                const parts = String(m.name || "").trim().split(/\s+/);
                                const first = parts.shift() || "";
                                const last = parts.join(" ");
                                return `<li class="family-entry" style="--i:${idx}"><span class="family-relation">${escapeHtml(m.relation)}</span><span class="family-first">${escapeHtml(first)}</span>${last ? `<span class="family-last">${escapeHtml(last)}</span>` : ""}</li>`;
                              })
                              .join("")}
                          </ul>
                          <blockquote class="family-quote">
                            <span class="family-rule" aria-hidden="true"></span>
                            <p>“${escapeHtml(D.familyQuote)}”</p>
                          </blockquote>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <img class="rolling-roller rolling-roller-top" alt="" src="${A.familyRoller}">
                <img class="rolling-roller rolling-roller-bottom" alt="" src="${A.familyRoller}">
              </div>
            </div>
          </div>
        </section>
      </div>`
      : "";

    // Gallery items (real photos or clean empty gilded placeholders)
    const hasRealPhotos = Array.isArray(D.photos) && D.photos.length > 0;
    const galleryCount = hasRealPhotos ? D.photos.length : D.placeholderPhotoCount || 5;
    const galleryItemsHtml = Array.from({ length: galleryCount }, (_, idx) => {
      const isArch = idx % 2 === 0;
      if (hasRealPhotos) {
        const entry = D.photos[idx];
        const src = typeof entry === "string" ? entry : entry.src;
        const pos = typeof entry === "object" && entry.position ? ` style="object-position:${escapeHtml(entry.position)}"` : "";
        return `
        <li class="gallery-item gallery-reveal" style="--i:${idx + 1}">
          <button type="button" class="gallery-frame ${isArch ? "arch" : ""}" data-photo-idx="${idx}" aria-label="Open photo ${idx + 1}">
            <span class="gallery-pic">
              <img alt="Photo ${idx + 1}" loading="${idx < 3 ? "eager" : "lazy"}" decoding="async" src="${escapeHtml(src)}"${pos}>
            </span>
          </button>
        </li>`;
      }
      return `
      <li class="gallery-item gallery-reveal" style="--i:${idx + 1}">
        <div class="gallery-frame placeholder ${isArch ? "arch" : ""}" aria-label="Photo slot ${idx + 1}">
          <span class="gallery-pic">
            <span class="gallery-placeholder-box">
              <span class="gallery-placeholder-icon" aria-hidden="true">✦</span>
              <span class="gallery-placeholder-label">Photo ${idx + 1}</span>
            </span>
          </span>
        </div>
      </li>`;
    }).join("");

    // Social links in Thank You
    const socialItems = (D.socialLinks || [])
      .filter((s) => s && s.url && String(s.url).trim())
      .map((s) => {
        const platform = String(s.platform || "link").toLowerCase();
        const url = /^https?:\/\//i.test(s.url) ? s.url : `https://${s.url}`;
        const icon = SOCIAL_ICONS[platform] || SOCIAL_ICONS.link;
        return `<li><a class="thankyou-social-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(platform)}">${icon}</a></li>`;
      })
      .join("");

    // Couple card face helper
    const coupleFace = (p, side) => {
      const photoContent = p.photo
        ? `<img alt="${escapeHtml(p.name)}" draggable="false" src="${escapeHtml(p.photo)}">`
        : `<span>${escapeHtml(p.fallbackInitial || "♥")}</span><span class="cpc-photo-placeholder-label">Photo</span>`;
      return `
      <div class="flip-card__face flip-card__face--${side}">
        <img class="cpc-paper" alt="" draggable="false" src="${A.coupleCardPaper}">
        <div class="cpc-hero"></div>
        <div class="cpc-frame"></div>
        <span class="cpc-star" style="top:4.6cqw;left:5cqw;">✦</span>
        <span class="cpc-star" style="top:4.6cqw;right:5cqw;">✦</span>
        <span class="cpc-star" style="bottom:4.6cqw;left:5cqw;">✦</span>
        <span class="cpc-star" style="bottom:4.6cqw;right:5cqw;">✦</span>
        <div class="cpc-content">
          <div class="cpc-role">${escapeHtml(p.role)}${p.roleHindi ? `<small>${escapeHtml(p.roleHindi)}</small>` : ""}</div>
          <div class="cpc-photo"><div>${photoContent}</div></div>
          <div class="cpc-name">${escapeHtml(p.name)}</div>
          <img class="cpc-div" alt="" draggable="false" src="${A.divider}">
          ${
            p.fatherName || p.motherName
              ? `<div class="cpc-label">${escapeHtml(p.relationLabel || "Child of")}</div>
                 <div class="cpc-parents">${p.fatherName ? `<span>${escapeHtml(p.fatherName)}</span>` : ""}${p.motherName ? `<span>${escapeHtml(p.motherName)}</span>` : ""}</div>`
              : ""
          }
          ${p.address ? `<div class="cpc-addr">${escapeHtml(p.address)}</div>` : ""}
        </div>
        <div class="flip-card__glare"></div>
      </div>`;
    };

    root.innerHTML = `
      <!-- 1. Hero Section -->
      <div id="home">
        <section class="hero-section" id="hero-sec">
          <img class="hero-layer" alt="" src="${A.sky}">
          <div class="hero-text-layer">
            <h1 class="hero-text">
              <span class="hero-crest" aria-hidden="true"></span>
              <span class="hero-name hero-groom">${escapeHtml(D.groomName)}</span>
              <span class="hero-weds">${escapeHtml(D.heroWedsLabel || "weds")}</span>
              <span class="hero-name hero-bride">${escapeHtml(D.brideName)}</span>
              <span class="hero-crest hero-crest-end" aria-hidden="true"></span>
            </h1>
          </div>
          <img class="hero-layer hero-temple" alt="Temple" src="${A.temple}">
          <div class="hero-tree-layer">
            <img class="hero-tree" alt="" src="${A.heroTree}">
          </div>
        </section>
      </div>

      <!-- 2. Main Invitation Section -->
      <div id="invitation">
        <section class="invite-section" id="invite-sec">
          <div class="invite-bg-wrap" aria-hidden="true">
            <div class="invite-bg" style="background-image:url('${A.inviteBg}')"></div>
          </div>
          <img class="invite-border-top" alt="" src="${A.borderTop}">
          <img class="invite-corner" alt="" src="${A.corner}">
          <img class="invite-corner invite-corner-r" alt="" src="${A.corner}">
          <div class="invite-mandap">
            <img class="invite-mandap-img" alt="" src="${A.mandap}">
            <div class="invite-content" id="invite-content">
              ${symbol ? `<p class="invite-line invite-ik" style="${li()}">${escapeHtml(symbol)}</p>` : ""}
              ${
                hasHostFamily
                  ? `<p class="invite-line invite-small" style="${li()}">${escapeHtml(blessing)}</p>
                     <p class="invite-line invite-small" style="${li()}">Cordially, we request the pleasure of your gracious presence on the auspicious occasion of the<br>${escapeHtml(ceremony)} of my ${isBrideHost ? "daughter" : "son"}</p>`
                  : `<p class="invite-line invite-small" style="${li()}">We cordially invite you and your family<br>to the wedding celebration of</p>`
              }
              <p class="invite-line invite-name" style="${li()}">${escapeHtml(firstSide.name)}</p>
              ${firstSide.elders ? `<p class="invite-line invite-fam" style="${li()}">${escapeHtml(firstSide.elders)}</p>` : ""}
              ${firstSide.parents ? `<p class="invite-line invite-fam" style="${li()}">${escapeHtml(firstSide.parents)}</p>` : ""}
              <p class="invite-line invite-with" style="${li()}">with</p>
              <p class="invite-line invite-name" style="${li()}">${escapeHtml(secondSide.name)}</p>
              ${
                secondSide.parents
                  ? `<p class="invite-line invite-small" style="${li()}">${escapeHtml(secondSide.label)}<br><span class="invite-fam">${escapeHtml(secondSide.parents)}</span></p>`
                  : ""
              }
              ${
                dateLines.length || venueText || D.weddingNote
                  ? `<span class="invite-line invite-rule" aria-hidden="true" style="${li()}"></span>
                     ${
                       dateLines.length
                         ? `<p class="invite-line invite-small" style="${li()}">The wedding will be celebrated on</p>
                            <p class="invite-line invite-date" style="${li()}">${dateLines.map((x) => `<span>${escapeHtml(x)}</span>`).join("<br>")}</p>`
                         : ""
                     }
                     ${
                       venueText || D.weddingNote
                         ? `<p class="invite-line invite-small" style="${li()}">${venueText ? `at ${escapeHtml(venueText)}` : ""}${venueText && D.weddingNote ? "<br>" : ""}${D.weddingNote ? escapeHtml(D.weddingNote) : ""}</p>`
                         : ""
                     }`
                  : ""
              }
              <p class="invite-line invite-small" style="${li()}">${escapeHtml(D.inviteClosingLine)}</p>
            </div>
          </div>
          <div class="invite-ground-wrap" id="invite-ground-wrap">
            <img class="invite-ground" alt="" src="${A.ground}">
          </div>
          <div class="invite-couple-layer">
            <div class="invite-couple-stick">
              <img class="invite-couple" alt="Wedding Couple" src="${A.inviteCouple}">
            </div>
          </div>
          <img class="invite-border-bottom" alt="" src="${A.borderTop}">
        </section>
      </div>

      <!-- 3. Meet The Couple Flip Card -->
      <div id="couple">
        <section class="cpc-section" style="background-image:url('${A.sectionBg}')">
          <img class="cpc-s-corner tl" alt="" draggable="false" src="${A.corner}">
          <img class="cpc-s-corner tr" alt="" draggable="false" src="${A.corner}">
          <img class="cpc-s-corner bl" alt="" draggable="false" src="${A.corner}">
          <img class="cpc-s-corner br" alt="" draggable="false" src="${A.corner}">
          <img class="cpc-s-flower" alt="" draggable="false" src="${A.flower1}" style="left:26%;">
          <img class="cpc-s-flower" alt="" draggable="false" src="${A.flower2}" style="right:26%;">
          <div class="cpc-wrap">
            <div class="cpc-head">
              <h2>${escapeHtml(D.coupleHeading)}</h2>
              <p>${escapeHtml(D.coupleSubheading)}</p>
            </div>
            <div class="flip-card" id="couple-flip-card" role="button" tabindex="0" aria-label="Groom details. Press to flip to bride">
              <div class="flip-card__rotor" id="couple-rotor" data-anim="" style="transform: rotateY(0deg);">
                ${coupleFace(D.coupleGroom, "front")}
                ${coupleFace(D.coupleBride, "back")}
              </div>
            </div>
            <div class="cpc-tabs">
              <button type="button" class="cpc-tab" id="tab-groom" aria-pressed="true">${escapeHtml(D.coupleTabs.groom)}</button>
              <button type="button" class="cpc-tab" id="tab-bride" aria-pressed="false">${escapeHtml(D.coupleTabs.bride)}</button>
            </div>
            <div class="cpc-hint">${escapeHtml(D.coupleTabs.hint)}</div>
          </div>
          <img class="cpc-s-top" alt="" draggable="false" src="${A.borderTop}">
        </section>
      </div>

      <!-- 4. Wedding Events Section -->
      <div id="events">
        <section class="events-section" id="events-sec" style="background-image:url('${A.sectionBg}')">
          <div class="events-fixed-layer" aria-hidden="true">
            <div class="events-fixed-box">
              <img class="events-corner tl" alt="" decoding="async" src="${A.corner}">
              <img class="events-corner tr" alt="" decoding="async" src="${A.corner}">
              <img class="events-corner bl" alt="" decoding="async" src="${A.corner}">
              <img class="events-corner br" alt="" decoding="async" src="${A.corner}">
              <div class="events-flowers">${flowersHtml}</div>
            </div>
          </div>
          <div class="events-inner">
            <header class="events-head">
              <h2 class="events-heading">${escapeHtml(D.eventsHeading)}</h2>
              <img class="events-head-divider" alt="" loading="lazy" decoding="async" src="${A.divider}">
              <p class="events-sub">${escapeHtml(D.eventsSubheading)}</p>
            </header>
            ${eventsHtml}
          </div>
        </section>
      </div>

      <!-- 5. Save The Date Section -->
      <div id="savethedate">
        <section class="save-section" id="save-sec">
          <img class="save-border-top" alt="" src="${A.borderTop}">
          <div class="save-lamps" aria-hidden="true">${lampsHtml}</div>
          <div class="save-inner" id="save-inner">
            <h2 class="save-rise save-title" style="--i:0">${escapeHtml(D.saveTheDateTitle)}</h2>
            <p class="save-rise save-sub" style="--i:1">${escapeHtml(D.saveTheDateSubtitle)}</p>
            <div id="save-countdown-area">
              <div class="save-cards" id="save-cards">
                ${["Days", "Hours", "Minutes", "Seconds"]
                  .map(
                    (lab, idx) => `
                  <div class="save-rise" style="--i:${idx + 2}">
                    <div class="save-card" data-unit="${lab.toLowerCase()}">
                      <img class="save-frame-img" alt="" decoding="async" src="${A.scratchFrame}">
                      <div class="save-face">
                        <span class="save-num" id="cd-${lab.toLowerCase()}">--</span>
                        <span class="save-lab">${lab}</span>
                      </div>
                      <canvas class="save-foil" aria-hidden="true"></canvas>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
              <p class="save-rise save-hint" style="--i:6;">
                ${escapeHtml(D.scratchHint)}
                <button type="button" class="save-reveal-btn" id="reveal-all-btn">${escapeHtml(D.revealAllLabel)}</button>
              </p>
            </div>
            <p class="save-rise save-message" style="--i:7">${escapeHtml(D.saveTheDateMessage)}</p>
          </div>
          <div class="save-ground-wrap" id="save-ground-wrap">
            <div class="save-stage">
              <img class="save-couple" alt="" loading="lazy" decoding="async" src="${A.saveCouple}">
              <img class="save-ground" alt="" loading="lazy" decoding="async" src="${A.saveGround}">
            </div>
          </div>
        </section>
      </div>

      <!-- 6. Optional Family Members Section -->
      ${familyHtml}

      <!-- 7. Our Gallery Section -->
      <div id="photos">
        <section class="gallery-section" id="gallery-sec">
          <img class="gallery-border-top" alt="" src="${A.borderTop}">
          <div class="gallery-bg" id="gallery-bg" style="background-image:url('${A.sectionBg}')"></div>
          ${["tl", "tr", "bl", "br"]
            .map(
              (pos, i) =>
                `<span class="gallery-corner ${pos}" aria-hidden="true"><img alt="" src="${A.corner}" style="animation-delay:${-1.3 * i}s"></span>`
            )
            .join("")}
          <div class="gallery-wrap">
            <header class="gallery-head gallery-reveal" style="--i:0">
              <h2 class="gallery-title">${escapeHtml(D.galleryTitle)}</h2>
              <p class="gallery-subtitle">${escapeHtml(D.gallerySubtitle)}</p>
              <span class="gallery-rule" aria-hidden="true"></span>
            </header>
            <ul class="gallery-grid">${galleryItemsHtml}</ul>
          </div>
        </section>
      </div>

      <!-- 8. RSVP Section -->
      <div id="rsvp">
        <section class="rsvp-section" id="rsvp-sec">
          <img class="rsvp-border-top" alt="" src="${A.borderTop}">
          <div class="rsvp-fixed-layer" aria-hidden="true">
            <img class="rsvp-corner tl" alt="" decoding="async" src="${A.rsvpCorner}">
            <img class="rsvp-corner tr" alt="" decoding="async" src="${A.rsvpCorner}">
            <img class="rsvp-corner bl" alt="" decoding="async" src="${A.rsvpCorner}">
            <img class="rsvp-corner br" alt="" decoding="async" src="${A.rsvpCorner}">
          </div>
          <div class="rsvp-bg-wrap" aria-hidden="true">
            <div class="rsvp-bg" style="background-image:url('${A.rsvpBg}')"></div>
          </div>
          <div class="rsvp-inner" id="rsvp-inner">
            <p class="rsvp-rise rsvp-hello" style="--i:0">${escapeHtml(D.rsvpGreeting)}</p>
            <h2 class="rsvp-title" aria-label="RSVP">
              <span class="rsvp-letter" aria-hidden="true" style="--i:2">R</span><span class="rsvp-letter" aria-hidden="true" style="--i:3">S</span><span class="rsvp-letter" aria-hidden="true" style="--i:4">V</span><span class="rsvp-letter" aria-hidden="true" style="--i:5">P</span>
            </h2>
            <p class="rsvp-rise rsvp-message" style="--i:7">${escapeHtml(D.rsvpMessage)}</p>
            <div id="rsvp-body" style="width:100%"></div>
          </div>
        </section>
      </div>

      <!-- 9. Thank You Section -->
      <div id="thankyou">
        <section class="thankyou-section" style="background-image:url('${A.sectionBg}')">
          <img class="thankyou-border-top" alt="" src="${A.borderTop}">
          <div class="thankyou-fixed-layer" aria-hidden="true">
            <div class="thankyou-fixed-box">
              <img class="thankyou-corner tl" alt="" decoding="async" src="${A.corner}">
              <img class="thankyou-corner tr" alt="" decoding="async" src="${A.corner}">
              <img class="thankyou-corner bl" alt="" decoding="async" src="${A.corner}">
              <img class="thankyou-corner br" alt="" decoding="async" src="${A.corner}">
            </div>
          </div>
          <div class="thankyou-inner">
            <div class="rolling-scroll" style="--paper: url('${A.scrollPaper}'); --p: 0;">
              <div class="rolling-body">
                <div class="rolling-paper-clip">
                  <div class="rolling-paper">
                    <div class="rolling-content">
                      <div class="thankyou-box">
                        <h2 class="thankyou-title">${escapeHtml(D.thankYouTitle)}</h2>
                        <span class="thankyou-rule" aria-hidden="true"></span>
                        <p class="thankyou-message">${escapeHtml(D.thankYouMessage)}</p>
                        ${D.thankYouNames ? `<p class="thankyou-names">${escapeHtml(D.thankYouNames)}</p>` : ""}
                        <p class="thankyou-closing">${escapeHtml(D.thankYouClosing)}</p>
                        ${socialItems ? `<ul class="thankyou-social">${socialItems}</ul>` : ""}
                      </div>
                    </div>
                  </div>
                </div>
                <img class="rolling-roller rolling-roller-top" alt="" src="${A.scrollRoller}">
                <img class="rolling-roller rolling-roller-bottom" alt="" src="${A.scrollRoller}">
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------
     Rope Pull Curtain Intro
     ------------------------------------------------------------------ */
  function initRopeGate() {
    const mount = document.getElementById("rope-gate-mount");
    if (!D.enableRopeGate) return;

    const handlePct = D.ropeHandlePercent || 78;
    mount.innerHTML = `
      <div class="rope-overlay" id="rope-overlay" role="region" aria-label="Invitation cover">
        <div class="rope-spot" aria-hidden="true"></div>
        <div class="rope-wrap" id="rope-wrap" style="--split:${handlePct}%">
          <button type="button" class="rope-btn" id="rope-btn" aria-label="Pull the rope to open the invitation">
            <span class="rope-stack">
              <img class="rope-body" id="rope-body-img" src="${A.rope}" alt="" draggable="false" decoding="async">
              <img class="rope-handle" src="${A.rope}" alt="" draggable="false" decoding="async" aria-hidden="true">
            </span>
          </button>
        </div>
        <p class="rope-hint" aria-hidden="true">
          <span class="rope-arrow">↓</span>
          <span class="rope-hint-en">${escapeHtml(D.ropeHint || "Pull the rope")}</span>
          ${D.ropeHintSecondary ? `<span class="rope-hint-sec">${escapeHtml(D.ropeHintSecondary)}</span>` : ""}
        </p>
      </div>`;

    const overlay = document.getElementById("rope-overlay");
    const wrap = document.getElementById("rope-wrap");
    const btn = document.getElementById("rope-btn");
    const bodyImg = document.getElementById("rope-body-img");
    const heroSec = document.getElementById("hero-sec");
    if (heroSec) heroSec.classList.add("hero-waiting");
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    let state = "idle";
    let dragging = false;
    let startY = 0;
    let maxMove = 0;
    let pullY = 0;

    const maxPull = () => Math.min(120, 0.16 * window.innerHeight);
    const setPull = (val) => {
      pullY = val;
      const denom = (handlePct / 100) * (bodyImg.offsetHeight || 400);
      wrap.style.setProperty("--pull", `${val}px`);
      wrap.style.setProperty("--s", String(1 + val / denom));
    };

    const openCurtain = () => {
      if (state !== "idle") return;
      state = "opening";
      dragging = false;
      wrap.classList.remove("rope-dragging");
      overlay.classList.add("rope-opening");
      setPull(0.9 * maxPull());
      setTimeout(() => setPull(0), 160);

      const rect = wrap.getBoundingClientRect();
      overlay.style.setProperty("--ox", "50%");
      overlay.style.setProperty("--oy", `${Math.min(Math.max(rect.bottom, 0), window.innerHeight)}px`);
      window.scrollTo(0, 0);

      // Re-trigger hero animations smoothly as curtain opens
      if (heroSec) heroSec.classList.remove("hero-waiting");
      document.documentElement.style.overflow = prevOverflow;
      const audio = document.getElementById("bg-music");
      if (audio && D.autoPlayOnInteract && D.musicUrl) {
        audio.play().catch(() => {});
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finish = () => {
        state = "open";
        mount.innerHTML = "";
        window.dispatchEvent(new Event("resize"));
      };
      setTimeout(() => {
        if (reduced) return finish();
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min((now - t0) / 1600, 1);
          const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          overlay.style.setProperty("--r", String(-10 + 120 * eased));
          if (p < 1) requestAnimationFrame(tick);
          else finish();
        };
        requestAnimationFrame(tick);
      }, 350);
    };

    btn.addEventListener("pointerdown", (e) => {
      if (state !== "idle") return;
      btn.setPointerCapture(e.pointerId);
      startY = e.clientY;
      maxMove = 0;
      dragging = true;
      wrap.classList.add("rope-dragging");
    });
    btn.addEventListener("pointermove", (e) => {
      if (!dragging || state !== "idle") return;
      const dy = e.clientY - startY;
      maxMove = Math.max(maxMove, Math.abs(dy));
      const m = maxPull();
      setPull(dy > 0 ? m * (1 - Math.exp(-dy / m)) : 0);
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove("rope-dragging");
      if (pullY >= 0.55 * maxPull() || maxMove < 8) openCurtain();
      else setPull(0);
    };
    btn.addEventListener("pointerup", endDrag);
    btn.addEventListener("pointercancel", endDrag);
    btn.addEventListener("click", (e) => {
      if (e.detail === 0) openCurtain();
    });
  }

  /* ------------------------------------------------------------------
     Hero & Invite Scroll Parallax + Line Reveals
     ------------------------------------------------------------------ */
  function initScrollParallax() {
    const hero = document.getElementById("hero-sec");
    const invite = document.getElementById("invite-sec");
    const inviteGround = document.getElementById("invite-ground-wrap");
    const inviteContent = document.getElementById("invite-content");
    const save = document.getElementById("save-sec");
    const saveGround = document.getElementById("save-ground-wrap");

    if (inviteContent) {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            inviteContent.classList.add("in");
            obs.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -15% 0px" }
      );
      obs.observe(inviteContent);
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const o = Math.min(Math.max(rect.bottom - vh, 0), vh);
        hero.style.setProperty("--o", String(o));
        const t = Math.min(Math.max((-rect.top - 0.1 * vh) / (0.3 * vh), 0), 1);
        hero.style.setProperty("--t", String(t));
      }
      if (invite) {
        const rect = invite.getBoundingClientRect();
        const raw = rect.bottom - vh;
        const o = Math.min(Math.max(raw, 0), vh);
        invite.style.setProperty("--o", String(o));
        const l = 1 - Math.min(Math.max(raw / (0.35 * vh), 0), 1);
        const eased = 1 + 2.2 * Math.pow(l - 1, 3) + 1.2 * Math.pow(l - 1, 2);
        invite.style.setProperty("--c", String(50 * (1 - eased)));
        if (inviteGround) invite.style.setProperty("--gh", `${inviteGround.offsetHeight}px`);
      }
      if (save && saveGround) {
        const rect = save.getBoundingClientRect();
        const progress = 1 - Math.min(Math.max((rect.bottom - vh) / (saveGround.offsetHeight || 1), 0), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        save.style.setProperty("--c", String(45 * (1 - eased)));
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }

  /* ------------------------------------------------------------------
     Couple 3D Flip Card (Tap, Drag, Swipe, Arrow Keys, Glare)
     ------------------------------------------------------------------ */
  function initFlipCard() {
    const card = document.getElementById("couple-flip-card");
    const rotor = document.getElementById("couple-rotor");
    const tabGroom = document.getElementById("tab-groom");
    const tabBride = document.getElementById("tab-bride");
    if (!card || !rotor) return;

    let deg = 0;
    let dragging = false;
    let startX = 0;
    let baseDeg = 0;
    let moved = false;

    const apply = () => {
      rotor.style.transform = `rotateY(${deg}deg)`;
      const isBride = Math.round(deg / 180) % 2 !== 0;
      tabGroom.setAttribute("aria-pressed", String(!isBride));
      tabBride.setAttribute("aria-pressed", String(isBride));
      card.setAttribute(
        "aria-label",
        isBride ? "Bride details. Press to flip to groom" : "Groom details. Press to flip to bride"
      );
    };
    const flipTo = (side) => {
      const k = Math.round(deg / 180);
      const isBride = k % 2 !== 0;
      deg = (isBride === (side === "bride") ? k : k + 1) * 180;
      rotor.setAttribute("data-anim", "");
      apply();
    };

    tabGroom.addEventListener("click", () => flipTo("groom"));
    tabBride.addEventListener("click", () => flipTo("bride"));

    card.addEventListener("pointerdown", (e) => {
      startX = e.clientX;
      baseDeg = deg;
      moved = false;
      dragging = true;
      card.setAttribute("data-dragging", "");
      rotor.removeAttribute("data-anim");
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--fc-gx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--fc-gy", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      card.style.setProperty("--fc-sheen", "1");
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) {
        deg = baseDeg + 0.6 * dx;
        rotor.style.transform = `rotateY(${deg}deg)`;
      }
    });
    const release = (e) => {
      if (!dragging) return;
      dragging = false;
      card.removeAttribute("data-dragging");
      rotor.setAttribute("data-anim", "");
      try {
        card.releasePointerCapture(e.pointerId);
      } catch {}
      if (moved) {
        const delta = deg - baseDeg;
        deg = baseDeg + (Math.abs(delta) > 50 ? Math.sign(delta) : 0) * 180;
      } else {
        deg = baseDeg + 180;
      }
      apply();
    };
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    card.addEventListener("pointerleave", () => card.style.setProperty("--fc-sheen", "0"));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        deg += 180;
        rotor.setAttribute("data-anim", "");
        apply();
      } else if (e.key === "ArrowLeft") flipTo("groom");
      else if (e.key === "ArrowRight") flipTo("bride");
    });
  }

  /* ------------------------------------------------------------------
     Rolling Scrolls (Unroll paper smoothly on scroll)
     ------------------------------------------------------------------ */
  function initRollingScrolls() {
    const scrolls = [...document.querySelectorAll(".rolling-scroll")];
    if (!scrolls.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const states = scrolls.map((el) => {
      const clip = el.querySelector(".rolling-paper-clip");
      const paper = el.querySelector(".rolling-paper");
      let p = reduced ? 1 : 0;
      let paperH = paper ? paper.offsetHeight : 0;
      let raf = 0;

      const targetP = () => {
        if (reduced) return 1;
        const vh = window.innerHeight;
        const dist = Math.min(vh * 0.6, 0.6 * (paperH || 500));
        if (dist <= 0) return 1;
        return Math.min(Math.max((vh * 0.85 - el.getBoundingClientRect().top) / dist, 0), 1);
      };
      const render = () => {
        el.style.setProperty("--p", String(p));
        if (clip) clip.style.height = p >= 1 ? "auto" : `${paperH * p}px`;
      };
      const step = () => {
        raf = 0;
        const t = targetP();
        p += (t - p) * 0.2;
        if (Math.abs(t - p) < 0.001) p = t;
        render();
        if (p !== t) raf = requestAnimationFrame(step);
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(step);
      };

      if (paper && typeof ResizeObserver !== "undefined") {
        new ResizeObserver(() => {
          paperH = paper.offsetHeight;
          kick();
        }).observe(paper);
      }
      p = targetP();
      render();
      return { kick };
    });

    const kickAll = () => states.forEach((s) => s.kick());
    window.addEventListener("scroll", kickAll, { passive: true });
    window.addEventListener("resize", kickAll);
  }

  /* ------------------------------------------------------------------
     Events Section Pause/Play Falling Flowers
     ------------------------------------------------------------------ */
  function initSectionObservers() {
    const eventsSec = document.getElementById("events-sec");
    if (eventsSec) {
      new IntersectionObserver(([e]) => eventsSec.classList.toggle("paused", !e.isIntersecting)).observe(eventsSec);
    }

    const saveSec = document.getElementById("save-sec");
    const saveInner = document.getElementById("save-inner");
    if (saveSec) {
      new IntersectionObserver(([e]) => saveSec.classList.toggle("paused", !e.isIntersecting)).observe(saveSec);
    }
    if (saveInner) {
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            saveInner.classList.add("in");
            obs.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
      );
      obs.observe(saveInner);
    }

    const galSec = document.getElementById("gallery-sec");
    const galBg = document.getElementById("gallery-bg");
    if (galBg) {
      const img = new Image();
      img.onload = img.onerror = () => galBg.classList.add("ready");
      img.src = A.sectionBg;
    }
    if (galSec) {
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            galSec.classList.add("in");
            obs.disconnect();
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(galSec);
    }

    const rsvpInner = document.getElementById("rsvp-inner");
    if (rsvpInner) {
      const obs = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            rsvpInner.classList.add("in");
            obs.disconnect();
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
      );
      obs.observe(rsvpInner);
    }
  }

  /* ------------------------------------------------------------------
     Save The Date Countdown + Scratch-to-Reveal Gold Foil Cards
     ------------------------------------------------------------------ */
  function initSaveTheDate() {
    const area = document.getElementById("save-countdown-area");
    if (!area) return;

    const targetMs = D.targetDateISO ? new Date(D.targetDateISO).getTime() : NaN;
    const valid = !Number.isNaN(targetMs);
    const cdEls = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      minutes: document.getElementById("cd-minutes"),
      seconds: document.getElementById("cd-seconds"),
    };

    if (valid) {
      const tick = () => {
        const diff = Math.max(targetMs - Date.now(), 0);
        if (diff === 0) {
          area.innerHTML = `<p class="save-rise save-done" style="--i:2;opacity:1;transform:none">${escapeHtml(D.saveTheDateDoneText)}</p>`;
          return;
        }
        cdEls.days.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
        cdEls.hours.textContent = String(Math.floor(diff / 3600000) % 24).padStart(2, "0");
        cdEls.minutes.textContent = String(Math.floor(diff / 60000) % 60).padStart(2, "0");
        cdEls.seconds.textContent = String(Math.floor(diff / 1000) % 60).padStart(2, "0");
      };
      tick();
      setInterval(tick, 1000);
    }

    // Load mask frame image once
    const maskImg = new Image();
    const cards = [...document.querySelectorAll(".save-card")];
    const revealAllBtn = document.getElementById("reveal-all-btn");

    const drawFoil = (canvas) => {
      const w = canvas.width;
      const h = canvas.height;
      if (w < 1 || h < 1) return 0;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return 0;

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#f6dd9a");
      grad.addColorStop(0.25, "#c99a3c");
      grad.addColorStop(0.5, "#f8e7b0");
      grad.addColorStop(0.75, "#b8862b");
      grad.addColorStop(1, "#f0cf7d");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.28)" : "rgba(90,50,10,0.16)";
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, (w / 200) * (0.5 + 1.2 * Math.random()), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(90, 40, 10, 0.78)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 ${0.1 * w}px "Cinzel", Georgia, serif`;
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${0.012 * w}px`;
      ctx.fillText((D.scratchLabel || "Scratch").toUpperCase(), w / 2, 0.54 * h);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

      if (maskImg.complete && maskImg.naturalWidth) {
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(maskImg, 0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
      }

      const data = ctx.getImageData(0, 0, w, h).data;
      let count = 0;
      for (let i = 3; i < data.length; i += 24) if (data[i] >= 24) count++;
      return count;
    };

    const cardCtrls = cards.map((card) => {
      const canvas = card.querySelector(".save-foil");
      let revealed = false;
      let totalAlpha = 0;
      let lastPt = null;
      let lastCheck = 0;
      let prevW = 0;
      let prevH = 0;

      const reveal = () => {
        if (revealed) return;
        revealed = true;
        card.classList.add("revealed");
        canvas.classList.add("gone");
      };
      const initCanvas = () => {
        if (revealed || !maskImg.complete || !maskImg.naturalWidth) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cw = card.clientWidth;
        const ch = card.clientHeight;
        if (cw < 1 || ch < 1) return;
        prevW = cw;
        prevH = ch;
        canvas.width = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        totalAlpha = drawFoil(canvas);
      };
      const getPt = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) * (rect.width > 0 ? canvas.width / rect.width : 1),
          y: (e.clientY - rect.top) * (rect.height > 0 ? canvas.height / rect.height : 1),
        };
      };
      const scratch = (p1, p2) => {
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        const brush = 0.2 * canvas.width;
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = brush;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, brush / 2, 0, Math.PI * 2);
        ctx.fill();
      };
      const checkCleared = () => {
        if (revealed || totalAlpha <= 0) return;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let rem = 0;
        for (let i = 3; i < data.length; i += 24) if (data[i] >= 24) rem++;
        if (1 - rem / totalAlpha > 0.5) reveal();
      };

      canvas.addEventListener("pointerdown", (e) => {
        if (revealed) return;
        canvas.setPointerCapture(e.pointerId);
        const pt = getPt(e);
        lastPt = pt;
        scratch(pt, pt);
      });
      canvas.addEventListener("pointermove", (e) => {
        if (!lastPt || revealed) return;
        const pt = getPt(e);
        scratch(lastPt, pt);
        lastPt = pt;
        const now = performance.now();
        if (now - lastCheck > 150) {
          lastCheck = now;
          checkCleared();
        }
      });
      const end = () => {
        if (lastPt) {
          lastPt = null;
          checkCleared();
        }
      };
      canvas.addEventListener("pointerup", end);
      canvas.addEventListener("pointercancel", end);

      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(() => {
          if (!revealed && (Math.abs(card.clientWidth - prevW) > 2 || Math.abs(card.clientHeight - prevH) > 2)) {
            initCanvas();
          }
        }).observe(card);
      }
      return { initCanvas, reveal };
    });

    maskImg.onload = () => cardCtrls.forEach((c) => c.initCanvas());
    maskImg.src = A.scratchFrame;

    if (revealAllBtn) {
      revealAllBtn.addEventListener("click", () => cardCtrls.forEach((c) => c.reveal()));
    }
  }

  /* ------------------------------------------------------------------
     Gallery Image Fade-In + Fullscreen Lightbox Carousel
     ------------------------------------------------------------------ */
  function initGallery() {
    const photos = Array.isArray(D.photos) ? D.photos : [];
    if (!photos.length) return;

    document.querySelectorAll(".gallery-pic img").forEach((img) => {
      if (img.complete) img.classList.add("loaded");
      else img.addEventListener("load", () => img.classList.add("loaded"), { once: true });
    });

    const mount = document.getElementById("lightbox-mount");
    let current = null;

    const close = () => {
      current = null;
      mount.innerHTML = "";
      document.body.style.overflow = "";
    };
    const show = (idx) => {
      current = (idx + photos.length) % photos.length;
      document.body.style.overflow = "hidden";
      const entry = photos[idx];
      const src = typeof entry === "string" ? entry : entry.src;
      mount.innerHTML = `
        <div class="gallery-lightbox" role="dialog" aria-modal="true" id="lb-overlay">
          <button type="button" class="gallery-close" id="lb-close" aria-label="Close">×</button>
          <button type="button" class="gallery-nav gallery-prev" id="lb-prev" aria-label="Previous photo">‹</button>
          <span class="gallery-loader" id="lb-loader" aria-hidden="true"></span>
          <img class="gallery-big" id="lb-img" alt="Photo ${current + 1}" src="${escapeHtml(src)}">
          <button type="button" class="gallery-nav gallery-next" id="lb-next" aria-label="Next photo">›</button>
          <span class="gallery-counter">${String(current + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}</span>
        </div>`;
      const big = document.getElementById("lb-img");
      const loader = document.getElementById("lb-loader");
      const onReady = () => {
        big.classList.add("loaded");
        if (loader) loader.remove();
      };
      if (big.complete) onReady();
      else big.addEventListener("load", onReady, { once: true });

      document.getElementById("lb-overlay").addEventListener("click", close);
      big.addEventListener("click", (e) => e.stopPropagation());
      document.getElementById("lb-close").addEventListener("click", close);
      document.getElementById("lb-prev").addEventListener("click", (e) => {
        e.stopPropagation();
        show(current - 1);
      });
      document.getElementById("lb-next").addEventListener("click", (e) => {
        e.stopPropagation();
        show(current + 1);
      });
    };

    document.querySelectorAll("[data-photo-idx]").forEach((btn) => {
      btn.addEventListener("click", () => show(parseInt(btn.dataset.photoIdx, 10)));
    });
    window.addEventListener("keydown", (e) => {
      if (current === null) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(current + 1);
      else if (e.key === "ArrowLeft") show(current - 1);
    });
  }

  /* ------------------------------------------------------------------
     RSVP Interactive Form
     ------------------------------------------------------------------ */
  function initRSVP() {
    const body = document.getElementById("rsvp-body");
    const section = document.getElementById("rsvp-sec");
    if (!body) return;

    const params = new URLSearchParams(window.location.search);
    const paramGuest = params.get("guest");
    const paramSeats = parseInt(params.get("seats") || "", 10);
    const maxGuests = paramSeats >= 1 && paramSeats <= 20 ? paramSeats : D.rsvpMaxGuests || 5;
    const wishesMax = D.rsvpWishesMax || 200;

    const state = {
      attending: null,
      name: paramGuest ? paramGuest.slice(0, 60) : "",
      guests: "",
      meal: "",
      allergies: "",
      wishes: "",
      hp: "",
      errors: {},
      status: "idle",
    };

    const render = () => {
      if (state.status === "done") {
        const waText = encodeURIComponent(
          state.attending === "yes"
            ? `RSVP: ${state.name.trim()} - Yes, attending (${state.guests} guest${state.guests === "1" ? "" : "s"}, ${state.meal}).`
            : `RSVP: ${state.name.trim()} - Regretfully, unable to attend.`
        );
        const waNum = String(D.rsvpWhatsapp || "").replace(/[^0-9]/g, "");
        body.innerHTML = `
          <div class="rsvp-thanks" role="status">
            <div class="rsvp-seal" aria-hidden="true"><span>✓</span></div>
            <h3 class="rsvp-thanks-title">Thank you, ${escapeHtml(state.name.trim())}</h3>
            <p class="rsvp-thanks-text">${
              state.attending === "yes"
                ? "We are so happy you will be with us. We look forward to celebrating together."
                : "We will miss you. Thank you for your love and blessings."
            }</p>
            ${
              waNum
                ? `<a class="rsvp-wa" href="https://wa.me/${waNum}?text=${waText}" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>`
                : ""
            }
          </div>`;
        return;
      }

      const mealOptions = D.rsvpMealOptions || ["Vegetarian", "Non-Vegetarian", "Jain"];
      body.innerHTML = `
        <form class="rsvp-form" id="rsvp-form" novalidate>
          <input class="rsvp-hp" tabindex="-1" autocomplete="off" aria-hidden="true" name="website" value="${escapeHtml(state.hp)}">
          <p id="rsvp-q" class="rsvp-question">${escapeHtml(D.rsvpQuestion)}</p>
          <div role="radiogroup" aria-labelledby="rsvp-q" class="rsvp-choices ${state.errors.attend ? "bad" : ""}">
            <button type="button" role="radio" aria-checked="${state.attending === "yes"}" class="rsvp-choice yes ${state.attending === "yes" ? "on" : ""}" data-attend="yes">${escapeHtml(D.rsvpYesLabel)}</button>
            <button type="button" role="radio" aria-checked="${state.attending === "no"}" class="rsvp-choice no ${state.attending === "no" ? "on" : ""}" data-attend="no">${escapeHtml(D.rsvpNoLabel)}</button>
          </div>
          ${state.errors.attend ? `<p class="rsvp-err">${escapeHtml(state.errors.attend)}</p>` : ""}
          ${
            state.attending
              ? `
            <div class="rsvp-fields">
              <div class="rsvp-field ${state.errors.name ? "bad" : ""}">
                <label for="rsvp-name" class="rsvp-label">Your Full Name</label>
                <div class="rsvp-plate"><input id="rsvp-name" type="text" autocomplete="name" maxlength="60" value="${escapeHtml(state.name)}"></div>
                ${state.errors.name ? `<p class="rsvp-err">${escapeHtml(state.errors.name)}</p>` : ""}
              </div>
              ${
                state.attending === "yes"
                  ? `
                <div class="rsvp-field ${state.errors.guests ? "bad" : ""}">
                  <label for="rsvp-guests" class="rsvp-label">Number of Guests</label>
                  <div class="rsvp-plate">
                    <select id="rsvp-guests">
                      <option value="" disabled ${state.guests === "" ? "selected" : ""}>Select</option>
                      ${Array.from({ length: maxGuests }, (_, i) => {
                        const v = String(i + 1);
                        return `<option value="${v}" ${state.guests === v ? "selected" : ""}>${v} ${i === 0 ? "Guest" : "Guests"}</option>`;
                      }).join("")}
                    </select>
                  </div>
                  ${state.errors.guests ? `<p class="rsvp-err">${escapeHtml(state.errors.guests)}</p>` : ""}
                </div>
                <div class="rsvp-field ${state.errors.meal ? "bad" : ""}">
                  <span class="rsvp-label" id="rsvp-meal-lbl">Meal Preference</span>
                  <div role="radiogroup" aria-labelledby="rsvp-meal-lbl" class="rsvp-chips">
                    ${mealOptions
                      .map(
                        (opt) =>
                          `<button type="button" role="radio" aria-checked="${state.meal === opt}" class="rsvp-chip ${state.meal === opt ? "on" : ""}" data-meal="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
                      )
                      .join("")}
                  </div>
                  ${state.errors.meal ? `<p class="rsvp-err">${escapeHtml(state.errors.meal)}</p>` : ""}
                </div>
                <div class="rsvp-field">
                  <label for="rsvp-allergy" class="rsvp-label">Food Allergies <span class="rsvp-opt">(Optional)</span></label>
                  <div class="rsvp-plate"><input id="rsvp-allergy" type="text" maxlength="100" value="${escapeHtml(state.allergies)}"></div>
                </div>`
                  : ""
              }
              <div class="rsvp-field">
                <label for="rsvp-wishes" class="rsvp-label">Leave Your Wishes for the Couple <span class="rsvp-opt">(Optional)</span></label>
                <div class="rsvp-plate rsvp-paper-plate">
                  <textarea id="rsvp-wishes" rows="4" maxlength="${wishesMax}">${escapeHtml(state.wishes)}</textarea>
                  <span class="rsvp-count" id="rsvp-count">${state.wishes.length}/${wishesMax}</span>
                </div>
              </div>
              <button type="submit" class="rsvp-confirm" ${state.status === "sending" ? "disabled" : ""}>${
                state.status === "sending" ? "Sending..." : "Confirm Attendance"
              }</button>
              ${
                state.status === "error"
                  ? `<p class="rsvp-err">Something went wrong. Please check your internet and try again.</p>`
                  : ""
              }
            </div>`
              : ""
          }
        </form>`;

      // Wire events
      body.querySelectorAll("[data-attend]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.attending = btn.dataset.attend;
          delete state.errors.attend;
          if (state.attending === "no") {
            delete state.errors.guests;
            delete state.errors.meal;
          }
          render();
        });
      });

      const nameEl = document.getElementById("rsvp-name");
      if (nameEl) {
        nameEl.addEventListener("input", (e) => {
          state.name = e.target.value;
          delete state.errors.name;
        });
      }
      const guestsEl = document.getElementById("rsvp-guests");
      if (guestsEl) {
        guestsEl.addEventListener("change", (e) => {
          state.guests = e.target.value;
          delete state.errors.guests;
        });
      }
      body.querySelectorAll("[data-meal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.meal = btn.dataset.meal;
          delete state.errors.meal;
          body.querySelectorAll("[data-meal]").forEach((x) => {
            const on = x.dataset.meal === state.meal;
            x.classList.toggle("on", on);
            x.setAttribute("aria-checked", String(on));
          });
        });
      });
      const allergyEl = document.getElementById("rsvp-allergy");
      if (allergyEl) allergyEl.addEventListener("input", (e) => (state.allergies = e.target.value));
      const wishesEl = document.getElementById("rsvp-wishes");
      const countEl = document.getElementById("rsvp-count");
      if (wishesEl) {
        wishesEl.addEventListener("input", (e) => {
          state.wishes = e.target.value;
          if (countEl) countEl.textContent = `${state.wishes.length}/${wishesMax}`;
        });
      }

      const form = document.getElementById("rsvp-form");
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (state.status === "sending") return;
        state.hp = form.website?.value || "";
        if (state.hp) return;

        const errs = {};
        if (!state.attending) errs.attend = "Please choose one option";
        if (!state.name.trim()) errs.name = "Please enter your name";
        if (state.attending === "yes") {
          if (!state.guests) errs.guests = "Please select the number of guests";
          if (!state.meal) errs.meal = "Please choose a meal preference";
        }
        state.errors = errs;
        if (Object.keys(errs).length) {
          render();
          requestAnimationFrame(() =>
            section.querySelector(".bad")?.scrollIntoView({ behavior: "smooth", block: "center" })
          );
          return;
        }

        state.status = "sending";
        render();

        const payload = {
          attending: state.attending === "yes" ? "Yes" : "No",
          name: state.name.trim(),
          guests: state.attending === "yes" ? Number(state.guests) : 0,
          meal: state.attending === "yes" ? state.meal : "",
          allergies: state.attending === "yes" ? state.allergies.trim() : "",
          wishes: state.wishes.trim(),
          sentAt: new Date().toISOString(),
        };

        try {
          if (D.rsvpEndpoint) {
            await fetch(D.rsvpEndpoint, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "text/plain;charset=utf-8" },
              body: JSON.stringify(payload),
            });
          }
          state.status = "done";
          render();
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch {
          state.status = "error";
          render();
        }
      });
    };

    render();
  }

  /* ------------------------------------------------------------------
     Floating Controls (Music Toggle + Section Menu Drawer)
     ------------------------------------------------------------------ */
  function initFloatingControls() {
    const mount = document.getElementById("floating-controls-mount");
    const audio = document.getElementById("bg-music");
    if (audio && D.musicUrl) {
      audio.src = D.musicUrl;
      audio.volume = Math.min(Math.max(D.musicVolume ?? 0.6, 0), 1);
    }

    const items = [
      { label: "Home", id: "home" },
      { label: "Invitation", id: "invitation" },
      { label: "Couple", id: "couple" },
      { label: "Events", id: "events" },
      { label: "Save The Date", id: "savethedate" },
      ...(Array.isArray(D.familyMembers) && D.familyMembers.length > 0
        ? [{ label: "Family Members", id: "family" }]
        : []),
      { label: "Photos", id: "photos" },
      { label: "RSVP", id: "rsvp" },
      { label: "Thank You", id: "thankyou" },
    ];

    mount.innerHTML = `
      <div class="fc-box" id="fc-box">
        <nav class="fc-panel" id="fc-panel" aria-label="Sections" aria-hidden="true">
          <ul>
            ${items
              .map(
                (it, idx) =>
                  `<li style="--i:${idx}"><button type="button" tabindex="-1" class="fc-item ${idx === 0 ? "on" : ""}" data-target="${it.id}"><span class="fc-dia" aria-hidden="true"></span>${escapeHtml(it.label)}</button></li>`
              )
              .join("")}
          </ul>
        </nav>
        <button type="button" class="fc-btn" id="fc-music-btn" aria-label="Play music" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 18V6l10-2v12"></path>
            <circle cx="6.5" cy="18" r="2.5"></circle>
            <circle cx="16.5" cy="16" r="2.5"></circle>
            <path d="M3 3l18 18" class="fc-slash"></path>
          </svg>
        </button>
        <button type="button" class="fc-btn" id="fc-menu-btn" aria-label="Open menu" aria-expanded="false">
          <svg viewBox="0 0 24 24" aria-hidden="true" id="fc-menu-svg">
            <path class="fc-l1" d="M4 7h16"></path>
            <path class="fc-l2" d="M4 12h16"></path>
            <path class="fc-l3" d="M4 17h16"></path>
          </svg>
        </button>
      </div>`;

    const box = document.getElementById("fc-box");
    const panel = document.getElementById("fc-panel");
    const musicBtn = document.getElementById("fc-music-btn");
    const menuBtn = document.getElementById("fc-menu-btn");
    const menuSvg = document.getElementById("fc-menu-svg");
    const navItems = [...panel.querySelectorAll(".fc-item")];

    let menuOpen = false;
    let userToggledMusic = false;

    const setMenu = (open) => {
      menuOpen = open;
      panel.classList.toggle("open", open);
      panel.setAttribute("aria-hidden", String(!open));
      menuBtn.classList.toggle("on", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menuSvg.classList.toggle("fc-x-on", open);
      navItems.forEach((b) => (b.tabIndex = open ? 0 : -1));
    };

    const setMusicUI = (playing) => {
      musicBtn.classList.toggle("on", playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
      musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
      musicBtn.innerHTML = playing
        ? `<span class="fc-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`
        : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"></path><circle cx="6.5" cy="18" r="2.5"></circle><circle cx="16.5" cy="16" r="2.5"></circle><path d="M3 3l18 18" class="fc-slash"></path></svg>`;
    };

    if (audio) {
      audio.addEventListener("play", () => setMusicUI(true));
      audio.addEventListener("pause", () => setMusicUI(false));
      musicBtn.addEventListener("click", () => {
        userToggledMusic = true;
        if (audio.paused) audio.play().catch(() => setMusicUI(false));
        else audio.pause();
      });

      if (D.autoPlayOnInteract) {
        const events = ["pointerdown", "keydown", "touchend"];
        const remove = () => events.forEach((ev) => window.removeEventListener(ev, tryPlay));
        const tryPlay = (e) => {
          if (userToggledMusic || !D.musicUrl) return remove();
          if (box.contains(e.target)) return;
          audio.play().then(remove).catch(() => {});
        };
        events.forEach((ev) => window.addEventListener(ev, tryPlay, { passive: true }));
      }
    }

    menuBtn.addEventListener("click", () => setMenu(!menuOpen));
    navItems.forEach((b) => {
      b.addEventListener("click", () => {
        const target = document.getElementById(b.dataset.target);
        setMenu(false);
        if (!target) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOpen) setMenu(false);
    });
    window.addEventListener("pointerdown", (e) => {
      if (menuOpen && !box.contains(e.target)) setMenu(false);
    });

    let raf = 0;
    const highlightActive = () => {
      raf = 0;
      const line = 0.4 * window.innerHeight;
      let best = null;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && (!best || top > best.top)) best = { id: it.id, top };
      }
      const activeId = best ? best.id : items[0]?.id;
      navItems.forEach((b) => b.classList.toggle("on", b.dataset.target === activeId));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(highlightActive);
    };
    highlightActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  renderCard();
  initScrollParallax();
  initFlipCard();
  initRollingScrolls();
  initSectionObservers();
  initSaveTheDate();
  initGallery();
  initRSVP();
  initFloatingControls();
  initRopeGate();
})();
