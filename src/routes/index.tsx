import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Electriwork · Electromecánica Industrial" },
      { name: "description", content: "Rebobinaje de motores y generadores, banco de pruebas trifásico y servicio en sitio 24/7." },
      { property: "og:title", content: "Electriwork · Electromecánica Industrial" },
      { property: "og:description", content: "Rebobinaje de motores y generadores, banco de pruebas trifásico y servicio en sitio 24/7." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Fase A: el prototipo de referencia se sirve tal cual desde public/ew (sitio + portales).
function Index() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    setSrc(`/ew/sitio.html${window.location.search}${window.location.hash}`);
  }, []);

  const onLoad = () => {
    const w = ref.current?.contentWindow;
    if (!w) return;
    const sync = () => {
      const url = `${window.location.pathname}${w.location.search}${w.location.hash}`;
      window.history.replaceState(null, "", url);
      document.title = w.document.title;
    };
    w.addEventListener("hashchange", sync);
    sync();
  };

  return src ? (
    <iframe
      ref={ref}
      src={src}
      onLoad={onLoad}
      title="Electriwork"
      className="fixed inset-0 h-full w-full border-0"
    />
  ) : null;
}
