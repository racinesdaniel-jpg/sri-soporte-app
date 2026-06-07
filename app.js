const SLA = {
  Uno: {
    label: "Severidad 1 - Crítica",
    responseHours: 2,
    diagnosisHours: 2,
    partsMainHours: 4,
    partsAlternateHours: 12,
    criteria: "Corrupción de datos, pérdida crítica, degradación severa, caídas repetidas o alarma grave."
  },
  Dos: {
    label: "Severidad 2 - Moderada",
    responseHours: 4,
    diagnosisHours: 6,
    partsMainHours: 8,
    partsAlternateHours: 16,
    criteria: "Pérdida parcial de capacidad. La operación continúa en modo restringido."
  },
  Tres: {
    label: "Severidad 3 - Baja",
    responseHours: 8,
    diagnosisHours: 8,
    partsMainHours: null,
    partsAlternateHours: null,
    criteria: "Sin pérdida de servicio ni impedimentos; actualización o soporte de configuración."
  }
};

const CASE_TYPES = [
  {
    id: "corrective",
    icon: "🔨",
    title: "Soporte Correctivo",
    subtitle: "Incidentes, eventos y solicitudes de soporte",
    needsSeverity: true,
    needsEquipment: true,
    defaultSeverity: "Dos"
  },
  {
    id: "rma",
    icon: "📦",
    title: "RMA — Reemplazo de Equipo",
    subtitle: "60 días para entrega del equipo definitivo",
    needsSeverity: false,
    needsEquipment: true,
    defaultSeverity: "Uno"
  },
  {
    id: "performance",
    icon: "📊",
    title: "Rendimiento / Capacidad",
    subtitle: "Degradación, RTO/RPO, throughput",
    needsSeverity: false,
    needsEquipment: true,
    defaultSeverity: "Uno"
  },
  {
    id: "security",
    icon: "♡",
    title: "Incidente de Seguridad",
    subtitle: "Equipo dedicado ininterrumpido",
    needsSeverity: false,
    needsEquipment: true,
    defaultSeverity: "Uno"
  },
  {
    id: "veritas",
    icon: "🔗",
    title: "Escalamiento Veritas",
    subtitle: "SRI solicita que SONDA aperture el caso",
    needsSeverity: false,
    needsEquipment: false,
    defaultSeverity: "Tres"
  }
];

const PROBLEMS = [
  { id: "data", severity: "Uno", title: "Corrupción de datos por daño en componentes", detail: "Impacto directo sobre la solución de respaldos." },
  { id: "critical", severity: "Uno", title: "Pérdida de funcionalidad crítica", detail: "Funcionalidad principal indisponible o severamente afectada." },
  { id: "degradation", severity: "Uno", title: "Interrupción que degrada el servicio", detail: "El servicio opera degradado por interrupción del sistema." },
  { id: "crash", severity: "Uno", title: "Caídas del sistema o repetición al reiniciar", detail: "Falla recurrente posterior al reinicio." },
  { id: "alarm", severity: "Uno", title: "Alarma grave del equipo", detail: "Alarma propia que evidencia posible falla grave." },
  { id: "restricted", severity: "Dos", title: "Pérdida parcial de capacidad", detail: "La operación continúa en modo restringido." },
  { id: "config", severity: "Tres", title: "Soporte o actualización de configuración", detail: "Sin pérdida de servicio ni impedimento en el sistema." }
];

