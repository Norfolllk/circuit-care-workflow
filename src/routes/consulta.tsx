import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Page, pageHead } from "@/components/sitio/Page";
import { useSession } from "@/components/sitio/SessionProvider";
import { ordenValida } from "@/lib/sitio/auth";

export const Route = createFileRoute("/consulta")({
  head: () =>
    pageHead(
      "Consulta tu orden · Electriwork",
      "Ingresa el número de tu orden para ver el estado de tu equipo, responder tu presupuesto y revisar tu informe.",
    ),
  component: Consulta,
});

function Consulta() {
  const { enter } = useSession();
  const [no, setNo] = useState("");
  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const consulta = () => {
    const n = no.trim();
    if (!ordenValida(n)) return setErr("Escribe el número de tu orden (solo dígitos).");
    setErr("");
    enter("cli", n, "", "consulta");
  };
  const demo = (n: string) => {
    setNo(n);
    ref.current?.focus();
  };
  return (
    <Page id="consulta">
      <div className="sc">
        <div className="w">
          <h2>Consulta tu orden</h2>
          <p className="intro">
            Ingresa el número de tu orden para ver el estado de tu equipo, responder tu presupuesto
            y revisar tu informe.
          </p>
          <div className="qc">
            <div className="qb">
              <input
                ref={ref}
                id="no"
                inputMode="numeric"
                placeholder="N.° de orden (prueba 1008)"
                value={no}
                onChange={(e) => setNo(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key == "Enter") consulta();
                }}
              />
              <button className="bt" onClick={consulta}>
                Consultar
              </button>
            </div>
            <p className="er" id="noe">
              {err}
            </p>
            <div className="qh">
              Órdenes de demostración:{" "}
              <button type="button" onClick={() => demo("1008")}>
                1008 · presupuesto por responder
              </button>
              <button type="button" onClick={() => demo("1010")}>
                1010 · entregada
              </button>
            </div>
          </div>
          <p className="intro" style={{ fontSize: "14px", marginTop: "18px" }}>
            ¿Eres parte del equipo de Electriwork? Entra desde{" "}
            <Link to="/login" style={{ color: "var(--navy)", fontWeight: "600" }}>
              Portales
            </Link>
            .
          </p>
        </div>
      </div>
    </Page>
  );
}
