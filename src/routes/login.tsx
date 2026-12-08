import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/electriwork_logo.jpg.asset.json";
import { LoginArt } from "@/components/sitio/LoginArt";
import { Page, pageHead } from "@/components/sitio/Page";
import { useSession } from "@/components/sitio/SessionProvider";
import { login, ordenValida } from "@/lib/sitio/auth";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): { t?: number } => (Number(s["t"]) == 1 ? { t: 1 } : {}),
  head: () => pageHead("Acceso a portales · Electriwork", "Cada área trabaja en su propio portal: Taller, Supervisión, Comercial, Administración y Cliente."),
  component: Login,
});

const DEMOS: [string, string, string, string][] = [
  ["luis", "tec123", "LM", "Técnico"],
  ["marco", "jef123", "MR", "Jefe de taller"],
  ["elena", "ase123", "ET", "Asesora comercial"],
  ["pablo", "adm123", "PV", "Administrador"],
];

function Login() {
  const { t } = Route.useSearch();
  const { enter } = useSession();
  const [tab, setTab] = useState(t == 1 ? 1 : 0);
  useEffect(() => setTab(t == 1 ? 1 : 0), [t]);
  const [lu, setLu] = useState("");
  const [lp, setLp] = useState("");
  const [le, setLe] = useState("");
  const [lo, setLo] = useState("");
  const [lce, setLce] = useState("");
  const lpRef = useRef<HTMLInputElement>(null);
  const loRef = useRef<HTMLInputElement>(null);

  const fill = (u: string, pw: string) => {
    setLu(u);
    setLp(pw);
    setLe("");
    lpRef.current?.focus();
  };
  const doLogin = () => {
    const r = login(lu, lp);
    if (!r.ok) return setLe(r.error);
    setLp("");
    setLe("");
    enter(r.rol);
  };
  const doCli = () => {
    const n = lo.trim();
    if (!ordenValida(n)) return setLce("Escribe el número de tu orden (solo dígitos).");
    setLce("");
    enter("cli", n);
  };

  return (
    <Page id="login">
      <div className="au">
        <div className="au-h">
          <div><span className="plate"><img src={logo.url} alt="Electriwork" /></span><h2>Acceso a portales</h2><p>Cada área trabaja en su propio portal: Taller, Supervisión, Comercial, Administración y Cliente. Elige un acceso de demostración o ingresa con tus credenciales.</p></div>
          <ul><li>Un portal distinto según tu rol y tus permisos</li><li>Órdenes con fotos de ingreso y salida</li><li>Seguimiento en línea para clientes</li></ul>
          <LoginArt />
        </div>
        <div className="au-r"><div className="pcard"><h2>Ingresar</h2><p className="mu">Toca un acceso para rellenar usuario y contraseña automáticamente.</p>
          <div className="tabs"><button className={tab == 0 ? "on" : undefined} onClick={() => setTab(0)}>Personal</button><button className={tab == 1 ? "on" : undefined} onClick={() => setTab(1)}>Cliente</button></div>
          <div id="t0" style={tab ? { display: "none" } : undefined}><label className="l">Personal del taller</label>
            <div className="cr">{DEMOS.map((d) => (<button key={d[0]} type="button" onClick={() => fill(d[0], d[1])}><span className="av">{d[2]}</span><span><b>{d[3]}</b><small>{d[0]} / {d[1]}</small></span></button>))}</div>
            <label>Usuario</label><input id="lu" autoComplete="username" value={lu} onChange={(e) => setLu(e.target.value)} />
            <label>Contraseña</label><input ref={lpRef} id="lp" type="password" value={lp} onChange={(e) => setLp(e.target.value)} onKeyDown={(e) => { if (e.key == "Enter") doLogin(); }} />
            <p className="er" id="le">{le}</p><button className="btn6" onClick={doLogin}>Entrar al portal</button>
            <p className="lk"><Link to="/consulta">Soy cliente: consulta tu orden</Link> · <Link to="/">← Volver al sitio</Link></p></div>
          <div id="t1" style={tab ? undefined : { display: "none" }}><label className="l">Órdenes de demostración</label>
            <div className="cr"><button type="button" onClick={() => { setLo("1008"); loRef.current?.focus(); }}><span className="av">🔎</span><span><b>Orden 1008</b><small>presupuesto por responder</small></span></button><button type="button" onClick={() => { setLo("1010"); loRef.current?.focus(); }}><span className="av">📦</span><span><b>Orden 1010</b><small>entregada</small></span></button></div>
            <label>Número de orden</label><input ref={loRef} id="lo" placeholder="Ej.: 1008" value={lo} onChange={(e) => setLo(e.target.value)} onKeyDown={(e) => { if (e.key == "Enter") doCli(); }} />
            <p className="er" id="lce">{lce}</p><button className="btn6" onClick={doCli}>Consultar</button></div>
        </div></div>
      </div>
    </Page>
  );
}
