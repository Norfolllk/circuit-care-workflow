// Datos del sitio público, tomados del unificado.
export const EMP = {
  n: "Electriwork",
  ciudad: "Ciudad, Ecuador",
  dir: "Av. Principal 000 y Calle Secundaria",
  tel: "+593 00 000 0000",
  wa: "+593 00 000 0000",
  mail: "contacto@ejemplo.com",
  mapa: "Ecuador",
  zoom: 6,
};
export const WA = EMP.wa.replace(/\D/g, "");
export const MAIL = EMP.mail;

export const SV: [string, string, string][] = [
  [
    "⚡",
    "Rebobinado de motores",
    "Rebobinado trifásico y monofásico con diseño a partir de los datos de placa y núcleo, aislamiento clase H e impregnación.",
  ],
  [
    "🌀",
    "Generadores",
    "Diagnóstico, mantenimiento y rebobinado de generadores de distintas potencias.",
  ],
  [
    "🛠️",
    "Mantenimiento preventivo y correctivo",
    "Planes de mantenimiento para que sus equipos no se detengan y reparación cuando ya fallaron.",
  ],
  [
    "📏",
    "Megado y pruebas de aislamiento",
    "Pruebas de aislamiento y resistencia: resistencia óhmica inicial y final y megado de aislamiento.",
  ],
  [
    "🧪",
    "Banco de pruebas trifásico",
    "Cada equipo se prueba antes de entregarse y los resultados quedan en su informe. Pruebas finales de voltaje, corriente y RPM.",
  ],
  [
    "🏭",
    "Servicio en sitio",
    "Desmontaje, diagnóstico y montaje en su planta, con coordinación previa.",
  ],
  [
    "💧",
    "Bombas de agua",
    "Reparación del conjunto motor-bomba y de equipos accionados por motor eléctrico, con cambio de sellos y rodamientos.",
  ],
  [
    "🔩",
    "Montaje y desmontaje",
    "Retiro y reinstalación del equipo en su planta, con alineación láser y coordinación previa.",
  ],
];

export const TESTIMONIOS: [string, string][] = [
  ["Ing. Carlos M.", "El generador quedó como nuevo. La prueba en banco nos dio plena confianza."],
  ["Lic. Andrea P.", "Atención inmediata en sitio y reporte técnico claro."],
  ["Sr. Roberto G.", "Rebobinado impecable, entregaron antes de lo previsto y con garantía."],
];

export type IconName = "tool" | "check" | "dollar" | "sliders" | "search" | "code";
export const PORTALES: [IconName, string, string][] = [
  ["tool", "Técnico", "Órdenes, formulario trifásico y fotos"],
  ["check", "Jefe de taller", "Revisa, aprueba o devuelve"],
  ["dollar", "Asesora comercial", "Presupuesto, envío y entrega"],
  ["sliders", "Administrador", "Inventario, equipo y márgenes"],
  ["search", "Cliente", "Consulta y responde tu presupuesto"],
  ["code", "Desarrollador", "Requisitos, arquitectura y auditoría"],
];

export const mapEmbedUrl = () =>
  "https://www.google.com/maps?q=" +
  encodeURIComponent(EMP.mapa) +
  "&z=" +
  EMP.zoom +
  "&output=embed";
export const mapLinkUrl = () =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(EMP.mapa);