const DELIVERABLES = {
  corrective: {
    title: "Soporte correctivo",
    due: "Informe técnico en 5 días hábiles desde el día siguiente del cierre cuando sea severidad uno o exista cambio de partes.",
    items: ["Descripción reporte SRI", "Identificación del problema", "Acciones tomadas", "Conclusiones y recomendaciones", "Fecha y hora inicio", "Fecha y hora fin"]
  },
  rma: {
    title: "RMA / reemplazo definitivo",
    due: "Hasta 60 días desde la notificación enviada por el Administrador del Contrato.",
    items: ["Diagnóstico correspondiente", "Equipo definitivo", "Registro de notificación", "Justificación aceptada si existe extensión"]
  },
  performance: {
    title: "Rendimiento o capacidad",
    due: "Plan de acción correctivo en 7 días hábiles; ejecución en hasta 45 días calendario desde aceptación del SRI.",
    items: ["Historial de eventos presentados", "Diagnóstico del problema", "Workaround", "Actividades y recursos para ejecutar", "Tiempos de ejecución"]
  },
  security: {
    title: "Incidente de seguridad",
    due: "Atención continua e ininterrumpida hasta solventar el incidente y recuperar los servicios afectados.",
    items: ["Equipo humano especializado", "Apoyo del fabricante", "Respuesta, contención y recuperación", "Bitácora de acciones"]
  },
  veritas: {
    title: "Seguimiento Veritas",
    due: "Reporte hasta 5 días hábiles desde el día siguiente de lo solicitado por el Administrador.",
    items: ["Identificación del requerimiento", "Tiempos de respuesta", "Atención realizada", "Solución para cada problema o incidente"]
  }
};

const INVENTORY = {
  UIO: [
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Controladora", "VTAS0033333", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02R3", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02NP", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02W0", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02PC", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02TS", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02UX", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Controladora", "VTAS0032970", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Expansiones", "SHF1110180G02D8", "Veritas", "HB-1235"],
    ["Hardware Repositorio 1 - Respaldos continuos", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Expansiones", "SHF1110180G027P", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Controladora", "VTAS0033332", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01XH", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01VW", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02VK", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01WT", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01X1", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01X9", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Controladora", "VTAS0032972", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Expansiones", "SHF1110180G02MX", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Expansiones", "SHF1110180G02S4", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 75TB", "Controladora", "VTAS0032795", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Flex Appliance 5260 con 75TB", "Expansiones", "SHF1110180G01N6", "Veritas", "HB-1235"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Access Appliance 3360 con 2380 TB", "Controladora", "VTAS0032497", "Veritas", "Access Appliance 3360"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Access Appliance 3360 con 2380 TB", "Controladora", "VTAS0032495", "Veritas", "Access Appliance 3360"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Access Appliance 3360 con 2380 TB", "Expansiones", "DHSIFGD-2405F0CD91", "Veritas", "SP-2584-ISA-01"],
    ["Hardware Repositorio 3 - Copias históricas", "Veritas Netbackup Access Appliance 3360 con 2380 TB", "Expansiones", "DHSIFGD-2405F0CDC5", "Veritas", "SP-2584-ISA-01"]
  ],
  GYE: [
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Controladora", "VTAS0032843", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02R5", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01WG", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02TH", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G01WN", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02WG", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 420TB", "Expansiones", "SHF1110180G02S0", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Controladora", "VTAS0032947", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Expansiones", "SHF1110180G02NK", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 140TB", "Expansiones", "SHF1110180G02RF", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 271TB", "Controladora", "VTAS0032973", "Veritas", "Flex Appliance 5260"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 271TB", "Expansiones", "SHF1110180G02UA", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 271TB", "Expansiones", "SHF1110180G02UN", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 271TB", "Expansiones", "SHF1110180G02UE", "Veritas", "HB-1235"],
    ["Hardware Repositorio 2 - Copias replicadas", "Veritas Netbackup Flex Appliance 5260 con 271TB", "Expansiones", "SHF1110180G02SC", "Veritas", "HB-1235"]
  ]
};

const $ = (id) => document.getElementById(id);
const selectedAssets = [];
let selectedCaseType = "corrective";
let selectedProblemId = "restricted";
let requiresParts = true;
let adminAccepted = false;
let reporters = JSON.parse(localStorage.getItem("sriReporters") || "null") || [
  { name: "SRI 1", email: "" },
  { name: "SRI 2", email: "" },
  { name: "SRI 3", email: "" }
];

