import { useEffect, type ReactNode } from "react";

// Equivale a <section class="pg on">: aparece con la animación "fi" y sube al inicio.
export function Page({ id, children }: { id: string; children: ReactNode }) {
  useEffect(() => {
    scrollTo(0, 0);
  }, []);
  return (
    <section className="pg on" id={"p-" + id}>
      {children}
    </section>
  );
}

export const pageHead = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
