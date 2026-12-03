/* Piezas compartidas por el CRM y el cotizador (este archivo va igual en los dos proyectos). */
window.NV = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = n => (+n || 0).toLocaleString("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 2 });
  const pad = n => String(n).padStart(2, "0");
  const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const fmt = f => { if (!f) return ""; const s = String(f).slice(0, 10).split("-"); return s[2] + "/" + s[1] + "/" + s[0].slice(2); };
  const BENEF = [
    ["Inspecciones programadas", "Revisión del inmueble con la frecuencia contratada y recomendaciones preventivas."],
    ["Diagnósticos y cotizaciones", "Diagnósticos ordinarios y cotizaciones incluidos. Estudios especializados aparte."],
    ["Gestión integral", "Organización, coordinación y supervisión de todo el mantenimiento."],
    ["Técnicos y proveedores", "Coordinación de personal propio y proveedores especializados."],
    ["Mantenimientos recurrentes", "Programación y seguimiento de los mantenimientos periódicos."],
    ["Supervisión de trabajos", "Seguimiento de cada trabajo hasta su entrega."],
    ["Reportes y seguimiento", "Registro de hallazgos, prioridades y avances."],
    ["Precios competitivos", "Cotizaciones transparentes en trabajos adicionales."]
  ];
  function propuestaHTML(q, logo) {
    const L = (a, b) => `<div class="pline"><span>${a}</span><b>${b}</b></div>`;
    const demo = q.tipo === "demo";
    return `<img class="plogo" src="${logo}" alt="NIVO Mantenimiento y Proyectos">
      <div class="pkick">PROPUESTA ${demo ? "PRELIMINAR" : "COMERCIAL"} · ${esc(fmt(q.fecha))}</div>
      ${demo ? `<div class="pstamp">COTIZACIÓN DEMO · NO OFICIAL</div>` : ""}
      <h2 class="ptitle">${esc(q.residencial || "Residencial")}</h2>
      <p>${[q.direccion, q.deptos ? q.deptos + " departamentos" : "", q.contacto].filter(Boolean).map(esc).join(" · ")}</p>
      <h3>Un solo responsable para todo el mantenimiento de tu edificio</h3>
      ${+q.descuento ? L("Mensualidad de lista", money(q.lista)) + L("Descuento", "−" + money(q.descuento)) : ""}
      <div class="pbig">${money(q.total)} <span>/ mes</span></div>
      ${L("IVA", money(q.iva))}${L("Total con IVA", money(+q.total + +q.iva))}${L("Visitas de inspección al mes", esc(q.visitas))}
      <h3>Instalaciones contempladas</h3>
      ${(q.lineas || []).map(l => L(esc(l.name), "× " + esc(l.qty))).join("") || "<p>Por definir.</p>"}
      <h3>Qué incluye la mensualidad</h3>
      ${BENEF.map(b => `<p><b>${b[0]}.</b> ${b[1]}</p>`).join("")}
      <h3>Condiciones</h3>
      <p>La mensualidad cubre la gestión del mantenimiento. Mano de obra, materiales, refacciones, estudios especializados y la ejecución de trabajos se cotizan por separado y requieren autorización.</p>
      <p>${demo
        ? "Este es un estimado automático. El precio final depende del tamaño y la dificultad real de cada instalación y se confirma después de una inspección del edificio."
        : "Vigencia de la propuesta: 30 días. Sujeta a inspección inicial."}</p>
      ${q.notas ? `<p>${esc(q.notas)}</p>` : ""}`;
  }
  function cliente() {
    const c = window.NV_CONFIG || {};
    if (!window.supabase || !c.SUPABASE_URL || c.SUPABASE_URL.includes("TU-PROYECTO")) return null;
    return window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
  }
  return { esc, money, ymd, fmt, BENEF, propuestaHTML, cliente };
})();