function init() {
  renderMainNav();
  renderClientTabs();
  renderCaseTypes();
  renderProblems();
  renderReporters();
  renderReporterAdminList();
  renderInventorySelectors();
  renderClientSla();
  renderClientDeliverables();
  bindEvents();
  syncConditionalSections();
  updateAutoSeverity();
  updatePenalty();
  renderCases();
  updateNow();
  setInterval(() => {
    updateNow();
    renderCases();
  }, 60000);
}

function bindEvents() {
  $("location").addEventListener("change", renderInventorySelectors);
  ["assetCategory", "assetDescription", "assetType"].forEach((id) => $(id).addEventListener("change", renderInventorySelectors));
  $("addAsset").addEventListener("click", addSelectedAsset);
  $("caseForm").addEventListener("submit", createCase);
  $("resetForm").addEventListener("click", resetForm);
  $("clearCases").addEventListener("click", clearCases);
  $("addReporterFromAdmin").addEventListener("click", addReporterFromAdmin);
  ["penaltyBase", "penaltyRate", "penaltyDelay", "penaltyUnit"].forEach((id) => $(id).addEventListener("input", updatePenalty));
}

function renderMainNav() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-item, .view").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      $(button.dataset.view).classList.add("active");
    });
  });
}

function renderClientTabs() {
  document.querySelectorAll(".client-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".client-tab, .client-panel").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      $(button.dataset.clientTab).classList.add("active");
      renderCases();
    });
  });
}

function renderCaseTypes() {
  $("caseTypeOptions").innerHTML = CASE_TYPES.map((type) => `
    <button type="button" class="case-type-btn ${type.id === selectedCaseType ? "active" : ""}" data-case-type="${type.id}">
      <span class="icon-badge">${type.icon}</span>
      <span><strong>${type.title}</strong><small>${type.subtitle}</small></span>
    </button>
  `).join("");
  document.querySelectorAll("[data-case-type]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedCaseType = button.dataset.caseType;
      renderCaseTypes();
      syncConditionalSections();
      updateAutoSeverity();
    });
  });
}

