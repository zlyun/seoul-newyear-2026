(() => {
  const { CATEGORIES, VERIFIED_NOTICES, UNVERIFIED_CLOSED_HANNAM, DAY_META, DISTRICTS, PLACES, ROUTES, DAYS, DEPARTURE_BATCHES, SHOPPING_GUIDE, CHECKLIST } = window.SEOUL_DATA;

  const state = {
    day: "all",
    district: "seoul",
    category: "all",
    query: "",
    selectedId: null,
    activeShopTab: SHOPPING_GUIDE[0].id,
    mobileView: "map",
    itineraryDay: window.innerWidth <= 768 ? "1" : "all",
    noticesExpanded: false
  };

  let map;
  let routesLayer;
  let markersLayer;
  const markerById = new Map();

  const $ = (sel) => document.querySelector(sel);

  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`已复制韩文：${text}`),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`已复制韩文：${text}`);
    } catch {
      showToast(`请手动复制：${text}`);
    }
    document.body.removeChild(ta);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initMap() {
    map = L.map("seoul-map", {
      center: [37.552, 126.976],
      zoom: 12,
      zoomControl: true
    });

    const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    });

    const wikiFallback = L.tileLayer("https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    });

    let switched = false;
    osm.on("tileerror", () => {
      if (!switched) {
        switched = true;
        wikiFallback.addTo(map);
      }
    });

    osm.addTo(map);
    routesLayer = L.layerGroup().addTo(map);
    markersLayer = L.layerGroup().addTo(map);

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => map.invalidateSize()).observe($("#seoul-map"));
    } else {
      window.addEventListener("resize", () => map.invalidateSize());
    }
  }

  function getFilteredPlaces() {
    const q = state.query.trim().toLowerCase();
    return PLACES.filter((p) => {
      if (state.day !== "all" && !p.days.includes(state.day)) return false;
      if (state.category !== "all" && p.category !== state.category) return false;
      if (q) {
        const hay = `${p.name} ${p.en} ${p.kr} ${p.desc} ${p.time}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderFilterControls() {
    const dayWrap = $("#day-filters");
    DAY_META.forEach((d) => {
      const btn = document.createElement("button");
      btn.className = "chip-btn" + (state.day === d.id ? " active" : "");
      btn.dataset.day = d.id;
      btn.innerHTML = `<span class="cat-dot" style="background:${d.color}"></span>${d.label}`;
      btn.addEventListener("click", () => {
        state.day = d.id;
        updateToolbarActive();
        renderMapAndList(true);
      });
      dayWrap.appendChild(btn);
    });

    const distWrap = $("#district-filters");
    DISTRICTS.forEach((dist) => {
      const btn = document.createElement("button");
      btn.className = "chip-btn district" + (state.district === dist.id ? " active" : "");
      btn.dataset.district = dist.id;
      btn.textContent = dist.label;
      btn.addEventListener("click", () => {
        state.district = dist.id;
        updateToolbarActive();
        map.flyTo(dist.center, dist.zoom, { duration: 0.75 });
      });
      distWrap.appendChild(btn);
    });

    const catWrap = $("#category-filters");

    const allBtn = document.createElement("button");
    allBtn.className = "chip-btn active";
    allBtn.dataset.category = "all";
    allBtn.textContent = "全部品类";
    allBtn.addEventListener("click", () => {
      state.category = "all";
      updateToolbarActive();
      renderMapAndList(false);
    });
    catWrap.appendChild(allBtn);

    Object.entries(CATEGORIES).forEach(([key, meta]) => {
      const btn = document.createElement("button");
      btn.className = "chip-btn";
      btn.dataset.category = key;
      btn.innerHTML = `<span class="cat-dot" style="background:${meta.color}"></span>${meta.label}`;
      btn.addEventListener("click", () => {
        state.category = key;
        updateToolbarActive();
        renderMapAndList(false);
      });
      catWrap.appendChild(btn);
    });

    $("#place-search").addEventListener("input", (e) => {
      state.query = e.target.value;
      renderMapAndList(false);
    });

    $("#reset-filters-btn").addEventListener("click", () => {
      state.day = "all";
      state.district = "seoul";
      state.category = "all";
      state.query = "";
      state.selectedId = null;
      $("#place-search").value = "";
      updateToolbarActive();
      renderMapAndList(true);
    });
  }

  function updateToolbarActive() {
    document.querySelectorAll("#day-filters .chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.day === state.day);
    });
    document.querySelectorAll("#district-filters .chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.district === state.district);
    });
    document.querySelectorAll("#category-filters .chip-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === state.category);
    });
  }

  function makePinIcon(place) {
    const cat = CATEGORIES[place.category];
    const isHome = place.category === "home" && place.id === "verdi-stay";
    const cls = [
      isHome ? "home" : place.major ? "major" : "brand",
      place.approx ? "approx" : "",
      place.nydRisk ? "nyd-risk" : ""
    ]
      .filter(Boolean)
      .join(" ");
    const bg = isHome ? "#161b26" : place.approx ? "#6b7280" : cat.color;
    const text = place.seq || "•";
    const size = isHome ? 30 : place.major ? 28 : 20;

    return L.divIcon({
      className: "custom-pin-wrap",
      html: `<div class="pin-bubble ${cls}" style="background:${bg}">${escapeHtml(text)}</div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      popupAnchor: [0, -size / 2]
    });
  }

  function makePopupHtml(place) {
    const cat = CATEGORIES[place.category];
    const navQuery = encodeURIComponent(place.searchKr || place.kr);
    const navUrl = `https://map.naver.com/p/search/${navQuery}`;
    const dayText = place.days.map((d) => `Day ${d}`).join(" / ");
    const riskBadge = place.nydRisk ? `<span class="badge-risk">⚠️ 1/1 闭店风险</span>` : "";
    const approxBadge = place.approx ? `<span class="badge-approx">位置待核对</span>` : "";
    const approxTip = place.approx
      ? `<div style="margin:6px 0 8px;padding:5px 8px;border-radius:7px;background:#f3f4f6;color:#374151;font-size:0.75rem;">📍 灰色图钉仅街区大致定位，到了附近请用韩文名在 Naver Map 确认门牌。</div>`
      : "";
    return `
      <div class="popup-card">
        <div class="popup-kicker">
          <span class="badge-cat" style="background:${cat.color}">${escapeHtml(cat.label)}</span>
          <span class="badge-day">${escapeHtml(dayText)}</span>
          ${riskBadge}
          ${approxBadge}
        </div>
        <h4 class="popup-title">${escapeHtml(place.name)}</h4>
        <div class="popup-kr">${escapeHtml(place.en)} · <strong>${escapeHtml(place.kr)}</strong></div>
        <p class="popup-desc"><strong>${escapeHtml(place.time)}</strong><br/>${escapeHtml(place.desc)}</p>
        ${approxTip}
        <div class="popup-actions">
          <button type="button" class="popup-btn" data-copy="${escapeHtml(place.searchKr || place.kr)}">复制韩文名</button>
          <a class="popup-btn primary" href="${navUrl}" target="_blank" rel="noopener noreferrer">Naver Map ↗</a>
        </div>
      </div>
    `;
  }

  function renderMapAndList(fitView = false) {
    const items = getFilteredPlaces();
    routesLayer.clearLayers();
    markersLayer.clearLayers();
    markerById.clear();

    // Draw routes for visible day(s)
    const daysToDraw = state.day === "all" ? ["1", "2", "3", "4"] : [state.day];
    daysToDraw.forEach((dKey) => {
      const r = ROUTES[dKey];
      if (!r) return;
      L.polyline(r.points, {
        color: r.color,
        weight: state.day === "all" ? 2.6 : 4,
        opacity: state.day === "all" ? 0.58 : 0.85,
        dashArray: dKey === "1" || dKey === "4" ? "6 6" : null
      }).addTo(routesLayer);

      if (r.walkLoops) {
        r.walkLoops.forEach((loop) => {
          L.polyline(loop.points, {
            color: r.color,
            weight: 3,
            opacity: 0.9,
            dashArray: "3 5"
          })
            .bindTooltip(loop.label, { sticky: true })
            .addTo(routesLayer);
        });
      }
    });

    // Plot markers
    const latLngs = [];
    const popupMaxWidth = Math.min(280, Math.max(210, window.innerWidth - 72));
    const panPadTopLeft = window.innerWidth <= 768 ? L.point(16, 56) : L.point(24, 54);
    const panPadBottomRight = window.innerWidth <= 768 ? L.point(16, 48) : L.point(24, 24);
    items.forEach((p) => {
      const marker = L.marker([p.lat, p.lng], { icon: makePinIcon(p) });
      marker.bindPopup(() => makePopupHtml(p), {
        maxWidth: popupMaxWidth,
        autoPan: true,
        autoPanPaddingTopLeft: panPadTopLeft,
        autoPanPaddingBottomRight: panPadBottomRight
      });
      marker.on("click", () => {
        state.selectedId = p.id;
        highlightSidebarItem(p.id);
      });
      marker.addTo(markersLayer);
      markerById.set(p.id, marker);
      latLngs.push([p.lat, p.lng]);
    });

    // Render sidebar cards
    const listEl = $("#place-list");
    $("#visible-count").textContent = `当前显示 ${items.length} 个点位（共 ${PLACES.length} 个）`;
    listEl.innerHTML = "";

    if (!items.length) {
      listEl.innerHTML = `<div class="place-item"><div class="place-title">没有匹配的店铺或地点</div><div class="place-note">请尝试清空搜索词或切换筛选条件。</div></div>`;
    } else {
      items.forEach((p) => {
        const cat = CATEGORIES[p.category];
        const card = document.createElement("button");
        card.type = "button";
        card.className = "place-item" + (state.selectedId === p.id ? " selected" : "") + (p.nydRisk ? " nyd-risk" : "");
        card.dataset.id = p.id;
        card.innerHTML = `
          <div class="place-top">
            <div class="place-badges">
              ${p.seq ? `<span class="badge-seq" style="background:${p.approx ? "#6b7280" : cat.color}">${escapeHtml(p.seq)}</span>` : ""}
              <span class="badge-cat" style="background:${cat.color}">${escapeHtml(cat.short)}</span>
              ${p.nydRisk ? `<span class="badge-risk">⚠️ 1/1闭店风险</span>` : ""}
              ${p.approx ? `<span class="badge-approx">位置待核对</span>` : ""}
              <span class="badge-day">${escapeHtml(p.time)}</span>
            </div>
          </div>
          <div class="place-title">${escapeHtml(p.name)}</div>
          <div class="place-sub">${escapeHtml(p.kr)} · ${escapeHtml(p.en)}</div>
          <div class="place-note">${escapeHtml(p.desc)}</div>
        `;
        card.addEventListener("click", () => focusPlaceOnMap(p.id, false));
        listEl.appendChild(card);
      });
    }

    if (fitView && latLngs.length) {
      if (state.day === "all") {
        const seoulBounds = L.latLngBounds(latLngs);
        map.fitBounds(seoulBounds.pad(0.09), { maxZoom: 13 });
      } else {
        map.fitBounds(L.latLngBounds(latLngs).pad(0.14), { maxZoom: 15 });
      }
    }
  }

  function highlightSidebarItem(id) {
    document.querySelectorAll("#place-list .place-item").forEach((el) => {
      const match = el.dataset.id === id;
      el.classList.toggle("selected", match);
      if (match) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  function setMobileView(view) {
    state.mobileView = view;
    const grid = $("#map-grid");
    if (grid) grid.dataset.mobileView = view;
    document.querySelectorAll("#mobile-view-switch .view-switch-btn").forEach((b) => {
      const active = b.dataset.view === view;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (view === "map" && map) {
      setTimeout(() => map.invalidateSize(), 60);
    }
  }

  function focusPlaceOnMap(id, scrollToMap = true) {
    const place = PLACES.find((p) => p.id === id);
    if (!place) return;

    if (window.innerWidth <= 1024 && state.mobileView !== "map") {
      setMobileView("map");
    }

    if (!markerById.has(id)) {
      state.day = "all";
      state.category = "all";
      state.query = "";
      $("#place-search").value = "";
      updateToolbarActive();
      renderMapAndList(false);
    }

    state.selectedId = id;
    highlightSidebarItem(id);

    if (scrollToMap) {
      $("#map-section").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const zoomTarget = place.district === "seongsu" || place.district === "hannam" ? 16 : 15;
    const targetZoom = Math.max(map.getZoom(), zoomTarget);
    setTimeout(() => {
      let opened = false;
      const openTargetPopup = () => {
        if (opened) return;
        opened = true;
        const marker = markerById.get(id);
        if (marker) marker.openPopup();
      };
      map.once("moveend", openTargetPopup);
      map.flyTo([place.lat, place.lng], targetZoom, { duration: 0.45 });
      setTimeout(openTargetPopup, 620);
    }, 80);
  }

  function renderItineraryTabs() {
    const tabsEl = $("#itinerary-tabs");
    if (!tabsEl) return;
    const options = [
      { id: "all", label: "全部 4 天展开" },
      { id: "1", label: "Day 1 · 12/30 落地" },
      { id: "2", label: "Day 2 · 12/31 岛山+圣水+纛岛+明洞" },
      { id: "3", label: "Day 3 · 1/1 皮肤科+汉南" },
      { id: "4", label: "Day 4 · 1/2 返程" }
    ];
    tabsEl.innerHTML = options
      .map(
        (opt) => `
      <button type="button" class="chip-btn ${state.itineraryDay === opt.id ? "active" : ""}" data-itinerary-day="${escapeHtml(opt.id)}" role="tab" aria-selected="${state.itineraryDay === opt.id}">
        ${escapeHtml(opt.label)}
      </button>
    `
      )
      .join("");
  }

  function renderDayCards() {
    renderItineraryTabs();
    const container = $("#day-cards");
    const placeMap = new Map(PLACES.map((p) => [p.id, p]));
    const visibleDays = state.itineraryDay === "all" ? DAYS : DAYS.filter((d) => d.day === state.itineraryDay);

    container.innerHTML = visibleDays.map((dayObj) => {
      const slotsHtml = dayObj.slots
        .map((slot) => {
          const pills = (slot.placeIds || [])
            .map((pid) => {
              const p = placeMap.get(pid);
              if (!p) return "";
              const cat = CATEGORIES[p.category];
              const riskCls = p.nydRisk ? " nyd-risk" : "";
              const prefix = p.nydRisk ? "⚠️ " : "";
              return `<button type="button" class="brand-pill${riskCls}" data-focus-id="${escapeHtml(p.id)}"><span class="cat-dot" style="background:${p.approx ? "#6b7280" : cat.color}"></span>${prefix}${escapeHtml(p.name)}</button>`;
            })
            .join("");

          const dualHtml = slot.dualTrack
            ? `<div class="dual-track">${slot.dualTrack
                .map((t) => `<div class="track-box"><strong>${escapeHtml(t.who)}</strong><span>${escapeHtml(t.what)}</span></div>`)
                .join("")}</div>`
            : "";

          const inlineImg = slot.imageInline
            ? `<div style="margin:10px 0;border-radius:12px;overflow:hidden;border:1px solid var(--line);max-width:520px;"><img src="${escapeHtml(slot.imageInline)}" alt="${escapeHtml(slot.title)}" style="width:100%;display:block;"/></div>`
            : "";

          const warnHtml = slot.warn ? `<div class="callout-warn">${escapeHtml(slot.warn)}</div>` : "";
          const textHtml = slot.text ? `<p>${escapeHtml(slot.text)}</p>` : "";

          return `
            <div class="slot-item">
              <div>
                <div class="slot-time">${escapeHtml(slot.time)}</div>
                <div class="slot-transit">${escapeHtml(slot.transit)}</div>
              </div>
              <div class="slot-body">
                <h4>${escapeHtml(slot.title)}</h4>
                ${textHtml}
                ${dualHtml}
                ${inlineImg}
                ${warnHtml}
                <div class="brand-pills">${pills}</div>
              </div>
            </div>
          `;
        })
        .join("");

      return `
        <article class="day-card">
          <div class="day-hero">
            <div class="day-visual">
              <img src="${escapeHtml(dayObj.image)}" alt="${escapeHtml(dayObj.title)}" />
              <span class="day-date-badge">${escapeHtml(dayObj.dateLabel)}</span>
            </div>
            <div class="day-overview">
              <h3>${escapeHtml(dayObj.title)}</h3>
              <p class="day-logic">${escapeHtml(dayObj.logic)}</p>
              <div class="day-actions-row">
                <button type="button" class="btn-outline" data-focus-day="${escapeHtml(dayObj.day)}">在地图只看 Day ${escapeHtml(dayObj.day)} 路线 ↗</button>
              </div>
            </div>
          </div>
          <div class="timeline-list">${slotsHtml}</div>
        </article>
      `;
    }).join("");
  }

  function renderDepartureBoard() {
    $("#departure-board").innerHTML = DEPARTURE_BATCHES.map(
      (b) => `
      <article class="batch-card ${b.cls}">
        <div class="batch-head">
          <span class="batch-tag">${escapeHtml(b.badge)}</span>
          <span class="batch-time">${escapeHtml(b.flight)}</span>
        </div>
        <div><strong>${escapeHtml(b.leave)}</strong></div>
        <ul>${b.bullets.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>
        <button type="button" class="btn-outline" data-focus-id="${escapeHtml(b.focusId)}">地图查看乘车/补逛点 ↗</button>
      </article>
    `
    ).join("");
  }

  function renderShoppingAtlas() {
    const tabsEl = $("#shopping-tabs");
    tabsEl.innerHTML = SHOPPING_GUIDE.map(
      (cat) => `
      <button type="button" class="chip-btn ${state.activeShopTab === cat.id ? "active" : ""}" data-shop-tab="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.label)}
      </button>
    `
    ).join("");

    const active = SHOPPING_GUIDE.find((c) => c.id === state.activeShopTab) || SHOPPING_GUIDE[0];
    $("#shopping-panel").innerHTML = `
      <p style="margin:0;color:var(--ink-muted);font-size:0.92rem;">${escapeHtml(active.intro)}</p>
      <div class="shop-cards-grid">
        ${active.items
          .map(
            (item) => `
          <div class="shop-item">
            <div>
              <h4>${escapeHtml(item.name)}</h4>
              <div class="kr-name">${escapeHtml(item.kr)}</div>
              <p>${escapeHtml(item.desc)}</p>
            </div>
            <div class="shop-footer">
              <span class="shop-where">📍 ${escapeHtml(item.where)}</span>
              <div>
                <button type="button" class="copy-inline" data-copy="${escapeHtml(item.kr)}">复制韩文</button>
                <button type="button" class="copy-inline" data-focus-id="${escapeHtml(item.focusId)}">地图定位</button>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  const STORAGE_KEY = "seoul_nye_2026_checklist_v1";

  function loadCheckedSet() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch {
      return new Set();
    }
  }

  function saveCheckedSet(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    } catch {
      // ignore storage failure
    }
  }

  function renderChecklist() {
    const checked = loadCheckedSet();
    const total = CHECKLIST.reduce((acc, col) => acc + col.items.length, 0);

    $("#checklist-columns").innerHTML = CHECKLIST.map(
      (col) => `
      <div class="check-col">
        <h4>${escapeHtml(col.title)}</h4>
        ${col.items
          .map((item) => {
            const isDone = checked.has(item.id);
            return `
            <label class="check-item ${isDone ? "done" : ""}">
              <input type="checkbox" data-check-id="${escapeHtml(item.id)}" ${isDone ? "checked" : ""} />
              <span>${escapeHtml(item.text)}</span>
            </label>
          `;
          })
          .join("")}
      </div>
    `
    ).join("");

    updateChecklistProgress(checked.size, total);
  }

  function updateChecklistProgress(doneCount, total) {
    $("#checklist-progress-text").textContent = `已完成 ${doneCount} / ${total} 项`;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    $("#checklist-progress-fill").style.width = `${pct}%`;
  }

  function bindGlobalEvents() {
    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy);
        return;
      }

      const focusBtn = e.target.closest("[data-focus-id]");
      if (focusBtn) {
        focusPlaceOnMap(focusBtn.dataset.focusId, true);
        return;
      }

      const focusDayBtn = e.target.closest("[data-focus-day]");
      if (focusDayBtn) {
        state.day = focusDayBtn.dataset.focusDay;
        state.category = "all";
        state.query = "";
        $("#place-search").value = "";
        updateToolbarActive();
        renderMapAndList(true);
        $("#map-section").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const shopTab = e.target.closest("[data-shop-tab]");
      if (shopTab) {
        state.activeShopTab = shopTab.dataset.shopTab;
        renderShoppingAtlas();
        return;
      }

      const itTab = e.target.closest("[data-itinerary-day]");
      if (itTab) {
        state.itineraryDay = itTab.dataset.itineraryDay;
        renderDayCards();
      }
    });

    $("#checklist-columns").addEventListener("change", (e) => {
      const cb = e.target.closest("[data-check-id]");
      if (!cb) return;
      const checked = loadCheckedSet();
      if (cb.checked) checked.add(cb.dataset.checkId);
      else checked.delete(cb.dataset.checkId);
      saveCheckedSet(checked);
      cb.closest(".check-item").classList.toggle("done", cb.checked);
      const total = CHECKLIST.reduce((acc, col) => acc + col.items.length, 0);
      updateChecklistProgress(checked.size, total);
    });

    $("#reset-checklist-btn").addEventListener("click", () => {
      saveCheckedSet(new Set());
      renderChecklist();
      showToast("已重置核对清单");
    });
  }

  function renderNoticesAndUnverified() {
    const noticesEl = $("#notices-grid");
    if (noticesEl && VERIFIED_NOTICES) {
      noticesEl.innerHTML = VERIFIED_NOTICES.map(
        (n) => `
        <article class="notice-item level-${escapeHtml(n.level)}">
          <span class="notice-tag">${escapeHtml(n.tag)}</span>
          <h4>${escapeHtml(n.title)}</h4>
          <p>${escapeHtml(n.text)}</p>
        </article>
      `
      ).join("");
    }

    const closedEl = $("#closed-hannam-list");
    if (closedEl && UNVERIFIED_CLOSED_HANNAM) {
      closedEl.innerHTML = UNVERIFIED_CLOSED_HANNAM.map(
        (c) => `
        <div class="closed-item">
          <h4>${escapeHtml(c.name)} · <small>${escapeHtml(c.kr)}</small></h4>
          <div class="closed-status">${escapeHtml(c.status)}</div>
          <p>${escapeHtml(c.note)}</p>
        </div>
      `
      ).join("");
    }

    const approxItems = PLACES.filter((p) => p.approx);
    const riskItems = PLACES.filter((p) => p.nydRisk);
    const legApprox = $("#legend-approx-count");
    const legRisk = $("#legend-risk-count");
    const descCount = $("#approx-desc-count");
    const headCount = $("#approx-heading-count");
    if (legApprox) legApprox.textContent = String(approxItems.length);
    if (legRisk) legRisk.textContent = String(riskItems.length);
    if (descCount) descCount.textContent = String(approxItems.length);
    if (headCount) headCount.textContent = String(approxItems.length);

    const approxEl = $("#approx-places-list");
    if (approxEl) {
      approxEl.innerHTML = approxItems
        .map(
          (p) => `
        <div class="approx-chip">
          <strong>${escapeHtml(p.name)}</strong>
          <div class="kr">${escapeHtml(p.kr)}</div>
          <div class="approx-actions">
            <button type="button" class="copy-inline" data-copy="${escapeHtml(p.searchKr || p.kr)}">复制韩文</button>
            <button type="button" class="copy-inline" data-focus-id="${escapeHtml(p.id)}">地图看街区</button>
            <a class="copy-inline" style="text-decoration:none;" href="https://map.naver.com/p/search/${encodeURIComponent(p.searchKr || p.kr)}" target="_blank" rel="noopener noreferrer">Naver ↗</a>
          </div>
        </div>
      `
        )
        .join("");
    }
  }

  function initResponsiveControls() {
    document.querySelectorAll("#mobile-view-switch .view-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => setMobileView(btn.dataset.view));
    });

    const workbench = $("#map-workbench");
    const fsBtn = $("#map-fullscreen-btn");
    const toggleFullscreen = (forceState) => {
      if (!workbench || !fsBtn) return;
      const next = typeof forceState === "boolean" ? forceState : !workbench.classList.contains("is-fullscreen");
      workbench.classList.toggle("is-fullscreen", next);
      document.body.style.overflow = next ? "hidden" : "";
      fsBtn.textContent = next ? "✕ 退出全屏" : "⛶ 全屏地图";
      setTimeout(() => map && map.invalidateSize(), 80);
    };

    if (fsBtn) {
      fsBtn.addEventListener("click", () => toggleFullscreen());
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && workbench && workbench.classList.contains("is-fullscreen")) {
          toggleFullscreen(false);
        }
      });
    }

    const legendEl = $("#map-legend");
    const legendBtn = $("#legend-toggle-btn");
    if (legendEl && legendBtn) {
      if (window.innerWidth <= 768) {
        legendEl.classList.add("collapsed");
        legendBtn.setAttribute("aria-expanded", "false");
      }
      legendBtn.addEventListener("click", () => {
        const collapsed = legendEl.classList.toggle("collapsed");
        legendBtn.setAttribute("aria-expanded", collapsed ? "false" : "true");
      });
    }

    const noticesGrid = $("#notices-grid");
    const noticesBtn = $("#notices-toggle-btn");
    if (noticesGrid && noticesBtn) {
      noticesBtn.addEventListener("click", () => {
        state.noticesExpanded = !state.noticesExpanded;
        noticesGrid.classList.toggle("mobile-collapsed", !state.noticesExpanded);
        noticesBtn.setAttribute("aria-expanded", state.noticesExpanded ? "true" : "false");
        noticesBtn.textContent = state.noticesExpanded ? "收起部分提醒 ↑" : "展开全部 8 条核实提醒 ↓";
      });
    }

    const backBtn = $("#back-to-map-btn");
    const mapSection = $("#map-section");
    if (backBtn && mapSection) {
      backBtn.addEventListener("click", () => {
        mapSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      window.addEventListener(
        "scroll",
        () => {
          const rect = mapSection.getBoundingClientRect();
          backBtn.classList.toggle("visible", rect.bottom < 120);
        },
        { passive: true }
      );
    }

    const dockLinks = Array.from(document.querySelectorAll("#mobile-dock a"));
    dockLinks.forEach((link) => {
      link.addEventListener("click", () => {
        dockLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  function bootstrap() {
    initMap();
    renderNoticesAndUnverified();
    renderFilterControls();
    renderMapAndList(true);
    renderDayCards();
    renderDepartureBoard();
    renderShoppingAtlas();
    renderChecklist();
    bindGlobalEvents();
    initResponsiveControls();
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
