import { Link } from "@tanstack/react-router";
import { useSession } from "./SessionProvider";

export function CookieBanner() {
  const { cookies, cookiesReady, rol, setCookies } = useSession();
  if (!cookiesReady || cookies || rol) return null;
  return (
    <div id="ck" style={{ display: "block" }}>
      <b>🍪 Cookies</b>
      <p>
        Usamos almacenamiento local necesario y, con tu permiso, analítico.{" "}
        <Link to="/cookies" style={{ color: "var(--cu2)" }}>
          Más info
        </Link>
      </p>
      <div className="acts">
        <button className="bt s" onClick={() => setCookies({ a: 1, k: 1 })}>
          Aceptar todas
        </button>
        <button className="bt s g" onClick={() => setCookies({ a: 0, k: 0 })}>
          Solo necesarias
        </button>
      </div>
    </div>
  );
}
