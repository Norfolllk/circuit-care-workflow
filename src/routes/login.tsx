import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
const LOGO = "/electriwork-logo.jpg";
import { LoginArt } from "@/components/sitio/LoginArt";
import { Page, pageHead } from "@/components/sitio/Page";
import { useSession } from "@/components/sitio/SessionProvider";
import { login, ordenValida } from "@/lib/sitio/auth";
import { buscarCuenta, cambiarPass, registrar, type Cuenta, type Tipo } from "@/lib/sitio/cuentas";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): { t?: number } => {
    const n = Number(s["t"]);
    return n === 0 || n === 1 || n === 2 ? { t: n } : {};
  },
  head: () =>
    pageHead(
      "Acceso a portales · Electriwork",
      "Cada área trabaja en su propio portal: Taller, Supervisión, Comercial, Administración y Cliente.",
    ),
  component: Login,
});

const DEMOS: [string, string, string, string, string][] = [
  ["luis", "tec123", "https://randomuser.me/api/portraits/men/32.jpg", "Técnico", "Luis Mora"],
  [
    "marco",
    "jef123",
    "https://randomuser.me/api/portraits/men/52.jpg",
    "Jefe de taller",
    "Marco Ruiz",
  ],
  [
    "elena",
    "ase123",
    "https://randomuser.me/api/portraits/women/68.jpg",
    "Asesora comercial",
    "Elena Torres",
  ],
  [
    "pablo",
    "adm123",
    "https://randomuser.me/api/portraits/men/11.jpg",
    "Administrador",
    "Pablo Viteri",
  ],
  [
    "dev",
    "dev123",
    "https://randomuser.me/api/portraits/men/85.jpg",
    "Desarrollador",
    "Desarrollador",
  ],
];

const foto = (n: string) => `https://picsum.photos/seed/EW${n}/80/80`;

