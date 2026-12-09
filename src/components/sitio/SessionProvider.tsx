import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "@tanstack/react-router";
const LOGO = "/electriwork-logo.jpg";
import { checkPass, migrarDatos, setPass, type Rol } from "@/lib/sitio/auth";
import { readCookies, saveCookies, resetCookies, type CookiePrefs } from "@/lib/sitio/cookies";
import { EMP } from "@/lib/sitio/empresa";
import { subscribe } from "@/lib/sitio/realtime";

type Ctx = {
  rol: Rol | null;
  enter: (r: Rol, n?: string, tipo?: string, modo?: string) => void;
  toast: (t: string) => void;
  cookies: CookiePrefs | null;
  cookiesReady: boolean;
  setCookies: (p: CookiePrefs) => void;
  clearCookies: () => void;
};
const SessionCtx = createContext<Ctx | null>(null);
export const useSession = () => {
  const c = useContext(SessionCtx);
  if (!c) throw new Error("useSession fuera de SessionProvider");
  return c;
};

const INACTIVIDAD_MS = 18e5; // 30 min
const ROLES: Rol[] = ["tec", "jef", "ase", "adm", "dev", "cli"];

type EwWindow = Window & {
  __ew?: { r: Rol; n?: string; tipo?: string; modo?: string };
  ewLogo?: string;
  ewEMP?: typeof EMP;
  ewAct?: () => void;
  ewCheckPass?: (r: string, p: string) => boolean;
  ewSetPass?: (r: string, p: string) => void;
  ewBase?: () => string;
  ewDownloadCSV?: (name: string, text: string) => boolean;
  ewPrintReport?: (html: string) => boolean;
  ewLogout?: (msg?: unknown) => void;
};

export function SessionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [rol, setRol] = useState<Rol | null>(null);
  const [srcdoc, setSrcdoc] = useState("");
  const [toasts, setToasts] = useState<{ id: number; t: string }[]>([]);
  const [cookies, setCk] = useState<CookiePrefs | null>(null);
  const [cookiesReady, setReady] = useState(false);
  const last = useRef(Date.now());
  const plat = useRef<string | null>(null);

  const toast = useCallback((t: string) => {
    const id = Date.now() + Math.random();
    setToasts((x) => [...x, { id, t }]);
    setTimeout(() => setToasts((x) => x.filter((e) => e.id !== id)), 2800);
  }, []);

  const enter = useCallback((r: Rol, n?: string, tipo?: string, modo?: string) => {
    last.current = Date.now();
    (window as EwWindow).__ew = { r, n, tipo: tipo || "", modo: modo || "" };
    const show = (h: string) => {
      setRol(r);
      setSrcdoc(h + "<!--" + Date.now() + "-->");
      document.body.style.overflow = "hidden";
    };
    if (plat.current) show(plat.current);
    else
      fetch("/ew/portal.html")
        .then((x) => x.text())
        .then((t) => {
          plat.current = t;
          show(t);
        });
  }, []);

  const logout = useCallback(
    (msg?: unknown) => {
      setRol(null);
      setSrcdoc("");
      document.body.style.overflow = "";
      setCk(readCookies());
      if (window.location.hash) history.replaceState(null, "", window.location.pathname);
      void navigate({ to: "/" });
      if (typeof msg == "string") toast(msg);
    },
    [navigate, toast],
  );

  // Contrato con el portal (parent.ew*), igual que en el prototipo/unificado.
  useEffect(() => {
    const w = window as EwWindow;
    w.ewLogo = LOGO;
    w.ewEMP = EMP;
    w.ewAct = () => {
      last.current = Date.now();
    };
    w.ewCheckPass = checkPass;
    w.ewSetPass = setPass;
    w.ewBase = () => location.href.split("#")[0] ?? "";
    w.ewDownloadCSV = (name, text) => {
      try {
        const url = URL.createObjectURL(
          new Blob(["\ufeff" + text], { type: "text/csv;charset=utf-8;" }),
        );
        const a = document.createElement("a");
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(url);
          a.remove();
        }, 1500);
        return true;
      } catch {
        return false;
      }
    };
    w.ewPrintReport = (html) => {
      const pw = window.open("about:blank", "_blank");
      if (!pw) return false;
      pw.document.open();
      pw.document.write(html);
      pw.document.close();
      pw.focus();
      setTimeout(() => {
        try {
          pw.print();
        } catch {
          /* */
        }
      }, 400);
      return true;
    };
    w.ewLogout = logout;
  }, [logout]);

  // Actualización en tiempo real entre el sitio y los portales (mismo navegador).
  useEffect(() => {
    return subscribe(() => {
      const fr = document.getElementById("fr") as HTMLIFrameElement | null;
      const w = fr?.contentWindow as (Window & { syncStore?: () => void }) | null;
      try {
        w?.syncStore?.();
      } catch {
        /* portal aún no listo */
      }
    });
  }, []);

  // Migración de datos, cookies, acceso directo (?r= / #orden=) e inactividad.
  useEffect(() => {
    migrarDatos();
    setCk(readCookies());
    setReady(true);
    const q = new URLSearchParams(location.search);
    const r = q.get("r");
    const ho = location.hash.match(/^#orden=(\d+)/);
    const PAGES = [
      "servicios",
      "nosotros",
      "contacto",
      "consulta",
      "login",
      "cookies",
      "privacidad",
      "terminos",
    ];
    const hp = location.hash.slice(1);
    if (ho?.[1]) enter("cli", ho[1]);
    else if (hp == "inicio") void navigate({ to: "/", replace: true });
    else if (PAGES.includes(hp)) void navigate({ to: ("/" + hp) as "/login", replace: true });
    else if (r && (ROLES as string[]).includes(r)) enter(r as Rol, q.get("n") || undefined);
    const onHash = () => {
      const m = location.hash.match(/^#orden=(\d+)/);
      if (m?.[1]) enter("cli", m[1]);
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, [enter, navigate]);

  useEffect(() => {
    if (!rol) return;
    const id = setInterval(() => {
      if (Date.now() - last.current > INACTIVIDAD_MS)
        logout("Sesión cerrada por 30 min de inactividad");
    }, 15000);
    return () => clearInterval(id);
  }, [rol, logout]);

  const setCookies = (p: CookiePrefs) => {
    saveCookies(p);
    setCk(p);
    toast("Preferencias guardadas");
  };
  const clearCookies = () => {
    resetCookies();
    setCk(null);
  };

  return (
    <SessionCtx.Provider
      value={{ rol, enter, toast, cookies, cookiesReady, setCookies, clearCookies }}
    >
      {children}
      <iframe
        id="fr"
        title="Portal Electriwork"
        srcDoc={srcdoc}
        style={rol ? { display: "block" } : undefined}
      />
      {toasts.map((e) => (
        <div key={e.id} className="ts">
          {e.t}
        </div>
      ))}
    </SessionCtx.Provider>
  );
}
