import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Page, pageHead } from "@/components/sitio/Page";
import { useSession } from "@/components/sitio/SessionProvider";
import { EMP } from "@/lib/sitio/empresa";

export const Route = createFileRoute("/cookies")({
  head: () =>
    pageHead(
      "Política de cookies · Electriwork",
      "Cómo usamos el almacenamiento local y cómo cambiar tus preferencias.",
    ),
  component: Cookies,
});

function Cookies() {
  const { cookies, setCookies, clearCookies } = useSession();
  const [ca, setCa] = useState(false);
  const [cmk, setCmk] = useState(false);
  useEffect(() => {
    if (cookies) {
      setCa(!!cookies.a);
      setCmk(!!cookies.k);
    }
  }, [cookies]);
  return (
    <Page id="cookies">
      <div className="ph">
        <div className="w">
          <span className="tag">Legal</span>
          <h1>Política de cookies</h1>
        </div>
      </div>
      <div className="sec">
        <div className="w txt">
          <p>
            Usamos almacenamiento local en tu navegador para que el sitio funcione y para recordar
            tus preferencias. Puedes cambiar tu elección cuando quieras.
          </p>
          <h3>¿Qué son las cookies?</h3>
          <p>
            Son pequeños datos que el sitio guarda en tu navegador para recordar tus preferencias y
            entender cómo se usa.
          </p>
          <h3>Tipos</h3>
          <p>
            <b>Necesarias:</b> sesión de los portales y preferencia de cookies. Siempre activas.
          </p>
          <p>
            <b>Analíticas:</b> miden visitas de forma agregada para mejorar el sitio.
          </p>
          <p>
            <b>Marketing:</b> medición de campañas. Desactivadas por defecto.
          </p>
          <h3>Tus preferencias</h3>
          <p>
            <label style={{ display: "inline" }}>
              <input
                type="checkbox"
                id="ca"
                style={{ width: "auto" }}
                checked={ca}
                onChange={(e) => setCa(e.target.checked)}
              />{" "}
              Analíticas
            </label>{" "}
            &nbsp;{" "}
            <label style={{ display: "inline" }}>
              <input
                type="checkbox"
                id="cmk"
                style={{ width: "auto" }}
                checked={cmk}
                onChange={(e) => setCmk(e.target.checked)}
              />{" "}
              Marketing
            </label>
          </p>
          <div className="acts">
            <button className="bt" onClick={() => setCookies({ a: +ca, k: +cmk })}>
              Guardar preferencias
            </button>
            <button className="bt n" onClick={clearCookies}>
              Borrar mi elección
            </button>
          </div>
          <h3>Responsable y contacto</h3>
          <p>
            Electriwork · {EMP.mail}. Esta política puede actualizarse; revisa la fecha de la última
            versión: diciembre de 2026.
          </p>
        </div>
      </div>
    </Page>
  );
}
