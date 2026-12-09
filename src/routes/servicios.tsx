import { createFileRoute } from "@tanstack/react-router";
import { Page, pageHead } from "@/components/sitio/Page";
import { useNavigate } from "@tanstack/react-router";
import { SV } from "@/lib/sitio/empresa";
export const Route = createFileRoute("/servicios")({
  head: () =>
    pageHead(
      "Servicios · Electriwork",
      "Soluciones para motores, generadores y bombas en entornos industriales.",
    ),
  component: Servicios,
});

function Servicios() {
  const navigate = useNavigate();
  return (
    <Page id="servicios">
      <div className="sc">
        <div className="w">
          <h2>Servicios</h2>
          <p className="intro">
            Soluciones para motores, generadores y bombas en entornos industriales.
          </p>
          <div className="g3" id="sv">
            {SV.map((s, i) => (
              <div className="sv" key={s[1]}>
                <i>{s[0]}</i>
                <h4>{s[1]}</h4>
                <p>{s[2]}</p>
                <button
                  className="bt s"
                  onClick={() => void navigate({ to: "/contacto", search: { s: i } })}
                >
                  Cotizar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