function renderProblems() {
  $("problemOptions").innerHTML = PROBLEMS.map((problem) => `
    <button type="button" class="problem-btn ${problem.id === selectedProblemId ? "active" : ""}" data-problem="${problem.id}">
      <span class="icon-badge">${problem.severity}</span>
      <span><strong>${problem.title}</strong><small>${problem.detail}</small></span>
    </button>
  `).join("");
  document.querySelectorAll("[data-problem]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedProblemId = button.dataset.problem;
      renderProblems();
      updateAutoSeverity();
    });
  });
  document.querySelectorAll("[data-parts]").forEach((button) => {
    button.addEventListener("click", () => {
      requiresParts = button.dataset.parts === "yes";
      document.querySelectorAll("[data-parts]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
  document.querySelectorAll("[data-admin]").forEach((button) => {
    button.addEventListener("click", () => {
      adminAccepted = button.dataset.admin === "yes";
      document.querySelectorAll("[data-admin]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
}

function syncConditionalSections() {
  const type = getCaseType();
  $("correctiveSection").classList.toggle("active", type.needsSeverity);
  $("rmaSection").classList.toggle("active", selectedCaseType === "rma");
  $("equipmentSection").classList.toggle("active", type.needsEquipment);
}

function updateAutoSeverity() {
  $("autoSeverity").textContent = SLA[getSeverity()].label;
}

function renderReporters() {
  $("reporter").innerHTML = reporters.map((user) => `<option value="${escapeHtml(user.name)}">${escapeHtml(user.name)}</option>`).join("");
}

function addReporterFromAdmin() {
  const name = $("adminUserName").value.trim();
  const email = $("adminUserEmail").value.trim();
  if (!name || reporters.some((user) => user.name.toLowerCase() === name.toLowerCase())) return;
  reporters.push({ name, email });
  localStorage.setItem("sriReporters", JSON.stringify(reporters));
  $("adminUserName").value = "";
  $("adminUserEmail").value = "";
  renderReporters();
  renderReporterAdminList();
}

function renderReporterAdminList() {
  $("reporterAdminList").innerHTML = reporters.map((user) => `
    <div class="user-row"><strong>${escapeHtml(user.name)}</strong><span>${escapeHtml(user.email || "Sin correo registrado")}</span></div>
  `).join("");
}

function renderInventorySelectors() {
  const location = $("location").value;
  const assets = INVENTORY[location].map(toAsset);
  fillSelect("assetCategory", unique(assets.map((a) => a.category)), $("assetCategory").value);
  const byCategory = assets.filter((a) => a.category === $("assetCategory").value);
  fillSelect("assetDescription", unique(byCategory.map((a) => a.description)), $("assetDescription").value);
  const byDescription = byCategory.filter((a) => a.description === $("assetDescription").value);
  fillSelect("assetType", unique(byDescription.map((a) => a.type)), $("assetType").value);
  const byType = byDescription.filter((a) => a.type === $("assetType").value);
  fillSelect("assetSerial", byType.map((a) => `${a.serial} | ${a.model}`), $("assetSerial").value);
}

function toAsset(row) {
  return { category: row[0], description: row[1], type: row[2], serial: row[3], brand: row[4], model: row[5] };
}

function fillSelect(id, values, current) {
  const select = $(id);
  select.innerHTML = values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
  if (values.includes(current)) select.value = current;
}

function addSelectedAsset() {
  const asset = {
    location: $("location").value === "UIO" ? "Quito" : "Guayaquil",
    category: $("assetCategory").value,
    description: $("assetDescription").value,
    type: $("assetType").value,
    serial: $("assetSerial").value.split(" | ")[0]
  };
  if (!asset.serial || selectedAssets.some((item) => item.serial === asset.serial)) return;
  selectedAssets.push(asset);
  renderSelectedAssets();
}

function renderSelectedAssets() {
  $("selectedAssets").innerHTML = selectedAssets.map((asset, index) => `
    <button type="button" class="asset-chip" onclick="removeAsset(${index})">${asset.location} · ${asset.type} · ${asset.serial}</button>
  `).join("");
}

function removeAsset(index) {
  selectedAssets.splice(index, 1);
  renderSelectedAssets();
}

function createCase(event) {
  event.preventDefault();
  const now = new Date();
  const severity = getSeverity();
  const type = getCaseType();
  const selectedProblem = PROBLEMS.find((problem) => problem.id === selectedProblemId);
  const caseData = {
    id: `SRI-${Date.now().toString().slice(-6)}`,
    reporter: $("reporter").value,
    requestType: $("requestType").value,
    caseType: selectedCaseType,
    caseTypeTitle: type.title,
    location: $("location").value === "UIO" ? "Quito - CPD principal" : "Guayaquil - CPD alterno",
    reportedAt: now.toISOString(),
    channel: $("channel").value,
    problem: type.needsSeverity ? selectedProblem.title : type.title,
    severity,
    requiresParts: selectedCaseType === "rma" ? true : requiresParts,
    adminAccepted,
    assets: type.needsEquipment ? [...selectedAssets] : [],
    description: $("description").value.trim(),
    dueDates: calculateDueDates(now, severity),
    createdAt: now.toISOString(),
    status: "Abierto"
  };
  saveCase(caseData);
  renderCasePreview(caseData);
  renderCases();
  sessionStorage.setItem("lastCaseMailto", buildMailto(caseData));
}

function getCaseType() {
  return CASE_TYPES.find((type) => type.id === selectedCaseType);
}

function getSeverity() {
  const type = getCaseType();
  if (!type.needsSeverity) return type.defaultSeverity;
  return PROBLEMS.find((problem) => problem.id === selectedProblemId).severity;
}

function calculateDueDates(start, severity) {
  const sla = SLA[severity];
  const isMain = $("location").value === "UIO";
  const response = addHours(start, sla.responseHours);
  const diagnosis = addHours(response, sla.diagnosisHours);
  const partsHours = isMain ? sla.partsMainHours : sla.partsAlternateHours;
  const includeParts = (selectedCaseType === "rma" || requiresParts) && partsHours;
  return {
    response: response.toISOString(),
    diagnosis: diagnosis.toISOString(),
    parts: includeParts ? addHours(diagnosis, partsHours).toISOString() : null,
    rma: selectedCaseType === "rma" ? addCalendarDays(start, 60).toISOString() : null,
    report: needsTechnicalReport(severity, includeParts) ? addBusinessDays(start, 5).toISOString() : null,
    correctivePlan: selectedCaseType === "performance" || selectedCaseType === "corrective" ? addBusinessDays(start, 7).toISOString() : null,
    correctiveExecution: selectedCaseType === "performance" ? addCalendarDays(start, 45).toISOString() : null,
    veritasReport: selectedCaseType === "veritas" ? addBusinessDays(start, 5).toISOString() : null
  };
}

function needsTechnicalReport(severity, includeParts) {
  return severity === "Uno" || Boolean(includeParts) || selectedCaseType === "performance";
}

function renderCasePreview(caseData) {
  $("casePreview").innerHTML = `
    <div class="case-hero sev-${caseData.severity}">
      <p class="eyebrow">Caso ${caseData.id}</p>
      <h2>${SLA[caseData.severity].label}</h2>
      <p>${caseData.caseTypeTitle} · ${caseData.location}</p>
    </div>
    <div class="timeline-grid">${renderTimeline(caseData)}</div>
    <div class="deliverable-box">
      <h3>Entregables aplicables</h3>
      ${renderDeliverableList(caseData)}
    </div>
    <div class="deliverable-box">
      <h3>Correo BOC</h3>
      <p>Correo preparado para BOC Ecuador. En la siguiente etapa se conectará el envío automático con la cuenta de pruebas.</p>
    </div>
  `;
  $("autoSeverity").textContent = SLA[caseData.severity].label;
}

function renderTimeline(caseData) {
  const items = [
    ["Respuesta máxima", caseData.dueDates.response],
    ["Diagnóstico máximo", caseData.dueDates.diagnosis],
    ["Cambio de partes/equipo", caseData.dueDates.parts],
    ["RMA definitivo", caseData.dueDates.rma],
    ["Informe técnico", caseData.dueDates.report],
    ["Plan correctivo", caseData.dueDates.correctivePlan],
    ["Ejecución plan correctivo", caseData.dueDates.correctiveExecution],
    ["Reporte Veritas", caseData.dueDates.veritasReport]
  ].filter(([, date]) => date);
  return items.map(([label, date]) => `
    <div class="time-card"><span>${label}</span><strong>${formatDate(date)}</strong></div>
  `).join("");
}

function renderDeliverableList(caseData) {
  const keys = [caseData.caseType];
  if (caseData.caseType === "corrective" && caseData.requiresParts) keys.push("rma");
  return unique(keys).map((key) => {
    const d = DELIVERABLES[key];
    return `<h3>${d.title}</h3><p>${d.due}</p><ul>${d.items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }).join("");
}

function saveCase(caseData) {
  const cases = getCases();
  cases.unshift(caseData);
  localStorage.setItem("sriCases", JSON.stringify(cases));
}

function getCases() {
  return JSON.parse(localStorage.getItem("sriCases") || "[]");
}

function renderCases() {
  const cases = getCases();
  renderMetricGrid("clientMetrics", cases);
  renderMetricGrid("managerMetrics", cases);
  $("clientCaseList").innerHTML = cases.length ? cases.map(renderCaseCard).join("") : `<div class="panel form-panel">Aún no existen casos registrados.</div>`;
  $("caseList").innerHTML = cases.length ? cases.map(renderCaseCard).join("") : `<div class="panel form-panel">Aún no existen casos registrados.</div>`;
  $("clientSummaryRows").innerHTML = cases.length ? cases.map(renderSummaryRow).join("") : `<tr><td colspan="5">Sin casos registrados</td></tr>`;
}

function renderMetricGrid(targetId, cases) {
  const counts = {
    total: cases.length,
    Uno: cases.filter((c) => c.severity === "Uno").length,
    Dos: cases.filter((c) => c.severity === "Dos").length,
    Tres: cases.filter((c) => c.severity === "Tres").length
  };
  $(targetId).innerHTML = `
    <div class="metric-card"><span>${counts.total}</span><small>Total casos</small></div>
    <div class="metric-card sev1"><span>${counts.Uno}</span><small>Severidad 1</small></div>
    <div class="metric-card sev2"><span>${counts.Dos}</span><small>Severidad 2</small></div>
    <div class="metric-card sev3"><span>${counts.Tres}</span><small>Severidad 3</small></div>
  `;
}

function renderCaseCard(caseData) {
  const caseTypeTitle = caseData.caseTypeTitle || caseData.requestType || "Caso de soporte";
  const status = caseData.status || "Abierto";
  return `
    <article class="case-card">
      <div class="case-card-head sev-${caseData.severity}">
        <div>
          <strong>${caseData.id} — ${caseData.problem}</strong>
          <p>${caseTypeTitle} | ${caseData.reporter} | ${formatDate(caseData.reportedAt)}</p>
        </div>
        <span class="sev-pill ${caseData.severity}">${SLA[caseData.severity].label}</span>
      </div>
      <div class="case-card-body">
        <p>${escapeHtml(caseData.description || "Sin descripción")}</p>
        <div class="case-meta">
          <span class="tag">${status}</span>
          <span class="tag">${caseData.location}</span>
          <span class="tag">${caseData.assets.length} equipo(s)</span>
          ${caseData.requiresParts ? `<span class="tag">Cambio de parte</span>` : ""}
          ${caseData.adminAccepted ? `<span class="tag">Justificación aceptada</span>` : ""}
        </div>
        <div class="countdowns">${renderCountdowns(caseData)}</div>
      </div>
    </article>
  `;
}

function renderCountdowns(caseData) {
  return Object.entries(caseData.dueDates)
    .filter(([, date]) => date)
    .map(([label, date]) => `<div class="countdown"><strong>${deadlineLabel(label)}</strong>${timeRemaining(date)}<br>${formatDate(date)}</div>`)
    .join("");
}

function renderSummaryRow(caseData) {
  const caseTypeTitle = caseData.caseTypeTitle || caseData.requestType || "Caso de soporte";
  const status = caseData.status || "Abierto";
  return `
    <tr>
      <td><strong>${caseData.id}</strong><br /><small>${escapeHtml(caseData.problem)}</small></td>
      <td><span class="sev-pill ${caseData.severity}">${caseData.severity}</span></td>
      <td>${caseTypeTitle}</td>
      <td><span class="tag">${status}</span></td>
      <td>${timeRemaining(caseData.dueDates.response)}</td>
    </tr>
  `;
}

function renderClientSla() {
  $("clientSlaRows").innerHTML = Object.entries(SLA).map(([name, item]) => `
    <tr>
      <td><span class="sev-pill ${name}">${item.label}</span><br /><small>${item.criteria}</small></td>
      <td>${item.responseHours} h</td>
      <td>${item.diagnosisHours} h</td>
      <td>${item.partsMainHours ? `${item.partsMainHours} h` : "No aplica"}</td>
      <td>${item.partsAlternateHours ? `${item.partsAlternateHours} h` : "No aplica"}</td>
    </tr>
  `).join("");
}

function renderClientDeliverables() {
  $("clientDeliverables").innerHTML = Object.values(DELIVERABLES).map((d) => `
    <article class="contact-card">
      <h3>${d.title}</h3>
      <p>${d.due}</p>
      <ul>${d.items.map((item) => `<li>${item}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function buildMailto(caseData) {
  const body = [
    `Caso: ${caseData.id}`,
    `Reportante: ${caseData.reporter}`,
    `Tipo de atención: ${caseData.requestType}`,
    `Tipo de caso: ${caseData.caseTypeTitle}`,
    `Localidad: ${caseData.location}`,
    `Canal: ${caseData.channel}`,
    `Fecha/hora registro: ${formatDate(caseData.reportedAt)}`,
    `Severidad: ${SLA[caseData.severity].label}`,
    `Problema: ${caseData.problem}`,
    `Cambio de parte/equipo: ${caseData.requiresParts ? "Sí" : "No"}`,
    `Justificación aceptada: ${caseData.adminAccepted ? "Sí" : "No"}`,
    `Descripción: ${caseData.description}`,
    `Equipos: ${caseData.assets.map((a) => `${a.location} ${a.type} ${a.serial}`).join("; ") || "No aplica"}`,
    `Respuesta máxima: ${formatDate(caseData.dueDates.response)}`,
    `Diagnóstico máximo: ${formatDate(caseData.dueDates.diagnosis)}`,
    `Cambio partes/equipo: ${caseData.dueDates.parts ? formatDate(caseData.dueDates.parts) : "No aplica"}`
  ].join("\n");
  return `mailto:BOCecuador@sonda.com?cc=${encodeURIComponent("racinesdaniel@gmail.com")}&subject=${encodeURIComponent(`Nuevo caso SRI ${caseData.id} - ${SLA[caseData.severity].label}`)}&body=${encodeURIComponent(body)}`;
}

function resetForm() {
  $("caseForm").reset();
  selectedCaseType = "corrective";
  selectedProblemId = "restricted";
  requiresParts = true;
  adminAccepted = false;
  selectedAssets.splice(0, selectedAssets.length);
  renderCaseTypes();
  renderProblems();
  renderSelectedAssets();
  renderInventorySelectors();
  syncConditionalSections();
  updateAutoSeverity();
  $("casePreview").innerHTML = "Al crear el caso se mostrará el resumen, los vencimientos SLA y los entregables aplicables.";
}

function clearCases() {
  if (!confirm("¿Vaciar el histórico local de casos?")) return;
  localStorage.removeItem("sriCases");
  renderCases();
}

function updatePenalty() {
  const base = Number($("penaltyBase").value || 0);
  const rate = Number($("penaltyRate").value || 0);
  const delay = Number($("penaltyDelay").value || 0);
  $("penaltyResult").textContent = currency(base * rate * delay);
}

function updateNow() {
  $("nowBadge").textContent = new Intl.DateTimeFormat("es-EC", { dateStyle: "medium", timeStyle: "short" }).format(new Date());
}

function timeRemaining(dateValue) {
  const diff = new Date(dateValue) - new Date();
  const abs = Math.abs(diff);
  const hours = Math.floor(abs / 3600000);
  const minutes = Math.floor((abs % 3600000) / 60000);
  return diff < 0 ? `Vencido hace ${hours}h ${minutes}m` : `${hours}h ${minutes}m`;
}

function addHours(date, hours) {
  return new Date(date.getTime() + hours * 60 * 60 * 1000);
}

function addCalendarDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function addBusinessDays(date, days) {
  const next = new Date(date);
  let added = 0;
  while (added < days) {
    next.setDate(next.getDate() + 1);
    if (next.getDay() !== 0 && next.getDay() !== 6) added += 1;
  }
  return next;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("es-EC", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function currency(value) {
  return new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD" }).format(value);
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function deadlineLabel(key) {
  return ({ response: "Respuesta", diagnosis: "Diagnóstico", parts: "Partes", rma: "RMA", report: "Informe", correctivePlan: "Plan", correctiveExecution: "Ejecución", veritasReport: "Veritas" })[key] || key;
}

window.removeAsset = removeAsset;
init();
