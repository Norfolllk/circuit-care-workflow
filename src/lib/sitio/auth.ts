import { lsGet, lsSet } from "./storage";

export type Rol = "tec" | "jef" | "ase" | "adm" | "dev" | "cli";

// Cuentas de demostración del prototipo: usuario -> [contraseña, rol]
export const U: Record<string, [string, Exclude<Rol, "cli">]> = {
  luis: ["tec123", "tec"],
  marco: ["jef123", "jef"],
  elena: ["ase123", "ase"],
  pablo: ["adm123", "adm"],
  dev: ["dev123", "dev"],
};
const UN: Record<string, string> = {
  luis: "Luis Mora",
  marco: "Marco Ruiz",
  elena: "Elena Torres",
  pablo: "Pablo Viteri",
  dev: "Desarrollador",
};

export const MAX_INTENTOS = 5;
export const BLOQUEO_MS = 9e5; // 15 min

type Lock = { n: number; u: number };
const lock = (): Lock => {
  try {
    return JSON.parse(lsGet("ewl_p") || '{"n":0,"u":0}') as Lock;
  } catch {
    return { n: 0, u: 0 };
  }
};

const passOf = (u: string) => lsGet("ewpw_" + u) || U[u]?.[0];

function activo(u: string): boolean {
  try {
    const j = JSON.parse(lsGet("ewx3") || lsGet("ew1") || "null") as unknown;
    if (!Array.isArray(j)) return true;
    const emps = j[2] as { nombre: string; estado: string }[] | undefined;
    return !(emps && emps.some((e) => e.nombre == UN[u] && e.estado == "Inactivo"));
  } catch {
    return true;
  }
}

// Migración del almacén viejo del proyecto (ew1/ew2) al del portal del unificado (ewx3/ewx2).
export function migrarDatos(): void {
  try {
    if (!lsGet("ewx3")) {
      const v = lsGet("ew1");
      if (v) lsSet("ewx3", v);
    }
    if (!lsGet("ewx2")) {
      const v = lsGet("ew2");
      if (v) lsSet("ewx2", v);
    }
  } catch {
    /* sin almacenamiento */
  }
}

export type LoginResult = { ok: true; rol: Rol } | { ok: false; error: string };

export function login(usuario: string, pass: string, now = Date.now()): LoginResult {
  const u = usuario.trim().toLowerCase();
  const a = lock();
  if (a.u > now)
    return {
      ok: false,
      error: `Cuenta bloqueada. Intenta en ${Math.ceil((a.u - now) / 60000)} min.`,
    };
  const cuenta = U[u];
  if (cuenta && passOf(u) == pass) {
    if (!activo(u))
      return { ok: false, error: "Tu cuenta está desactivada. Contacta al administrador." };
    lsSet("ewl_p", JSON.stringify({ n: 0, u: 0 }));
    return { ok: true, rol: cuenta[1] };
  }
  a.n++;
  let error: string;
  if (a.n >= MAX_INTENTOS) {
    a.u = now + BLOQUEO_MS;
    a.n = 0;
    error = "5 intentos fallidos: cuenta bloqueada 15 minutos.";
  } else error = `Credenciales incorrectas (intento ${a.n} de 5).`;
  lsSet("ewl_p", JSON.stringify(a));
  return { ok: false, error };
}

const userOfRole = (r: string) => Object.keys(U).find((k) => U[k]?.[1] == r);
export function checkPass(r: string, p: string): boolean {
  const u = userOfRole(r);
  return !!u && p == passOf(u);
}
export function setPass(r: string, p: string): void {
  const u = userOfRole(r);
  if (u) lsSet("ewpw_" + u, p);
}

export const ordenValida = (n: string) => /^\d{3,6}$/.test(n);
