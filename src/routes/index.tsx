import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, pageHead } from "@/components/sitio/Page";
import { useEffect, useState } from "react";
import { Icon } from "@/components/sitio/Icon";
import { PORTALES } from "@/lib/sitio/empresa";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Electriwork · Electromecánica Industrial",
      "Rebobinaje de motores y generadores, banco de pruebas trifásico y servicio en sitio 24/7.",
    ),
  component: Inicio,
});

// Contador animado de las cifras (count() del prototipo).
function Counter({ n }: { n: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let i = 0;
    const f = setInterval(() => {
      i += Math.ceil(n / 40);
      if (i >= n) {
        i = n;
        clearInterval(f);
      }
      setV(i);
    }, 30);
    return () => clearInterval(f);
  }, [n]);
  return <b>{v}</b>;
}

// Lecturas del banco de pruebas que cambian cada 900 ms.
function useGauges() {
  const [g, setG] = useState<{ v: number | string; a: string | number; r: number | string }>({
    v: 440,
    a: 0,
    r: 0,
  });
  useEffect(() => {
    const id = setInterval(() => {
      setG({
        r: 1750 + Math.round(Math.random() * 20),
        a: (88 + Math.random() * 3).toFixed(1),
        v: [438, 440, 441, 439][Math.floor(Math.random() * 4)] ?? 440,
      });
    }, 900);
    return () => clearInterval(id);
  }, []);
  return g;
}

