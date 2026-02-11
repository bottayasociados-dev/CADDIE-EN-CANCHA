// --- PWA install (offline) ---
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("./sw.js").catch(() => {})
  );
}

const $ = (id) => document.getElementById(id);

let pack = loadPackFromStorage() || structuredClone(window.DEFAULT_PACK);
let mode = loadMode() || "en_cancha";
let selectedHole = null;

// ---------- storage ----------
function loadPackFromStorage() {
  try {
    const raw = localStorage.getItem("golf_pack");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function savePackToStorage(p) {
  localStorage.setItem("golf_pack", JSON.stringify(p));
}
function loadMode() {
  return localStorage.getItem("golf_mode") || null;
}
function saveMode(m) {
  localStorage.setItem("golf_mode", m);
}

// ---------- helpers ----------
function clampInt(v, min, max, fallback) {
  const n = parseInt(v, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}
function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
function renderList(items) {
  const arr = Array.isArray(items) ? items : [];
  return `<ul>${arr.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`;
}

function getPlayerFromUI() {
  const h = clampInt($("handicap").value, 0, 54, 18);
  const level = $("level").value;
  const dmin = clampInt($("driverMin").value, 150, 400, 250);
  const dmax = clampInt($("driverMax").value, 150, 450, 300);
  return {
    handicap: h,
    level,
    driver_total_yards_range: [Math.min(dmin, dmax), Math.max(dmin, dmax)],
    units: "yards",
  };
}

// ---------- init ----------
function init() {
  $("courseName").textContent = `${pack.course.name} — Tees ${pack.course.tees.name} (Offline)`;

  // defaults
  $("handicap").value = pack.default_player?.handicap ?? 18;
  $("level").value = pack.default_player?.level ?? "intermedio";
  $("driverMin").value = pack.default_player?.driver_total_yards_range?.[0] ?? 250;
  $("driverMax").value = pack.default_player?.driver_total_yards_range?.[1] ?? 300;

  setModeUI(mode);
  renderHoles();

  $("btnExport").addEventListener("click", exportPack);
  $("fileImport").addEventListener("change", importPack);

  $("modeCourse").addEventListener("click", () => {
    mode = "en_cancha";
    saveMode(mode);
    setModeUI(mode);
    refreshDetail();
  });

  $("modeStudy").addEventListener("click", () => {
    mode = "estudio";
    saveMode(mode);
    setModeUI(mode);
    refreshDetail();
  });

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.tab;
      $("tabStrategy").hidden = tab !== "strategy";
      $("tabNotes").hidden = tab !== "notes";
    });
  });
}

// ---------- UI ----------
function setModeUI(m) {
  $("modeCourse").classList.toggle("active", m === "en_cancha");
  $("modeStudy").classList.toggle("active", m === "estudio");
}

function renderHoles() {
  const cont = $("holes");
  cont.innerHTML = "";
  pack.holes.forEach((h) => {
    const div = document.createElement("div");
    div.className = "hole";
    div.innerHTML = `
      <div class="holeNum">Hoyo ${h.number}</div>
      <div class="holeMeta">Par ${h.par} • ${h.yards} yds</div>
    `;
    div.addEventListener("click", () => openHole(h.number));
    cont.appendChild(div);
  });
}

function openHole(n) {
  selectedHole = pack.holes.find((h) => h.number === n) || null;
  if (!selectedHole) return;

  $("detailCard").hidden = false;
  $("detailTitle").textContent = `Hoyo ${selectedHole.number}`;
  $("detailMeta").textContent = `Par ${selectedHole.par} • ${selectedHole.yards} yds • ${pack.course.tees.name}`;

  // default tab = strategy
  document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
  document.querySelector('.tab[data-tab="strategy"]').classList.add("active");
  $("tabStrategy").hidden = false;
  $("tabNotes").hidden = true;

  renderDetail();
}

function refreshDetail() {
  if (!selectedHole) return;
  renderDetail();
}

function renderDetail() {
  const player = getPlayerFromUI();
  $("tabStrategy").innerHTML = renderStrategy(selectedHole, player, mode);
  $("tabNotes").innerHTML = renderNotes(selectedHole);
}

// ---------- notes ----------
function renderNotes(h) {
  const feats = (h.key_features?.length)
    ? `<ul>${h.key_features.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>`
    : `<div class="small">Sin tags cargados.</div>`;

  return `
    <div class="sectionTitle">Resumen del hoyo</div>
    <div class="small">${escapeHtml(h.notes || "")}</div>
    <hr/>
    <div class="sectionTitle">Riesgos / Features</div>
    ${feats}
  `;
}

