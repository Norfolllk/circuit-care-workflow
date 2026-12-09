import { Link } from "@tanstack/react-router";
import { useState } from "react";
const LOGO = "/electriwork-logo.jpg";

const on = { className: "on" } as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="hd">
      <div className="w">
        <Link to="/" style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <img src={LOGO} alt="Electriwork" />
          <span className="br">
            ELECTRIWORK<small>ELECTROMECÁNICA INDUSTRIAL</small>
          </span>
        </Link>
        <button id="mb" onClick={() => setOpen((o) => !o)}>
          ☰
        </button>
        <nav className={open ? "o" : undefined} onClick={() => setOpen(false)}>
          <Link to="/" activeOptions={{ exact: true }} activeProps={on}>
            Inicio
          </Link>
          <Link to="/servicios" activeProps={on}>
            Servicios
          </Link>
          <Link to="/nosotros" activeProps={on}>
            Nosotros
          </Link>
          <Link to="/contacto" activeProps={on}>
            Contacto
          </Link>
          <Link className="bt s cq" to="/consulta" activeProps={on}>
            🔎 Consulta tu orden
          </Link>
          <Link
            className="bt s"
            to="/login"
            style={{ marginLeft: "8px", color: "#fff" }}
            activeProps={on}
          >
            🔐 Portales
          </Link>
        </nav>
      </div>
    </header>
  );
}
