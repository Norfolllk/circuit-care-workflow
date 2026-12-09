import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, pageHead } from "@/components/sitio/Page";
import { EMP } from "@/lib/sitio/empresa";
export const Route = createFileRoute("/terminos")({
  head: () =>
    pageHead(
      "Términos de uso · Electriwork",
      "Términos de uso del sitio y los portales de Electriwork.",
    ),
  component: Terminos,
});

function Terminos() {
  return (
    <Page id="terminos">
      <div className="ph">
        <div className="w">
          <span className="tag">Legal</span>
          <h1>Términos de uso</h1>
        </div>
      </div>
      <div className="sec">
        <div className="w txt">
          <p>
            Al usar este sitio y los portales de Electriwork aceptas estos términos. Última
            actualización: diciembre de 2026.
          </p>
          <h3>Uso del sitio y los portales</h3>
          <p>
            Los portales son para clientes y personal autorizado. Cada persona es responsable de la
            confidencialidad de su contraseña y de la actividad realizada con su cuenta.
          </p>
          <h3>Presupuestos y propuestas</h3>
          <p>
            Los presupuestos se emiten en dólares y quedan sujetos a la aceptación del cliente a
            través de su propuesta. El alcance de cada trabajo es el indicado en el presupuesto
            aceptado.
          </p>
          <h3>Información del sitio</h3>
          <p>
            La información de servicios es referencial y puede actualizarse. Las cuentas y órdenes
            de demostración que aparecen en el acceso a portales son datos de ejemplo.
          </p>
          <h3>Datos personales y cookies</h3>
          <p>
            El tratamiento de tus datos se describe en la{" "}
            <Link to="/privacidad" style={{ color: "var(--navy)", fontWeight: "600" }}>
              Política de privacidad
            </Link>{" "}
            y el uso de almacenamiento local en la{" "}
            <Link to="/cookies" style={{ color: "var(--navy)", fontWeight: "600" }}>
              Política de cookies
            </Link>
            .
          </p>
          <h3>Cambios y contacto</h3>
          <p>
            Podemos actualizar estos términos; la fecha de la última versión aparece arriba. Para
            cualquier consulta escribe a {EMP.mail}.
          </p>
        </div>
      </div>
    </Page>
  );
}
