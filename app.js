"use strict";

(function () {
  const LOCALES = window.APP_LOCALES;
  if (!LOCALES) return;

  // --- Application State ---
  let currentLang = "zh";
  let activeView = "step-entry";
  let isSharedView = false;

  const lpcAnswers = [null, null, null, null, null];

  const fiedlerState = {
    style: "task", // "task" | "rel"
    score: null,
    rel: "poor",   // "good" | "poor"
    str: "high",   // "high" | "low"
    pow: "strong"  // "strong" | "weak"
  };

  const sltState = {
    ability: false,
    willing: false,
    stage: "R1"
  };

  const OCTANT_COORDS = {
    good_high_strong: { num: "I", zoneKey: "fav", x: 104, taskY: 60, relY: 176 },
    good_high_weak:   { num: "II", zoneKey: "fav", x: 182, taskY: 60, relY: 172 },
    good_low_strong:  { num: "III", zoneKey: "fav", x: 260, taskY: 72, relY: 162 },
    good_low_weak:    { num: "IV", zoneKey: "mod", x: 338, taskY: 168, relY: 66 },
    poor_high_strong: { num: "V", zoneKey: "mod", x: 416, taskY: 172, relY: 56 },
    poor_high_weak:   { num: "VI", zoneKey: "mod", x: 494, taskY: 176, relY: 72 },
    poor_low_strong:  { num: "VII", zoneKey: "unfav", x: 572, taskY: 76, relY: 176 },
    poor_low_weak:    { num: "VIII", zoneKey: "unfav", x: 650, taskY: 65, relY: 182 }
  };

  const SLT_COORDS = {
    R1: { num: 1, cx: 555, cy: 205, ability: false, willing: false },
    R2: { num: 2, cx: 520, cy: 85,  ability: false, willing: true },
    R3: { num: 3, cx: 230, cy: 85,  ability: true,  willing: false },
    R4: { num: 4, cx: 195, cy: 205, ability: true,  willing: true }
  };

  let toastTimer = null;

  // --- Safe DOM Helpers (Zero innerHTML) ---
  function byId(id) {
    return document.getElementById(id);
  }

  function clearChildren(el) {
    while (el.firstChild) {
      el.removeChild(el.firstChild);
    }
  }

  function renderStructuredList(ulEl, items) {
    clearChildren(ulEl);
    items.forEach((item) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = item.strong;
      li.appendChild(strong);
      li.appendChild(document.createTextNode(item.text));
      ulEl.appendChild(li);
    });
  }

  function showToast(msg) {
    const el = byId("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function announceSR(msg) {
    const el = byId("sr-announcer");
    el.textContent = "";
    window.requestAnimationFrame(() => {
      el.textContent = msg;
    });
  }

  // --- i18n Engine ---
  function t() {
    return LOCALES[currentLang];
  }

  function applyLanguage(lang, shouldSyncHash) {
    currentLang = lang === "en" ? "en" : "zh";
    const dict = t();

    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;

    const btnZh = byId("btn-lang-zh");
    const btnEn = byId("btn-lang-en");
    btnZh.classList.toggle("active", currentLang === "zh");
    btnEn.classList.toggle("active", currentLang === "en");
    btnZh.setAttribute("aria-pressed", String(currentLang === "zh"));
    btnEn.setAttribute("aria-pressed", String(currentLang === "en"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (typeof dict[key] === "string") {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    renderStructuredList(byId("fallback-list"), dict.fallbackItems);
    renderStructuredList(byId("scope-limits-list"), dict.scopeLimits);
    renderScopeTable(dict.scopeTable);
    renderLPC();

    if (activeView === "step-fiedler-result") {
      updateFiedlerHeading();
      updateFiedlerVisuals(false);
      if (shouldSyncHash) syncHash("fiedler");
    } else if (activeView === "step-slt-result") {
      updateSLTStage(sltState.stage, false);
      if (shouldSyncHash) syncHash("slt");
    }
  }

  function renderScopeTable(rows) {
    const tbody = byId("scope-table-body");
    clearChildren(tbody);
    rows.forEach((cols) => {
      const tr = document.createElement("tr");
      cols.forEach((cellText, idx) => {
        const td = document.createElement("td");
        if (idx === 0) {
          const strong = document.createElement("strong");
          strong.textContent = cellText;
          td.appendChild(strong);
        } else {
          td.textContent = cellText;
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  // --- Safe DOM LPC Builder (Preserves answers & keyboard focus across language switches) ---
  function renderLPC() {
    const activeEl = document.activeElement;
    const activeName = activeEl && activeEl.type === "radio" ? activeEl.name : null;
    const activeValue = activeEl && activeEl.type === "radio" ? activeEl.value : null;
    let inputToRefocus = null;

    const container = byId("lpc-questions");
    clearChildren(container);
    const items = t().lpcItems;

    items.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "q-item";
      row.id = `lpc-row-${idx}`;

      const scale = document.createElement("div");
      scale.className = "lpc-scale";

      const leftSpan = document.createElement("span");
      leftSpan.className = "lpc-end";
      leftSpan.textContent = item.left;

      const radioGroup = document.createElement("div");
      radioGroup.className = "radio-group";
      radioGroup.setAttribute("role", "radiogroup");
      radioGroup.setAttribute("aria-label", item.aria);

      for (let v = 1; v <= 8; v++) {
        const label = document.createElement("label");
        label.className = "radio-pill";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `lpc_${idx}`;
        input.value = String(v);
        if (lpcAnswers[idx] === v) {
          input.checked = true;
        }
        if (activeName === input.name && activeValue === input.value) {
          inputToRefocus = input;
        }
        input.addEventListener("change", () => {
          lpcAnswers[idx] = v;
          row.classList.remove("missing");
          byId("lpc-error").classList.add("hidden");
        });

        const pillText = document.createElement("span");
        pillText.textContent = String(v);

        label.appendChild(input);
        label.appendChild(pillText);
        radioGroup.appendChild(label);
      }

      const rightSpan = document.createElement("span");
      rightSpan.className = "lpc-end right";
      rightSpan.textContent = item.right;

      scale.appendChild(leftSpan);
      scale.appendChild(radioGroup);
      scale.appendChild(rightSpan);
      row.appendChild(scale);
      container.appendChild(row);
    });

    if (inputToRefocus) {
      inputToRefocus.focus();
    }
  }

  // --- Navigation & Focus Management ---
  const ALL_SECTIONS = [
    "step-entry",
    "step-fiedler-quiz",
    "step-fiedler-result",
    "step-slt-quiz",
    "step-slt-result"
  ];

  function showSection(sectionId, instantScroll) {
    activeView = sectionId;
    ALL_SECTIONS.forEach((id) => {
      byId(id).classList.toggle("hidden", id !== sectionId);
    });

    const h2 = document.querySelector(`#${sectionId} h2`);
    if (h2) {
      h2.setAttribute("tabindex", "-1");
      h2.focus({ preventScroll: true });
    }
    if (instantScroll) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function updateSharedBanners() {
    byId("fiedler-shared-banner").classList.toggle("hidden", !isSharedView);
    byId("slt-shared-banner").classList.toggle("hidden", !isSharedView);
  }

  function resetAll() {
    isSharedView = false;
    updateSharedBanners();
    history.replaceState(null, "", window.location.pathname);
    showSection("step-entry", false);
  }

  function syncFiedlerQuizUI() {
    byId("init-rel-good").classList.toggle("active", fiedlerState.rel === "good");
    byId("init-rel-poor").classList.toggle("active", fiedlerState.rel === "poor");
    byId("init-str-high").classList.toggle("active", fiedlerState.str === "high");
    byId("init-str-low").classList.toggle("active", fiedlerState.str === "low");
    byId("init-pow-strong").classList.toggle("active", fiedlerState.pow === "strong");
    byId("init-pow-weak").classList.toggle("active", fiedlerState.pow === "weak");
  }

  function startFiedler() {
    isSharedView = false;
    updateSharedBanners();
    syncFiedlerQuizUI();
    showSection("step-fiedler-quiz", false);
  }

  function syncSLTQuizUI() {
    byId("slt-ab-no").classList.toggle("active", !sltState.ability);
    byId("slt-ab-yes").classList.toggle("active", sltState.ability);
    byId("slt-wi-no").classList.toggle("active", !sltState.willing);
    byId("slt-wi-yes").classList.toggle("active", sltState.willing);
  }

  function startSLT() {
    isSharedView = false;
    updateSharedBanners();
    syncSLTQuizUI();
    showSection("step-slt-quiz", false);
  }

  // --- Fiedler Logic ---
  function setInitFiedler(key, val) {
    fiedlerState[key] = val;
    syncFiedlerQuizUI();
  }

  function loadDemoFiedler() {
    const demoVals = [3, 4, 3, 4, 4]; // Total = 18 (Task-Oriented)
    demoVals.forEach((v, i) => {
      lpcAnswers[i] = v;
    });
    renderLPC();
    byId("lpc-error").classList.add("hidden");
    fiedlerState.rel = "poor";
    fiedlerState.str = "high";
    fiedlerState.pow = "strong";
    syncFiedlerQuizUI();
    showToast(t().toastDemoLoaded);
  }

  function updateFiedlerHeading() {
    const s = t().fiedlerStyles;
    const suffix = fiedlerState.score !== null ? s.scoreSuffix(fiedlerState.score) : s.noScoreSuffix;
    if (fiedlerState.style === "task") {
      byId("fiedler-style-title").textContent = s.taskTitle + suffix;
      byId("fiedler-style-desc").textContent = s.taskDesc;
    } else {
      byId("fiedler-style-title").textContent = s.relTitle + suffix;
      byId("fiedler-style-desc").textContent = s.relDesc;
    }
  }

  function submitFiedler() {
    let missingCount = 0;
    let total = 0;

    for (let i = 0; i < lpcAnswers.length; i++) {
      const row = byId(`lpc-row-${i}`);
      if (lpcAnswers[i] === null) {
        row.classList.add("missing");
        missingCount++;
      } else {
        row.classList.remove("missing");
        total += lpcAnswers[i];
      }
    }

    if (missingCount > 0) {
      const errEl = byId("lpc-error");
      errEl.classList.remove("hidden");
      errEl.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    isSharedView = false;
    updateSharedBanners();
    fiedlerState.score = total;
    fiedlerState.style = total <= 22 ? "task" : "rel";
    renderFiedlerResultPage(false);
    syncHash("fiedler");
  }

  function renderFiedlerResultPage(instantScroll) {
    updateFiedlerHeading();
    showSection("step-fiedler-result", instantScroll);
    updateFiedlerVisuals(false);
  }

  function toggleSim(key, val) {
    fiedlerState[key] = val;
    updateFiedlerVisuals(true);
    syncHash("fiedler");
  }

  function updateFiedlerVisuals(shouldAnnounce) {
    ["good", "poor"].forEach((v) => byId(`sw-rel-${v}`).classList.toggle("active", fiedlerState.rel === v));
    ["high", "low"].forEach((v) => byId(`sw-str-${v}`).classList.toggle("active", fiedlerState.str === v));
    ["strong", "weak"].forEach((v) => byId(`sw-pow-${v}`).classList.toggle("active", fiedlerState.pow === v));

    const dict = t();
    const key = `${fiedlerState.rel}_${fiedlerState.str}_${fiedlerState.pow}`;
    const info = OCTANT_COORDS[key];
    const zoneLabel = dict.zones[info.zoneKey];
    const targetY = fiedlerState.style === "task" ? info.taskY : info.relY;

    const dot = byId("fiedler-dot");
    const halo = byId("fiedler-halo");
    dot.setAttribute("cx", String(info.x));
    dot.setAttribute("cy", String(targetY));
    halo.setAttribute("cx", String(info.x));
    halo.setAttribute("cy", String(targetY));

    const isOptimal =
      (fiedlerState.style === "task" && (info.zoneKey === "fav" || info.zoneKey === "unfav")) ||
      (fiedlerState.style === "rel" && info.zoneKey === "mod");

    byId("fiedler-impact-banner").classList.toggle("moderate", !isOptimal);
    byId("fiedler-example-box").textContent = dict.octantExamples[key];

    if (isOptimal) {
      byId("fiedler-octant-headline").textContent = dict.fiedlerBanner.optTitle(info.num, zoneLabel);
      byId("fiedler-octant-advice").textContent =
        fiedlerState.style === "task" ? dict.fiedlerBanner.optTask : dict.fiedlerBanner.optRel;
    } else {
      byId("fiedler-octant-headline").textContent = dict.fiedlerBanner.modTitle(info.num, zoneLabel);
      byId("fiedler-octant-advice").textContent =
        fiedlerState.style === "task" ? dict.fiedlerBanner.modTask : dict.fiedlerBanner.modRel;
    }

    let pb;
    if (fiedlerState.rel === "poor") {
      pb = dict.fiedlerPlaybooks.poorRel;
    } else if (fiedlerState.str === "low" || fiedlerState.pow === "weak") {
      pb = dict.fiedlerPlaybooks.lowStrOrPow;
    } else {
      pb = dict.fiedlerPlaybooks.optimal;
    }
    byId("fiedler-playbook-tag").textContent = pb.tag;
    byId("fiedler-playbook-title").textContent = pb.title;
    renderStructuredList(byId("fiedler-playbook-list"), pb.items);

    if (shouldAnnounce) {
      announceSR(dict.fiedlerBanner.srAnnounce(info.num, zoneLabel, isOptimal));
    }
  }

  // --- SLT Logic ---
  function setInitSLT(key, val) {
    sltState[key] = val;
    syncSLTQuizUI();
  }

  function submitSLT() {
    let stage = "R1";
    if (!sltState.ability && !sltState.willing) stage = "R1";
    else if (!sltState.ability && sltState.willing) stage = "R2";
    else if (sltState.ability && !sltState.willing) stage = "R3";
    else stage = "R4";

    isSharedView = false;
    updateSharedBanners();
    showSection("step-slt-result", false);
    updateSLTStage(stage, false);
    syncHash("slt");
  }

  function updateSLTStage(stage, shouldAnnounce) {
    const validStage = SLT_COORDS[stage] ? stage : "R1";
    const coords = SLT_COORDS[validStage];

    sltState.stage = validStage;
    sltState.ability = coords.ability;
    sltState.willing = coords.willing;

    const dict = t();
    const data = dict.sltStages[validStage];

    ["R1", "R2", "R3", "R4"].forEach((s) => {
      const rect = byId(`quad-${s}`);
      const btn = byId(`btn-stage-${s}`);
      const isAct = s === validStage;
      rect.setAttribute("fill", isAct ? "#dbeafe" : "#f1f5f9");
      rect.setAttribute("stroke", isAct ? "#1e40af" : "#cbd5e1");
      rect.setAttribute("stroke-width", isAct ? "3.5" : "2");
      btn.classList.toggle("active", isAct);
    });

    byId("slt-slider").value = String(coords.num);
    byId("slt-slider-label").textContent = dict.sliderLabel(validStage, data.styleCode);

    const dot = byId("slt-dot");
    dot.setAttribute("cx", String(coords.cx));
    dot.setAttribute("cy", String(coords.cy));

    byId("slt-headline").textContent = data.headline;
    byId("slt-subdesc").textContent = data.subdesc;
    byId("slt-action-title").textContent = data.actionTitle;
    byId("slt-action-desc").textContent = data.actionDesc;
    byId("slt-example-box").textContent = data.example;
    byId("slt-playbook-tag").textContent = data.pbTag;
    byId("slt-playbook-title").textContent = data.pbTitle;
    renderStructuredList(byId("slt-playbook-list"), data.pbItems);

    if (shouldAnnounce) {
      announceSR(data.srAnnounce);
    }
  }

  // --- URL Hash Persistence & Clipboard Export ---
  function syncHash(mode) {
    let hash = "";
    if (mode === "fiedler") {
      const scorePart = fiedlerState.score !== null ? `&score=${fiedlerState.score}` : "";
      hash = `#fiedler?lang=${currentLang}&style=${fiedlerState.style}${scorePart}&rel=${fiedlerState.rel}&str=${fiedlerState.str}&pow=${fiedlerState.pow}`;
    } else if (mode === "slt") {
      hash = `#slt?lang=${currentLang}&stage=${sltState.stage}`;
    }
    if (hash) {
      history.replaceState(null, "", hash);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.className = "sr-only";
    ta.setAttribute("readonly", "");
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast(t().toastCopyFail);
    }
    document.body.removeChild(ta);
  }

  function writeClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function copySummary(mode) {
    const dict = t();
    let lines = [];
    if (mode === "fiedler") {
      lines = [
        dict.summaryHeaderFiedler,
        byId("fiedler-style-title").textContent,
        byId("fiedler-octant-headline").textContent,
        byId("fiedler-octant-advice").textContent,
        "👉 " + byId("fiedler-playbook-tag").textContent,
        dict.summaryFooter
      ];
    } else {
      lines = [
        dict.summaryHeaderSLT,
        byId("slt-headline").textContent,
        byId("slt-action-title").textContent,
        byId("slt-action-desc").textContent,
        "👉 " + byId("slt-playbook-tag").textContent,
        dict.summaryFooter
      ];
    }
    writeClipboard(lines.join("\n"), dict.toastSummaryCopied);
  }

  function copyShareLink(mode) {
    syncHash(mode);
    writeClipboard(window.location.href, t().toastLinkCopied);
  }

  // --- Unified Initial Language Detection (Priority 1: Hash -> Priority 2: Query String) ---
  function detectInitialLang() {
    const hash = window.location.hash;
    if (hash) {
      const qIndex = hash.indexOf("?");
      if (qIndex !== -1) {
        const hashParams = new URLSearchParams(hash.slice(qIndex + 1));
        const hashLang = hashParams.get("lang");
        if (hashLang === "en" || hashLang === "zh") {
          currentLang = hashLang;
          return;
        }
      }
    }
    const searchParams = new URLSearchParams(window.location.search);
    const qLang = searchParams.get("lang");
    if (qLang === "en" || qLang === "zh") {
      currentLang = qLang;
    }
  }

  // --- Strict Whitelist Hash Loader ---
  function loadFromHash() {
    const hash = window.location.hash;
    if (!hash) return;

    let sanitized = false;

    if (hash.startsWith("#fiedler?")) {
      const params = new URLSearchParams(hash.slice("#fiedler?".length));
      const style = params.get("style");
      const rel = params.get("rel");
      const str = params.get("str");
      const pow = params.get("pow");
      const scoreParam = params.get("score");
      const scoreRaw = parseInt(scoreParam, 10);

      if (style !== null && style !== "task" && style !== "rel") sanitized = true;
      if (rel !== null && rel !== "good" && rel !== "poor") sanitized = true;
      if (str !== null && str !== "high" && str !== "low") sanitized = true;
      if (pow !== null && pow !== "strong" && pow !== "weak") sanitized = true;
      if (scoreParam !== null && (Number.isNaN(scoreRaw) || scoreRaw < 5 || scoreRaw > 40)) sanitized = true;

      fiedlerState.style = style === "rel" ? "rel" : "task";
      fiedlerState.rel = rel === "good" ? "good" : "poor";
      fiedlerState.str = str === "low" ? "low" : "high";
      fiedlerState.pow = pow === "weak" ? "weak" : "strong";
      fiedlerState.score = !Number.isNaN(scoreRaw) && scoreRaw >= 5 && scoreRaw <= 40 ? scoreRaw : null;

      if (sanitized) {
        console.info("[LeadWell] Invalid URL parameters were sanitized.");
      }

      isSharedView = true;
      updateSharedBanners();
      renderFiedlerResultPage(true);
      syncHash("fiedler");
    } else if (hash.startsWith("#slt?")) {
      const params = new URLSearchParams(hash.slice("#slt?".length));
      const stage = params.get("stage");
      const validStage = SLT_COORDS[stage] ? stage : "R1";

      if (stage !== null && !SLT_COORDS[stage]) {
        sanitized = true;
        console.info("[LeadWell] Invalid URL parameters were sanitized.");
      }

      isSharedView = true;
      updateSharedBanners();
      showSection("step-slt-result", true);
      updateSLTStage(validStage, false);
      syncHash("slt");
    }
  }

  // --- Event Binding (Zero Inline Event Handlers) ---
  function bindEvents() {
    byId("btn-lang-zh").addEventListener("click", () => applyLanguage("zh", true));
    byId("btn-lang-en").addEventListener("click", () => applyLanguage("en", true));

    byId("btn-route-fiedler").addEventListener("click", startFiedler);
    byId("btn-route-slt").addEventListener("click", startSLT);

    // Fiedler Quiz
    byId("btn-demo-fiedler").addEventListener("click", loadDemoFiedler);
    byId("init-rel-good").addEventListener("click", () => setInitFiedler("rel", "good"));
    byId("init-rel-poor").addEventListener("click", () => setInitFiedler("rel", "poor"));
    byId("init-str-high").addEventListener("click", () => setInitFiedler("str", "high"));
    byId("init-str-low").addEventListener("click", () => setInitFiedler("str", "low"));
    byId("init-pow-strong").addEventListener("click", () => setInitFiedler("pow", "strong"));
    byId("init-pow-weak").addEventListener("click", () => setInitFiedler("pow", "weak"));
    byId("btn-submit-fiedler").addEventListener("click", submitFiedler);
    byId("btn-back-from-fq").addEventListener("click", resetAll);

    // Fiedler Simulator Result
    byId("sw-rel-good").addEventListener("click", () => toggleSim("rel", "good"));
    byId("sw-rel-poor").addEventListener("click", () => toggleSim("rel", "poor"));
    byId("sw-str-high").addEventListener("click", () => toggleSim("str", "high"));
    byId("sw-str-low").addEventListener("click", () => toggleSim("str", "low"));
    byId("sw-pow-strong").addEventListener("click", () => toggleSim("pow", "strong"));
    byId("sw-pow-weak").addEventListener("click", () => toggleSim("pow", "weak"));
    byId("btn-copy-fiedler-summary").addEventListener("click", () => copySummary("fiedler"));
    byId("btn-copy-fiedler-link").addEventListener("click", () => copyShareLink("fiedler"));
    byId("btn-back-from-fr").addEventListener("click", resetAll);
    byId("btn-switch-to-slt").addEventListener("click", startSLT);

    // SLT Quiz
    byId("slt-ab-no").addEventListener("click", () => setInitSLT("ability", false));
    byId("slt-ab-yes").addEventListener("click", () => setInitSLT("ability", true));
    byId("slt-wi-no").addEventListener("click", () => setInitSLT("willing", false));
    byId("slt-wi-yes").addEventListener("click", () => setInitSLT("willing", true));
    byId("btn-submit-slt").addEventListener("click", submitSLT);
    byId("btn-back-from-sq").addEventListener("click", resetAll);

    // SLT Simulator Result (input = visual only; change = single screen-reader announcement)
    byId("slt-slider").addEventListener("input", (e) => {
      updateSLTStage("R" + e.target.value, false);
      syncHash("slt");
    });
    byId("slt-slider").addEventListener("change", (e) => {
      updateSLTStage("R" + e.target.value, true);
      syncHash("slt");
    });
    ["R1", "R2", "R3", "R4"].forEach((stage) => {
      byId(`btn-stage-${stage}`).addEventListener("click", () => {
        updateSLTStage(stage, true);
        syncHash("slt");
      });
    });
    byId("btn-copy-slt-summary").addEventListener("click", () => copySummary("slt"));
    byId("btn-copy-slt-link").addEventListener("click", () => copyShareLink("slt"));
    byId("btn-back-from-sr").addEventListener("click", resetAll);
    byId("btn-switch-to-fiedler").addEventListener("click", startFiedler);
  }

  // --- Bootstrap (Single-pass language initialization) ---
  bindEvents();
  detectInitialLang();
  applyLanguage(currentLang, false);
  loadFromHash();
})();
