import { createFileRoute } from "@tanstack/react-router";
import { Page, pageHead } from "@/components/sitio/Page";
import { EMP } from "@/lib/sitio/empresa";
export const Route = createFileRoute("/privacidad")({
  head: () =>
    pageHead(
      "Política de privacidad · Electriwork",
      "Cómo tratamos los datos de clientes, equipos y fotografías de las órdenes.",
    ),
  component: Privacidad,
});

function Privacidad() {
  return (
    <Page id="privacidad">
      <div className="ph">
        <div className="w">
          <span className="tag">Legal</span>
          <h1>Política de privacidad</h1>
        </div>
      </div>
      <div className="sec">
        <div className="w txt">
          <p>
            Tratamos los datos de clientes, equipos y fotografías de las órdenes de trabajo solo
            para prestar el servicio, según la normativa de protección de datos personales
            aplicable. Última actualización: diciembre de 2026.
          </p>
          <h3>Qué datos recopilamos</h3>
          <p>
            Nombre, correo, teléfono y los datos de tus equipos (marca, potencia, evidencias
            fotográficas con fecha y hora) y el presupuesto de cada orden.
          </p>
          <h3>Para qué los usamos</h3>
          <p>
            Gestionar tu orden, comunicarnos contigo, emitir presupuestos e informes y cumplir
            obligaciones legales. No vendemos tus datos.
          </p>
          <h3>Confidencialidad de costos</h3>
          <p>
            Los costos de materiales y márgenes solo los ve la administración. Técnicos y clientes
            no los ven.
          </p>
          <h3>Seguridad</h3>
          <p>
            El acceso a los portales requiere credenciales, cada rol ve solo la información que
            necesita y la sesión se cierra por inactividad.
          </p>
          <h3>Tus derechos</h3>
          <p>
            Puedes solicitar acceso, corrección o eliminación de tus datos escribiendo a {EMP.mail}.
          </p>
        </div>
      </div>
    </Page>
  );
}
