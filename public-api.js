/* Integración opcional del prototipo ciudadano con la API de AquaSantiago.
   Configura AQUA_API_BASE con la URL del backend. Vacío = modo demostrativo local. */
(function () {
  "use strict";
  const API_BASE = (window.AQUA_API_BASE || "").trim().replace(/\/$/, "");
  if (!API_BASE) return;

  const zoneIdsByName = new Map();
  const zoneNamesById = new Map();
  const $ = (id) => document.getElementById(id);

  async function request(path, options) {
    const response = await fetch(API_BASE + path, Object.assign({
      headers: { "Accept": "application/json" }
    }, options || {}));
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "No se pudo consultar el servicio.");
    return payload;
  }

  function setText(id, value) {
    const node = $(id);
    if (node) node.textContent = value == null || value === "" ? "No disponible" : String(value);
  }

  function dateLabel(value) {
    if (!value) return "No publicada";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Fecha no disponible" : date.toLocaleString("es-CU");
  }

  function zoneLabel(zone) {
    return zone.district ? zone.name + " · " + zone.district : zone.name;
  }

  function fillZones(zones) {
    const zoneSelect = $("zone");
    const reportSelect = $("rZone");
    [zoneSelect, reportSelect].forEach((select) => {
      if (!select) return;
      const oldValue = select.value;
      select.replaceChildren();
      if (select === reportSelect) {
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "Selecciona una zona";
        select.appendChild(placeholder);
      }
      zones.forEach((zone) => {
        const option = document.createElement("option");
        option.value = String(zone.id);
        option.textContent = zoneLabel(zone);
        select.appendChild(option);
      });
      if (oldValue && Array.from(select.options).some((option) => option.value === oldValue)) {
        select.value = oldValue;
      }
    });
    zones.forEach((zone) => {
      zoneIdsByName.set(zone.name, zone.id);
      zoneNamesById.set(String(zone.id), zone.name);
    });
    if (zoneSelect && zones.length) {
      const selected = zones.find((zone) => zone.id === Number(zoneSelect.value)) || zones[0];
      zoneSelect.value = String(selected.id);
      window.changeZone();
    }
  }

  async function loadSummary(zoneId) {
    try {
      const payload = await request("/api/v1/zones/" + encodeURIComponent(zoneId) + "/summary");
      const data = payload.data || {};
      const schedule = data.latestSchedule;
      const statusMap = { confirmed: "Confirmado", estimated: "Estimado" };
      setText("homeZone", data.zone && data.zone.name);
      setText("zStatus", schedule ? (statusMap[schedule.status] || schedule.status) : "Sin horario publicado");
      setText("zTime", schedule ? dateLabel(schedule.planned_start) : "No disponible");
      setText("zExplain", schedule
        ? "Última información publicada: " + dateLabel(schedule.published_at) + ". Fuente: " + (schedule.source_name || "No especificada") + ". " + (schedule.notes || "")
        : (data.informationNote || "No hay horarios publicados para esta zona."));
      const notice = document.querySelector("#inicio .warning");
      if (notice) notice.textContent = "Información obtenida de la API configurada. Consulta siempre la fuente y la fecha de actualización. Las estimaciones no garantizan el restablecimiento.";
    } catch (error) {
      setText("zStatus", "No se pudo actualizar");
      setText("zTime", "No disponible");
      setText("zExplain", error.message + " La maqueta local no sustituye información oficial.");
    }
  }

  window.changeZone = function () {
    const select = $("zone");
    if (!select || !select.value) return;
    const id = Number(select.value);
    const name = zoneNamesById.get(String(id)) || select.options[select.selectedIndex].textContent;
    setText("homeZone", name);
    loadSummary(id);
  };

  window.sendReport = async function (event) {
    event.preventDefault();
    const zoneId = Number($("rZone").value);
    const categoryMap = {
      "Falta de suministro": "no_supply",
      "Baja presión": "low_pressure",
      "Posible fuga": "leak",
      "Información desactualizada": "other",
      "Otro": "other"
    };
    const category = categoryMap[$("rType").value];
    const description = $("rDesc").value.trim();
    const result = $("result");
    if (!zoneId || !category || description.length < 10) {
      result.textContent = "Selecciona una zona y un tipo de reporte. La descripción debe tener al menos 10 caracteres.";
      return;
    }
    const submit = $("reportForm").querySelector("button[type='submit'],button:not([type])");
    if (submit) submit.disabled = true;
    result.textContent = "Enviando reporte...";
    try {
      const payload = await request("/api/v1/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ zoneId, category, description })
      });
      result.textContent = (payload.message || "Reporte recibido.") + " Código: " + (payload.data && payload.data.id ? payload.data.id : "registrado") + ".";
      $("reportForm").reset();
    } catch (error) {
      result.textContent = "No se pudo enviar el reporte: " + error.message;
    } finally {
      if (submit) submit.disabled = false;
    }
  };

  async function init() {
    try {
      const payload = await request("/api/v1/zones");
      const zones = Array.isArray(payload.data) ? payload.data : [];
      if (!zones.length) throw new Error("La API no tiene zonas activas.");
      fillZones(zones);
    } catch (error) {
      const notice = document.querySelector("main .warning");
      if (notice) notice.textContent = "No se pudo conectar con la API: " + error.message + " Se mantienen los datos ficticios del prototipo.";
    }
  }

  init();
})();