function Login() {
  const { t } = Route.useSearch();
  const { enter, toast } = useSession();
  const [tab, setTab] = useState<number>(typeof t == "number" ? t : 1);
  useEffect(() => setTab(typeof t == "number" ? t : 1), [t]);

  const [lu, setLu] = useState("");
  const [lp, setLp] = useState("");
  const [le, setLe] = useState("");
  const [lo, setLo] = useState("");
  const [lce, setLce] = useState("");
  const lpRef = useRef<HTMLInputElement>(null);
  const loRef = useRef<HTMLInputElement>(null);

  // Registro
  const [rgTipo, setRgTipo] = useState<Tipo>("juridica");
  const [rgNombre, setRgNombre] = useState("");
  const [rgPersona, setRgPersona] = useState("");
  const [rgMail, setRgMail] = useState("");
  const [rgTel, setRgTel] = useState("");
  const [rgP1, setRgP1] = useState("");
  const [rgP2, setRgP2] = useState("");
  const [rgErr, setRgErr] = useState("");
  const [rgOk, setRgOk] = useState("");

  // Recuperación
  const [recOpen, setRecOpen] = useState(false);
  const [recId, setRecId] = useState("");
  const [recTarget, setRecTarget] = useState<Cuenta | null>(null);
  const [recP1, setRecP1] = useState("");
  const [recP2, setRecP2] = useState("");
  const [recErr, setRecErr] = useState("");
  const [recOk, setRecOk] = useState("");

  const fill = (u: string, pw: string) => {
    setLu(u);
    setLp(pw);
    setLe("");
    const r = login(u, pw);
    if (!r.ok) {
      lpRef.current?.focus();
      setLe(r.error);
      return;
    }
    setLp("");
    enter(r.rol);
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
  const doReg = () => {
    setRgErr("");
    setRgOk("");
    if (rgP1 !== rgP2) return setRgErr("Las contraseñas no coinciden.");
    const r = registrar({
      tipo: rgTipo,
      nombre: rgNombre,
      persona: rgPersona,
      correo: rgMail,
      tel: rgTel,
      pass: rgP1,
    });
    if (!r.ok) return setRgErr(r.error);
    setRgOk(
      r.tipo == "juridica"
        ? `Cuenta creada. Ingresa como Persona jurídica con el correo ${rgMail.trim().toLowerCase()}.`
        : "Cuenta creada. Consulta tus órdenes con tu N.º de orden.",
    );
    setRgNombre("");
    setRgPersona("");
    setRgMail("");
    setRgTel("");
    setRgP1("");
    setRgP2("");
    setTab(2);
  };
  const recShow = () => {
    setRecOpen(true);
    setRecId("");
    setRecTarget(null);
    setRecP1("");
    setRecP2("");
    setRecErr("");
    setRecOk("");
  };
  const recFind = () => {
    setRecErr("");
    setRecOk("");
    const c = buscarCuenta(recId);
    if (!c) return setRecErr("No encontramos una cuenta con ese usuario o correo.");
    setRecTarget(c);
    setRecOk(
      "Cuenta encontrada: " +
        (c.tipo == "staff" ? "personal (" + c.key + ")" : "cliente (" + c.mail + ")") +
        ". Define tu nueva contraseña.",
    );
  };
  const recReset = () => {
    if (!recTarget) return;
    setRecErr("");
    if (recP1 !== recP2) return setRecErr("Las contraseñas no coinciden.");
    const r = cambiarPass(recTarget, recP1);
    if (!r.ok) return setRecErr(r.error);
    setRecOk("Contraseña actualizada. Ya puedes ingresar con tu nueva contraseña.");
    setRecTarget(null);
    toast("Contraseña actualizada");
  };

  return (
    <Page id="login">
      <div className="au">
        <div className="au-h">
          <div>
            <span className="plate">
              <img src={LOGO} alt="Electriwork" />
            </span>
            <h2>Acceso a portales</h2>
            <p>
              Cada área trabaja en su propio portal: Taller, Supervisión, Comercial, Administración
              y Cliente. Elige un acceso de demostración o ingresa con tus credenciales.
            </p>
          </div>
          <ul>
            <li>Un portal distinto según tu rol y tus permisos</li>
            <li>Órdenes con fotos de ingreso y salida</li>
            <li>Seguimiento en línea para clientes</li>
          </ul>
          <LoginArt />
        </div>
        <div className="au-r">
          <div className="pcard">
            <h2>Ingresar</h2>
            <p className="mu">Toca un acceso para entrar al portal automáticamente.</p>
            <div className="tabs">
              <button className={tab == 0 ? "on" : undefined} onClick={() => setTab(0)}>
                Registrarse
              </button>
              <button className={tab == 1 ? "on" : undefined} onClick={() => setTab(1)}>
                Personal
              </button>
              <button className={tab == 2 ? "on" : undefined} onClick={() => setTab(2)}>
                Cliente
              </button>
            </div>

            <div id="tReg" style={tab == 0 ? undefined : { display: "none" }}>
              <label className="l">Crear cuenta de cliente</label>
              <p style={{ margin: "4px 0 6px", fontSize: 13, color: "#667085" }}>
                Regístrate para consultar tus órdenes. La cuenta de empresa permite ver todas las
                órdenes de la empresa.
              </p>
              <label>Tipo de cuenta</label>
              <select value={rgTipo} onChange={(e) => setRgTipo(e.target.value as Tipo)}>
                <option value="juridica">Persona jurídica (empresa)</option>
                <option value="natural">Persona natural</option>
              </select>
              <label>Nombre o razón social *</label>
              <input value={rgNombre} onChange={(e) => setRgNombre(e.target.value)} />
              <label>Persona de contacto (empresa)</label>
              <input value={rgPersona} onChange={(e) => setRgPersona(e.target.value)} />
              <label>Correo *</label>
              <input type="email" value={rgMail} onChange={(e) => setRgMail(e.target.value)} />
              <label>Teléfono / WhatsApp *</label>
              <input value={rgTel} onChange={(e) => setRgTel(e.target.value)} />
              <label>Contraseña (mín. 8) *</label>
              <input type="password" value={rgP1} onChange={(e) => setRgP1(e.target.value)} />
              <label>Repetir contraseña *</label>
              <input type="password" value={rgP2} onChange={(e) => setRgP2(e.target.value)} />
              <p className="er">{rgErr}</p>
              {rgOk ? (
                <p style={{ color: "#1F6B3A", fontWeight: 600, marginTop: 8 }}>{rgOk}</p>
              ) : null}
              <button className="btn6" onClick={doReg}>
                Crear cuenta
              </button>
              <p className="lk">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    recShow();
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </p>
              <p className="lk">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setTab(2);
                  }}
                >
                  Ya tengo cuenta: ingresar
                </a>{" "}
                · <Link to="/">← Volver al sitio</Link>
              </p>
            </div>

            <div id="t0" style={tab == 1 ? undefined : { display: "none" }}>
              <label className="l">Personal del taller</label>
              <div className="cr">
                {DEMOS.filter((d) => d[0] !== "dev").map((d) => (
                  <button key={d[0]} type="button" onClick={() => fill(d[0], d[1])}>
                    <img
                      className="av"
                      src={d[2]}
                      alt=""
                      style={{ objectFit: "cover" }}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = foto(d[0]);
                      }}
                    />
                    <span>
                      <b>{d[3]}</b>
                      <small>
                        {d[0]} / {d[1]}
                      </small>
                    </span>
                  </button>
                ))}
              </div>
              <label>Usuario</label>
              <input
                id="lu"
                autoComplete="username"
                value={lu}
                onChange={(e) => setLu(e.target.value)}
              />
              <label>Contraseña</label>
              <input
                ref={lpRef}
                id="lp"
                type="password"
                value={lp}
                onChange={(e) => setLp(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key == "Enter") doLogin();
                }}
              />
              <p className="er" id="le">
                {le}
              </p>
              <button className="btn6" onClick={doLogin}>
                Entrar al portal
              </button>
              <p className="lk">
                <Link to="/consulta">Soy cliente: consulta tu orden</Link> ·{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    recShow();
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </a>{" "}
                · <Link to="/">← Volver al sitio</Link>
              </p>
            </div>

            <div id="t1" style={tab == 2 ? undefined : { display: "none" }}>
              <label className="l">Tipo de cliente</label>
              <div className="cr">
                <button type="button" onClick={() => loRef.current?.focus()}>
                  <span className="av">👤</span>
                  <span>
                    <b>Persona natural</b>
                    <small>Consultar con el número de orden</small>
                  </span>
                </button>
                <button type="button" onClick={() => enter("cli", "", "jur")}>
                  <span className="av">🏢</span>
                  <span>
                    <b>Persona jurídica</b>
                    <small>Entrar con la cuenta de la empresa</small>
                  </span>
                </button>
              </div>
              <label className="l" style={{ margin: "12px 0 6px" }}>
                Órdenes de demostración
              </label>
              <div className="cr">
                <button
                  type="button"
                  onClick={() => {
                    setLo("1008");
                    loRef.current?.focus();
                  }}
                >
                  <span className="av">🔎</span>
                  <span>
                    <b>Orden 1008</b>
                    <small>presupuesto por responder</small>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLo("1010");
                    loRef.current?.focus();
                  }}
                >
                  <span className="av">📦</span>
                  <span>
                    <b>Orden 1010</b>
                    <small>entregada</small>
                  </span>
                </button>
              </div>
              <label>Número de orden</label>
              <input
                ref={loRef}
                id="lo"
                placeholder="Ej.: 1008"
                value={lo}
                onChange={(e) => setLo(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key == "Enter") doCli();
                }}
              />
              <p className="er" id="lce">
                {lce}
              </p>
              <button className="btn6" onClick={doCli}>
                Consultar
              </button>
              <p className="lk" style={{ marginTop: 8 }}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    recShow();
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {recOpen ? (
        <div
          className="ov"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRecOpen(false);
          }}
        >
          <div className="md" style={{ maxWidth: 480 }}>
            <h3
              style={{ font: "800 22px var(--h)", textTransform: "uppercase", color: "var(--ink)" }}
            >
              Recuperar contraseña
            </h3>
            <p style={{ color: "#667085", margin: "4px 0 10px" }}>
              Escribe tu usuario (personal) o el correo de tu cuenta de cliente.
            </p>
            {!recTarget ? (
              <>
                <label>Usuario o correo</label>
                <input
                  value={recId}
                  onChange={(e) => setRecId(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key == "Enter") recFind();
                  }}
                />
                <p className="er">{recErr}</p>
                {recOk ? <p style={{ color: "#1F6B3A", fontWeight: 600 }}>{recOk}</p> : null}
                <button className="bt" style={{ width: "100%" }} onClick={recFind}>
                  Buscar cuenta
                </button>
              </>
            ) : (
              <>
                <p style={{ color: "#1F6B3A", fontWeight: 600 }}>{recOk}</p>
                <label>Nueva contraseña (mín. 8)</label>
                <input type="password" value={recP1} onChange={(e) => setRecP1(e.target.value)} />
                <label>Repetir nueva contraseña</label>
                <input type="password" value={recP2} onChange={(e) => setRecP2(e.target.value)} />
                <p className="er">{recErr}</p>
                <button className="bt" style={{ width: "100%" }} onClick={recReset}>
                  Cambiar contraseña
                </button>
              </>
            )}
            <div style={{ marginTop: 10, textAlign: "right" }}>
              <button className="bt n" onClick={() => setRecOpen(false)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </Page>
  );
}