function Inicio() {
  const g = useGauges();
  return (
    <Page id="inicio">
      <div className="hero">
        <div className="w">
          <div>
            <span className="tag">Motores · Generadores · Rebobinaje</span>
            <h1>
              Tu planta <em>no se detiene.</em> Nosotros la reenergizamos.
            </h1>
            <p>
              Rebobinado y mantenimiento de motores y generadores AC/DC, banco de pruebas trifásico
              y servicio en sitio 24/7. Cada equipo sale probado, documentado y con garantía.
            </p>
            <div className="acts">
              <Link className="bt" to="/servicios">
                Ver servicios
              </Link>
              <Link className="bt g" to="/contacto">
                Solicitar diagnóstico
              </Link>
            </div>
          </div>
          <svg className="rot" viewBox="0 0 400 400">
            <g className="sp2">
              <circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="#6B8CA3"
                strokeWidth="10"
                strokeDasharray="60 22"
                opacity=".55"
              />
            </g>
            <circle cx="200" cy="200" r="168" fill="none" stroke="#1F3A8F" strokeWidth="4" />
            <g className="sp">
              <path id="tooth" d="M200 40l22 40h-44z" fill="#4E7388" />
              <g fill="#4E7388">
                <use href="#tooth" transform="rotate(30 200 200)" />
                <use href="#tooth" transform="rotate(60 200 200)" />
                <use href="#tooth" transform="rotate(90 200 200)" />
                <use href="#tooth" transform="rotate(120 200 200)" />
                <use href="#tooth" transform="rotate(150 200 200)" />
                <use href="#tooth" transform="rotate(180 200 200)" />
                <use href="#tooth" transform="rotate(210 200 200)" />
                <use href="#tooth" transform="rotate(240 200 200)" />
                <use href="#tooth" transform="rotate(270 200 200)" />
                <use href="#tooth" transform="rotate(300 200 200)" />
                <use href="#tooth" transform="rotate(330 200 200)" />
              </g>
              <circle cx="200" cy="200" r="122" fill="#4E7388" />
              <circle
                cx="200"
                cy="200"
                r="104"
                fill="none"
                stroke="#D9823B"
                strokeWidth="16"
                strokeDasharray="9 5"
              />
              <circle cx="200" cy="200" r="78" fill="#0A1128" stroke="#3A9DB8" strokeWidth="3" />
            </g>
            <circle cx="200" cy="200" r="28" fill="#D9823B" />
            <text
              x="200"
              y="207"
              textAnchor="middle"
              fontFamily="Bahnschrift,Arial"
              fontWeight="800"
              fontSize="20"
              fill="#0A1128"
            >
              EW
            </text>
          </svg>
        </div>
      </div>
      <div className="w">
        <div className="gau">
          <div>
            <small>VOLTAJE BANCO</small>
            <b id="gv">{g.v}</b> V
          </div>
          <div>
            <small>CORRIENTE</small>
            <b id="ga">{g.a}</b> A
          </div>
          <div>
            <small>VELOCIDAD</small>
            <b id="gr">{g.r}</b> RPM
          </div>
          <div>
            <small>ATENCIÓN</small>
            <b>24/7</b>
          </div>
        </div>
      </div>
      <div className="sec">
        <div className="w">
          <span className="tag">Qué hacemos</span>
          <h2>
            Ingeniería de taller,
            <br />
            precisión de laboratorio
          </h2>
          <p className="lead">
            Del megado al banco trifásico: un proceso trazable donde cada orden tiene fotos de
            ingreso y salida, revisión técnica y presupuesto transparente.
          </p>
          <div className="g3">
            <div className="pl">
              <i>01</i>
              <h3>Rebobinaje de motores AC/DC</h3>
              <ul>
                <li>Megado y evaluación</li>
                <li>Aislantes y cobre certificado</li>
                <li>Barnizado, curado y pruebas</li>
              </ul>
            </div>
            <div className="pl">
              <i>02</i>
              <h3>Generadores hasta 1500 kW</h3>
              <ul>
                <li>Estatores y rotores</li>
                <li>Pruebas Hi-Pot y balanceo</li>
                <li>Validación en banco</li>
              </ul>
            </div>
            <div className="pl">
              <i>03</i>
              <h3>Servicio en sitio 24/7</h3>
              <ul>
                <li>Diagnóstico in situ</li>
                <li>Montaje y desmontaje</li>
                <li>Alineación láser</li>
              </ul>
            </div>
          </div>
          <div className="st">
            <div>
              <Counter n={2000} />
              <small>HP máx. mantenimiento</small>
            </div>
            <div>
              <Counter n={1500} />
              <small>kW generadores</small>
            </div>
            <div>
              <Counter n={24} />
              <small>horas / 7 días</small>
            </div>
            <div>
              <Counter n={440} />
              <small>V banco trifásico</small>
            </div>
          </div>
        </div>
      </div>
      <div className="sc dk">
        <div className="w">
          <h2>Así trabajamos</h2>
          <div className="as">
            <div>
              <b>1</b>
              <h4>Recepción y diagnóstico</h4>
              <p>Registramos el equipo con fotos y datos de placa.</p>
            </div>
            <div>
              <b>2</b>
              <h4>Presupuesto claro</h4>
              <p>Recibes la propuesta para aceptarla, comentarla o rechazarla.</p>
            </div>
            <div>
              <b>3</b>
              <h4>Reparación y pruebas</h4>
              <p>Rebobinado, mecánica y pruebas finales documentadas.</p>
            </div>
            <div>
              <b>4</b>
              <h4>Entrega con informe</h4>
              <p>Recibes el equipo y su informe técnico imprimible.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="sec px">
        <div className="w">
          <div className="lab">Accesos</div>
          <h2>Portales Electriwork</h2>
          <p className="lead">
            Cada persona entra con su rol y ve solo lo que le corresponde. Los costos son
            confidenciales.
          </p>
          <div className="ac" id="pts">
            {PORTALES.map((p, i) => (
              <Link key={p[1]} to="/login" search={i == 4 ? { t: 2 } : { t: 1 }}>
                <div className="ico">
                  <Icon n={p[0]} />
                </div>
                <b>{p[1]}</b>
                <small>{p[2]}</small>
                <em>Entrar →</em>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="sec">
        <div className="w">
          <div className="cta">
            <h3>¿Tu generador necesita mantenimiento o rebobinado? Evita el paro de producción.</h3>
            <Link className="bt" to="/contacto">
              Solicita tu diagnóstico
            </Link>
          </div>
        </div>
      </div>
    </Page>
  );
}