// ---------- strategy (usa strategy por hoyo si existe) ----------
function renderStrategy(h, player, mode) {
  const compact = (mode === "en_cancha");

  if (h.strategy) {
    const planA = compact ? (h.strategy.planA || []).slice(0, 2) : (h.strategy.planA || []);
    const planB = compact ? (h.strategy.planB || []).slice(0, 2) : (h.strategy.planB || []);

    return `
      <div class="sectionTitle">1) Lectura rápida</div>
      <div>${escapeHtml(h.strategy.quick)}</div>

      <hr/>
      <div class="sectionTitle">2) Plan A (agresivo inteligente)</div>
      ${renderList(planA)}

      <hr/>
      <div class="sectionTitle">3) Plan B (score-first)</div>
      ${renderList(planB)}

      <hr/>
      <div class="sectionTitle">4) Zonas prohibidas</div>
      ${renderList(h.strategy.forbidden || [])}

      <hr/>
      <div class="sectionTitle">5) Checklist pre-shot</div>
      ${renderList(h.strategy.checklist || [])}

      <hr/>
      <div class="sectionTitle">6) Salvataje</div>
      <div>${escapeHtml(h.strategy.scramble || "")}</div>

      <hr/>
      <div class="sectionTitle">Mensaje mental del caddie</div>
      <div>${escapeHtml(h.strategy.mental || "")}</div>

      <hr/>
      <div class="small">
        Perfil: HCP ${player.handicap} · ${player.level} · Driver ${player.driver_total_yards_range[0]}–${player.driver_total_yards_range[1]} yds
      </div>
    `;
  }

  // fallback (si faltara strategy en algún hoyo)
  const hasFDL = (h.key_features || []).some((f) => f.toLowerCase().includes("fuera de límites"));
  const hasWater = (h.key_features || []).some((f) => f.toLowerCase().includes("agua") || f.toLowerCase().includes("laguna"));

  const bullets = [
    "Jugá a porcentaje: pelota en juego primero.",
    hasFDL ? "Cuidado con Fuera de límites (FDL): swing controlado y target grande." : "Prioridad: dirección y centro.",
    hasWater ? "El agua define el lado malo: elegí el lado seco." : "Miss aceptable: centro o corto.",
    "Centro de green siempre paga.",
    "Aceptá bogey antes que doble."
  ];

  const list = compact ? bullets.slice(0, 3) : bullets;

  return `
    <div class="sectionTitle">Estrategia del caddie</div>
    ${renderList(list)}
    <hr/>
    <div class="small">
      Perfil: HCP ${player.handicap} · ${player.level} · Driver ${player.driver_total_yards_range[0]}–${player.driver_total_yards_range[1]} yds
    </div>
  `;
}

// ---------- export / import ----------
function exportPack() {
  const player = getPlayerFromUI();
  const out = structuredClone(pack);
  out.exported_at = new Date().toISOString();
  out.default_player = player;

  const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  const safeName = (out.course?.name || "course").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  a.href = URL.createObjectURL(blob);
  a.download = `${safeName}-${out.course?.tees?.name || "tees"}.golfpack.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

async function importPack(ev) {
  const file = ev.target.files?.[0];
  ev.target.value = "";
  if (!file) return;

  try {
    const txt = await file.text();
    const obj = JSON.parse(txt);

    if (!obj?.course?.name || !Array.isArray(obj?.holes)) {
      alert("Ese archivo no parece un pack válido.");
      return;
    }

    pack = obj;
    savePackToStorage(pack);

    if (pack.default_player) {
      $("handicap").value = pack.default_player.handicap ?? 18;
      $("level").value = pack.default_player.level ?? "intermedio";
      $("driverMin").value = pack.default_player.driver_total_yards_range?.[0] ?? 250;
      $("driverMax").value = pack.default_player.driver_total_yards_range?.[1] ?? 300;
    }

    $("courseName").textContent = `${pack.course.name} — Tees ${pack.course.tees?.name || "—"} (Offline)`;
    selectedHole = null;
    $("detailCard").hidden = true;
    renderHoles();
    alert("Pack importado. Ya estás offline con ese contenido.");
  } catch {
    alert("No pude importar ese archivo. ¿Seguro que es .json válido?");
  }
}

// ---------- start ----------
init();
