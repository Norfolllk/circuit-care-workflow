import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, pageHead } from "@/components/sitio/Page";
import { TESTIMONIOS } from "@/lib/sitio/empresa";
export const Route = createFileRoute("/nosotros")({
  head: () =>
    pageHead(
      "Sobre nosotros · Electriwork",
      "Taller de electromecánica industrial especializado en motores, generadores y rebobinado.",
    ),
  component: Nosotros,
});

function Nosotros() {
  return (
    <Page id="nosotros">
      <div className="sc">
        <div className="w">
          <h2>Sobre nosotros</h2>
          <p className="intro">
            Somos un taller de electromecánica industrial especializado en motores, generadores y
            rebobinado. Brindamos rebobinaje, mantenimiento y reparación con procesos certificados y
            pruebas en banco, para que cada paro de operación dure lo mínimo. Combinamos experiencia
            técnica con un proceso trazable: cada equipo se registra, se fotografía, se prueba y se
            entrega con su informe, porque el cliente merece saber qué se hizo en su equipo y por
            qué.
          </p>
          <div className="g3">
            <div className="sv">
              <i>🎯</i>
              <h4>Misión</h4>
              <p>
                Mantener en marcha la producción de nuestros clientes devolviéndoles motores y
                generadores confiables, con trabajo técnico bien hecho y comunicación clara.
              </p>
            </div>
            <div className="sv">
              <i>🔭</i>
              <h4>Visión</h4>
              <p>
                Ser el aliado técnico de referencia en mantenimiento electromecánico, por la calidad
                de nuestras reparaciones y la transparencia de un proceso digital.
              </p>
            </div>
            <div className="sv">
              <i>🤝</i>
              <h4>Valores</h4>
              <p>
                Precisión y rigor técnico, honestidad en el presupuesto, cumplimiento, cuidado del
                equipo del cliente, trabajo en equipo y mejora continua.
              </p>
            </div>
          </div>
          <h3 className="sub">Nuestro enfoque</h3>
          <p className="intro" style={{ marginTop: "12px" }}>
            Materiales de alto desempeño, protocolos de seguridad y reportes técnicos claros. Cada
            orden se registra con evidencia fotográfica de ingreso y salida y pasa por tres filtros:
            técnico, jefe de taller y asesoría comercial.
          </p>
          <h3 className="sub">Por qué elegirnos</h3>
          <div className="g3">
            <div className="sv">
              <i>⏱️</i>
              <h4>Disponibilidad 24/7</h4>
              <p>Servicio en sitio y atención de emergencias fuera de horario.</p>
            </div>
            <div className="sv">
              <i>🧪</i>
              <h4>Pruebas en banco trifásico</h4>
              <p>
                Diagnóstico y pruebas de cada equipo en banco 220 / 380 / 440 V antes de entregarlo.
              </p>
            </div>
            <div className="sv">
              <i>🧾</i>
              <h4>Transparencia</h4>
              <p>
                Cotizaciones con desglose y alcance claro: aceptas, comentas o rechazas en línea.
              </p>
            </div>
            <div className="sv">
              <i>🛡️</i>
              <h4>Garantía y posventa</h4>
              <p>Garantía de servicio y soporte posventa en cada trabajo.</p>
            </div>
          </div>
          <h3 className="sub">Cómo está organizado el taller</h3>
          <div className="g3">
            <div className="sv">
              <i>🔧</i>
              <h4>Taller</h4>
              <p>Técnicos que reciben, desarman, rebobinan, montan y prueban cada equipo.</p>
            </div>
            <div className="sv">
              <i>🧰</i>
              <h4>Supervisión</h4>
              <p>Jefe de taller que revisa y aprueba cada orden antes del presupuesto.</p>
            </div>
            <div className="sv">
              <i>💼</i>
              <h4>Comercial</h4>
              <p>Asesoría, presupuesto con desglose y atención al cliente.</p>
            </div>
            <div className="sv">
              <i>🏢</i>
              <h4>Administración</h4>
              <p>Inventario, costos, personal y control de la operación.</p>
            </div>
          </div>
          <h3 className="sub">Nuestro método</h3>
          <div className="as lt">
            <div>
              <b>1</b>
              <h4>Registrar</h4>
              <p>Cada equipo entra con su expediente y fotos.</p>
            </div>
            <div>
              <b>2</b>
              <h4>Medir</h4>
              <p>Datos de placa, núcleo y pruebas.</p>
            </div>
            <div>
              <b>3</b>
              <h4>Revisar</h4>
              <p>Un segundo par de ojos aprueba el trabajo.</p>
            </div>
            <div>
              <b>4</b>
              <h4>Probar</h4>
              <p>Se verifica antes de entregar.</p>
            </div>
            <div>
              <b>5</b>
              <h4>Informar</h4>
              <p>El cliente recibe su informe.</p>
            </div>
          </div>
          <h3 className="sub">Lo que dicen nuestros clientes</h3>
          <div className="g3" id="tm">
            {TESTIMONIOS.map((t) => (
              <div className="sv" key={t[0]}>
                <i>💬</i>
                <h4>{t[0]}</h4>
                <p>“{t[1]}”</p>
              </div>
            ))}
          </div>
          <div className="acts" style={{ marginTop: "40px" }}>
            <Link className="bt" to="/contacto">
              Hablemos de tu equipo
            </Link>
            <Link className="bt n" to="/consulta">
              Consulta tu orden
            </Link>
          </div>
        </div>
      </div>
    </Page>
  );
}
