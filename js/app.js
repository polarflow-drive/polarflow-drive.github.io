/*
 * PolarFlow — Stream 2 Academic Project Page Controller (RAD · VGGT · HUGSIM Style)
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const NAV_SECTIONS = ["abstract", "framework", "benchmarks", "closed-loop", "qualitative", "bibtex"];

  const TOOLTIPS = {
    NC: "No at-fault Collisions",
    DAC: "Drivable Area Compliance",
    DDC: "Driving Direction Compliance",
    TLC: "Traffic Light Compliance",
    EP: "Ego Progress",
    TTC: "Time To Collision",
    "Comf.": "Comfort",
    LK: "Lane Keeping",
    HC: "History Comfort",
    EC: "Extended Comfort",
    PDMS: "Predictive Driver Model Score (v1)",
    EPDMS: "Extended PDMS (v2)",
    FT: "Fine-tuned on nuScenes",
    "H-E": "HUGSIM Easy HD-Score",
    "H-M": "HUGSIM Medium HD-Score",
    "H-H": "HUGSIM Hard HD-Score",
    "H-X": "HUGSIM Extreme HD-Score",
    "HD Avg↑": "Mean HD-Score across 345 HUGSIM scenes",
    "Score_R↑": "WorldEngine Reactive Score",
    "SR_R%↑": "WorldEngine Reactive Success Rate (%)",
    "Score_NR↑": "WorldEngine Non-Reactive Score",
    "SR_NR%↑": "WorldEngine Non-Reactive Success Rate (%)"
  };

  const TABLE_CAPTIONS = {
    navsimV1: "Table 1 (v1): Single-plan and multi-plan results on NAVSIM v1 navtest (12,146 scenes). C: camera, L: LiDAR. Bold and underlined mark the best and second-best PDMS within each group.",
    navsimV2: "Table 1 (v2): Single-stage NAVSIM v2 EPDMS on navtest (12,146 scenes). C: camera, L: LiDAR. Bold and underlined mark the best and second-best EPDMS within each group.",
    nuscenes: "Table 2: Zero-shot open-loop planning on nuScenes (4,519 samples across 150 scenes). Both PolarFlow rows use NAVSIM-trained SFT checkpoints without adaptation.",
    closedLoop: "Table 3: Zero-shot closed-loop evaluation on HUGSIM (345 scenes, 4 Hz tracker; DrivoR† HUGSIM scores quoted from its report) and WorldEngine (288 scenes, R / NR traffic)."
  };

  const state = {
    benchTab: "navsimV1",
    clSim: "hugsim",
    clFilter: "all",
    demoIdx: 0
  };

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------
     Authors, External Links & BibTeX
  ------------------------------------------------------------------ */
  function hydrateAuthorsAndLinks() {
    const aEl = document.getElementById("hero-authors");
    if (aEl && Array.isArray(CFG.authors)) {
      aEl.innerHTML = CFG.authors
        .map((a) => `<span class="author-block">${escapeHtml(a.name)}${a.marks && a.marks.length ? `<sup>${escapeHtml(a.marks.join(","))}</sup>` : ""}</span>`)
        .join("");
    }

    if (CFG.links && CFG.links.paper && CFG.links.paper.trim()) {
      const paperUrl = CFG.links.paper.trim();
      ["action-paper", "footer-paper"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.href = paperUrl;
      });
    }
    const wireOptionalBtn = (id, url, isSoon) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (url && url.trim()) {
        el.href = url.trim();
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.hidden = false;
        const soonEl = el.querySelector(".btn-soon");
        if (soonEl) soonEl.hidden = !isSoon;
      } else {
        el.hidden = true;
      }
    };
    wireOptionalBtn("action-code", CFG.links && CFG.links.code, Boolean(CFG.links && CFG.links.codeSoon));
    wireOptionalBtn("action-hf", CFG.links && CFG.links.huggingface, Boolean(CFG.links && CFG.links.huggingfaceSoon));

    const bibEl = document.getElementById("bibtex-code");
    if (bibEl) bibEl.textContent = CFG.bibtex.trim();
  }

  /* ------------------------------------------------------------------
     Pure LaTeX Booktabs Table Renderer
  ------------------------------------------------------------------ */
  function renderBooktabs(tableEl, spec) {
    if (!tableEl || !spec) return;
    const totalCols = spec.columns.length + 1;

    let superHeaderRow = "";
    if (Array.isArray(spec.columnGroups) && spec.columnGroups.length) {
      const cells = spec.columnGroups
        .map((cg) => {
          const lbl = typeof cg.label === "object" && cg.label !== null ? cg.label.en : (cg.label || "");
          const hasRule = Boolean(lbl && lbl.trim());
          return `<th colspan="${cg.span || 1}" class="${hasRule ? "has-cmidrule" : ""}">${escapeHtml(lbl)}</th>`;
        })
        .join("");
      superHeaderRow = `<tr class="super-head"><th></th>${cells}</tr>`;
    }

    const thead = `
      <thead>
        ${superHeaderRow}
        <tr class="col-head">
          <th>Method</th>
          ${spec.columns
            .map((c) => {
              const cls = c.align === "left" ? "is-left" : c.align === "center" ? "is-center" : "";
              const tip = TOOLTIPS[c.label];
              const lbl = tip ? `<abbr title="${escapeHtml(tip)}">${escapeHtml(c.label)}</abbr>` : escapeHtml(c.label);
              return `<th class="${cls}">${lbl}</th>`;
            })
            .join("")}
        </tr>
      </thead>`;

    const bodyRows = [];
    for (const group of spec.groups) {
      if (group.label) {
        const gLabel = typeof group.label === "object" ? group.label.en : group.label;
        bodyRows.push(`<tr class="group-divider"><td colspan="${totalCols}">${escapeHtml(gLabel)}</td></tr>`);
      }

      const rankMap = {};
      if (group.rank) {
        spec.columns.forEach((c) => {
          if (typeof c.digits !== "number") return;
          if (spec.rankPrimaryOnly && !c.isPrimary) return;
          if (c.noRank) return;
          const nums = group.rows
            .map((r) => r[c.key])
            .filter((v) => typeof v === "number" && !Number.isNaN(v));
          const uniq = Array.from(new Set(nums)).sort((a, b) => (c.lower ? a - b : b - a));
          rankMap[c.key] = { best: uniq[0], second: uniq[1] };
        });
      }

      for (const r of group.rows) {
        const tds = spec.columns
          .map((c) => {
            const v = r[c.key];
            if (typeof c.digits !== "number") {
              const alignCls = c.align === "left" ? "is-left" : c.align === "center" ? "is-center" : "";
              return `<td class="${alignCls}">${escapeHtml(v ?? "—")}</td>`;
            }
            if (v === null || v === undefined) return `<td>—</td>`;
            const classes = [];
            if (c.isPrimary) classes.push("is-primary");
            const rm = rankMap[c.key];
            if (rm) {
              if (Math.abs(v - rm.best) < 1e-6) classes.push("is-best");
              else if (rm.second !== undefined && Math.abs(v - rm.second) < 1e-6) classes.push("is-second");
            }
            return `<td class="${classes.join(" ")}">${v.toFixed(c.digits)}</td>`;
          })
          .join("");
        bodyRows.push(`<tr class="${escapeHtml(r.rowClass || "")}"><td>${escapeHtml(r.name)}</td>${tds}</tr>`);
      }
    }

    tableEl.innerHTML = thead + `<tbody>${bodyRows.join("")}</tbody>`;
  }

  function renderBenchTab() {
    const spec = CFG.tables[state.benchTab] || CFG.tables.navsimV1;
    document.querySelectorAll("[data-bench-tab]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.benchTab === state.benchTab));
    });
    renderBooktabs(document.getElementById("bench-table"), spec);
    const capEl = document.getElementById("bench-caption");
    if (capEl) capEl.textContent = TABLE_CAPTIONS[state.benchTab] || "";
  }

  /* ------------------------------------------------------------------
     Closed-Loop Driving Showcase (VGGT Filmstrip + RAD Showcase Box)
  ------------------------------------------------------------------ */
  function getSimCatalog() {
    return CFG.closedLoopDemos[state.clSim] || CFG.closedLoopDemos.hugsim;
  }

  function clipMatchesFilter(clip, fk) {
    if (fk === "all") return true;
    return Array.isArray(clip.groups) ? clip.groups.includes(fk) : clip.group === fk;
  }

  function getClipPlace(clip) {
    if (clip.group) return clip.group;
    if (Array.isArray(clip.groups)) {
      const city = clip.groups.find((g) => g !== "Long");
      return city || clip.groups[0] || "";
    }
    return "";
  }

  function getFilteredEntries() {
    const clips = getSimCatalog().clips;
    const entries = clips.map((clip, canonicalIdx) => ({ clip, canonicalIdx }));
    if (state.clFilter === "all") return entries;
    return entries.filter((e) => clipMatchesFilter(e.clip, state.clFilter));
  }

  function renderFilterBar() {
    const el = document.getElementById("cl-filter-bar");
    if (!el) return;
    const cat = getSimCatalog();
    const filters = (cat.filters || ["all"]).filter((f) => f !== "Long");
    el.innerHTML = filters
      .map((fk) => {
        const label = fk === "all" ? "All" : fk;
        return `<button class="filter-chip" type="button" data-cl-filter="${escapeHtml(fk)}" aria-pressed="${fk === state.clFilter}">${escapeHtml(label)}</button>`;
      })
      .join("");

    el.querySelectorAll("[data-cl-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.clFilter = btn.dataset.clFilter || "all";
        renderFilterBar();
        const filtered = getFilteredEntries();
        const stillVisible = filtered.some((e) => e.canonicalIdx === state.demoIdx);
        renderDemoThumbs();
        if (!stillVisible && filtered.length) {
          selectDemo(filtered[0].canonicalIdx, true);
        }
      });
    });
  }

  function renderDemoThumbs() {
    const el = document.getElementById("demo-thumbs");
    if (!el) return;
    const filtered = getFilteredEntries();
    el.innerHTML = filtered
      .map(({ clip, canonicalIdx }) => {
        const title = typeof clip.title === "object" ? clip.title.en : clip.title;
        const place = getClipPlace(clip);
        return `
          <button class="thumb-item" type="button" role="listitem" data-demo-idx="${canonicalIdx}" aria-pressed="${canonicalIdx === state.demoIdx}">
            <div class="thumb-frame">
              <img src="${escapeHtml(clip.thumb || clip.poster)}" alt="${escapeHtml(title)}" decoding="async">
            </div>
            <span class="thumb-caption">${escapeHtml(title)}</span>
            <span class="thumb-sub">${escapeHtml(place)}</span>
          </button>`;
      })
      .join("");

    el.querySelectorAll("[data-demo-idx]").forEach((btn) => {
      btn.addEventListener("click", () => selectDemo(parseInt(btn.dataset.demoIdx, 10), true));
    });
  }

  function selectDemo(idx, autoplay) {
    const clips = getSimCatalog().clips;
    state.demoIdx = (idx + clips.length) % clips.length;
    const demo = clips[state.demoIdx];

    document.querySelectorAll("[data-cl-sim]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.clSim === state.clSim));
    });
    document.querySelectorAll("[data-demo-idx]").forEach((b) => {
      const isSelected = parseInt(b.dataset.demoIdx, 10) === state.demoIdx;
      b.setAttribute("aria-pressed", String(isSelected));
      if (isSelected && autoplay) {
        b.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
      }
    });

    const title = typeof demo.title === "object" ? demo.title.en : demo.title;
    const place = getClipPlace(demo);
    const rawCaption = typeof demo.caption === "object" ? demo.caption.en : demo.caption;
    const cleanCaption = rawCaption.replace(/\s*\(source[^)]*\)/gi, "");

    const titleEl = document.getElementById("demo-title");
    const descEl = document.getElementById("demo-desc");
    if (titleEl) titleEl.textContent = place ? `${title} (${place})` : title;
    if (descEl) descEl.textContent = cleanCaption;

    const vid = document.getElementById("demo-video");
    if (vid) {
      vid.pause();
      vid.poster = demo.poster;
      if (vid.dataset.activeSrc !== demo.videoSrc) {
        vid.dataset.activeSrc = demo.videoSrc;
        vid.src = demo.videoSrc;
        vid.onloadedmetadata = () => {
          if (autoplay) vid.play().catch(() => {});
        };
        vid.load();
      } else {
        vid.currentTime = 0;
        if (autoplay) vid.play().catch(() => {});
      }
    }
  }

  function setClSim(simId, autoplay) {
    state.clSim = CFG.closedLoopDemos[simId] ? simId : "hugsim";
    state.clFilter = "all";
    state.demoIdx = 0;
    renderFilterBar();
    renderDemoThumbs();
    selectDemo(0, autoplay);
  }

  /* ------------------------------------------------------------------
     Scroll-Spy & Lightbox
  ------------------------------------------------------------------ */
  function updateActiveNav() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
    const threshold = 130;
    let current = atBottom ? NAV_SECTIONS[NAV_SECTIONS.length - 1] : "";
    if (!atBottom) {
      for (const id of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
    }
    document.querySelectorAll("[data-nav-section]").forEach((link) => {
      if (link.dataset.navSection === current) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function initEvents() {
    window.addEventListener("scroll", () => window.requestAnimationFrame(updateActiveNav), { passive: true });

    document.querySelectorAll("[data-bench-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.benchTab = btn.dataset.benchTab;
        renderBenchTab();
      });
    });

    document.querySelectorAll("[data-cl-sim]").forEach((btn) => {
      btn.addEventListener("click", () => setClSim(btn.dataset.clSim, true));
    });

    const strip = document.getElementById("demo-thumbs");
    const prevBtn = document.getElementById("strip-prev");
    const nextBtn = document.getElementById("strip-next");
    if (strip && prevBtn) {
      prevBtn.addEventListener("click", () => strip.scrollBy({ left: -480, behavior: "smooth" }));
    }
    if (strip && nextBtn) {
      nextBtn.addEventListener("click", () => strip.scrollBy({ left: 480, behavior: "smooth" }));
    }

    document.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomCaption || ""));
    });

    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightbox-close");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lb) lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

    const copyBtn = document.getElementById("copy-bib-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(CFG.bibtex.trim());
          copyBtn.textContent = "Copied";
          setTimeout(() => { copyBtn.textContent = "Copy BibTeX"; }, 1800);
        } catch (_) {
          copyBtn.textContent = "Select text below";
          setTimeout(() => { copyBtn.textContent = "Copy BibTeX"; }, 2000);
        }
      });
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    hydrateAuthorsAndLinks();
    initEvents();
    renderBenchTab();
    setClSim("hugsim", false);
    updateActiveNav();
  });
})();
