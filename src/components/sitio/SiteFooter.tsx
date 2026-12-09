import { Link } from "@tanstack/react-router";
import { EMP, WA } from "@/lib/sitio/empresa";

export function SiteFooter() {
  return (
    <footer className="ft" id="ft">
      <div className="w">
        <div>
          <h4>ELECTRIWORK</h4>
          <p>
            Mantenimiento preventivo y correctivo de motores, generadores y rebobinaje. Atención
            24/7.
          </p>
        </div>
        <div>
          <h4>Sitio</h4>
          <Link to="/">Inicio</Link>
          <Link to="/servicios">Servicios</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/consulta">Consulta tu orden</Link>
          <Link to="/login">Portales</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <Link to="/cookies">Política de cookies</Link>
          <Link to="/privacidad">Política de privacidad</Link>
          <Link to="/terminos">Términos de uso</Link>
        </div>
        <div>
          <h4>Contacto</h4>
          <p>
            📍 {EMP.dir}, {EMP.ciudad}
          </p>
          <p>📞 {EMP.tel}</p>
          <p>✉️ {EMP.mail}</p>
          <p>🕗 L–V 08:30–18:00 · Sáb 09:00–13:00</p>
        </div>
      </div>
      <div className="cp">
        © 2026 Electriwork · Todos los derechos reservados ·{" "}
        <Link to="/cookies" style={{ display: "inline" }}>
          Cookies
        </Link>{" "}
        ·{" "}
        <Link to="/privacidad" style={{ display: "inline" }}>
          Privacidad
        </Link>{" "}
        ·{" "}
        <Link to="/terminos" style={{ display: "inline" }}>
          Términos
        </Link>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      className="wa"
      id="wab"
      target="_blank"
      rel="noopener"
      href={
        "https://wa.me/" + WA + "?text=" + encodeURIComponent("Hola, necesito asistencia técnica.")
      }
    >
      💬
    </a>
  );
}
