import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Page, pageHead } from "@/components/sitio/Page";
import { useSession } from "@/components/sitio/SessionProvider";
import { EMP, MAIL, SV, WA, mapEmbedUrl, mapLinkUrl } from "@/lib/sitio/empresa";
import { publish } from "@/lib/sitio/realtime";
import { lsGet, lsSet } from "@/lib/sitio/storage";

export const Route = createFileRoute("/contacto")({
  validateSearch: (s: Record<string, unknown>): { s?: number } => {
    const n = Number(s["s"]);
    return Number.isInteger(n) && n >= 0 ? { s: n } : {};
  },
  head: () => pageHead("Contacto · Electriwork", "Solicita tu diagnóstico por WhatsApp o correo."),
  component: Contacto,
});

function Contacto() {
  const { s } = Route.useSearch();
  const { toast } = useSession();
  const [cn, setCn] = useState("");
  const [ct, setCt] = useState("");
  const [cs, setCs] = useState(SV[0]?.[1] ?? "");
  const [cm, setCm] = useState("");
  const [ce, setCe] = useState("");
  useEffect(() => {
    const sv = s != null ? SV[Math.min(s, SV.length - 1)] : undefined;
    if (sv) setCs(sv[1]);
  }, [s]);

  const sendWeb = () => {
    const n = cn.trim(),
      t = ct.trim(),
      m = cm.trim();
    if (!n || !t || m.length < 5) return setCe("Completa nombre, teléfono y mensaje.");
    let a: unknown[] = [];
    try {
      const j = JSON.parse(lsGet("ew_web") || "[]") as unknown;
      a = Array.isArray(j) ? j : [];
    } catch {
      a = [];
    }
    a.unshift({ id: Date.now(), n, tel: t, s: cs, m, f: Date.now(), ok: 0 });
    lsSet("ew_web", JSON.stringify(a));
    publish("ew_web");
    setCe("");
    setCn("");
    setCt("");
    setCm("");
    toast("¡Gracias! Recibimos tu solicitud. Te contactaremos pronto.");
  };
  const sendWA = () => {
    const n = cn.trim(),
      t = ct.trim();
    if (!n || !t) return setCe("Escribe tu nombre y teléfono.");
    setCe("");
    open(
      "https://wa.me/" +
        WA +
        "?text=" +
        encodeURIComponent(`Hola, soy ${n} (${t}). Servicio: ${cs}. ${cm}`),
    );
  };
  const sendMail = () => {
    const n = cn.trim();
    if (!n) return setCe("Escribe tu nombre.");
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent("Consulta: " + cs)}&body=${encodeURIComponent(`${n} (${ct})\n${cm}`)}`;
  };

  return (
    <Page id="contacto">
      <div className="ph">
        <div className="w">
          <span className="tag">Hablemos</span>
          <h1>Contacto</h1>
        </div>
      </div>
      <div className="coil"></div>
      <div className="sec">
        <div className="w fm">
          <div className="box">
            <h3 style={{ font: "800 22px var(--h)", textTransform: "uppercase" }}>
              Solicita tu diagnóstico
            </h3>
            <label>Nombre / empresa</label>
            <input id="cn" value={cn} onChange={(e) => setCn(e.target.value)} />
            <label>Teléfono</label>
            <input id="ct" value={ct} onChange={(e) => setCt(e.target.value)} />
            <label>Servicio</label>
            <select id="cs" value={cs} onChange={(e) => setCs(e.target.value)}>
              {SV.map((x) => (
                <option key={x[1]}>{x[1]}</option>
              ))}
            </select>
            <label>Mensaje</label>
            <textarea
              id="cm"
              rows={4}
              value={cm}
              onChange={(e) => setCm(e.target.value)}
            ></textarea>
            <p className="er" id="ce">
              {ce}
            </p>
            <div className="acts">
              <button className="bt" onClick={sendWeb}>
                Enviar solicitud
              </button>
              <button className="bt n" onClick={sendWA}>
                WhatsApp
              </button>
              <button className="bt n" onClick={sendMail}>
                Correo
              </button>
            </div>
          </div>
          <div className="txt">
            <h3>Datos de contacto</h3>
            <p>
              📍 {EMP.dir}, {EMP.ciudad}
            </p>
            <p>📞 {EMP.tel} · WhatsApp 24/7 para emergencias</p>
            <p>✉️ {EMP.mail}</p>
            <p>🕗 L–V 08:30–18:00 · Sáb 09:00–13:00 · Guardia fuera de horario</p>
            <div className="mapw">
              <iframe
                id="mp"
                src={mapEmbedUrl()}
                title="Ubicación de Electriwork en Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
            <p style={{ marginTop: "6px" }}>
              <a
                id="mpl"
                href={mapLinkUrl()}
                target="_blank"
                rel="noopener"
                style={{ color: "var(--navy)", fontWeight: "600" }}
              >
                Abrir en Google Maps ↗
              </a>
            </p>
            <h3>¿Ya dejaste un equipo?</h3>
            <p>Consulta el estado de tu orden con tu número.</p>
            <div className="acts">
              <Link className="bt" to="/consulta">
                Consulta tu orden
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
