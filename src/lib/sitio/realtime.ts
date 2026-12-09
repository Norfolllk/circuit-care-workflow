// Actualización en tiempo real entre el sitio y los portales del mismo navegador.
// Usa BroadcastChannel (inmediato) + storage (otras pestañas/iframes).
const KEYS = ["ewx3", "ewx2", "ew_reg", "ew_web", "ewpw_", "ewc_pw_"];

let bc: BroadcastChannel | null = null;
if (typeof window !== "undefined" && "BroadcastChannel" in window) {
  try {
    bc = new BroadcastChannel("electriwork");
  } catch {
    bc = null;
  }
}

export function publish(kind: string): void {
  try {
    bc?.postMessage({ kind, t: Date.now() });
  } catch {
    /* sin BroadcastChannel */
  }
}

export function subscribe(cb: (kind?: string) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (!e.key || KEYS.some((k) => e.key === k || e.key?.startsWith(k))) cb(e.key ?? undefined);
  };
  const onMsg = (e: MessageEvent) => {
    const kind = (e.data as { kind?: string } | null)?.kind;
    cb(kind);
  };
  window.addEventListener("storage", onStorage);
  bc?.addEventListener("message", onMsg as EventListener);
  return () => {
    window.removeEventListener("storage", onStorage);
    bc?.removeEventListener("message", onMsg as EventListener);
  };
}
