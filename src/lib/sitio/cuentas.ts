import { lsGet, lsSet } from "./storage";
import { U } from "./auth";
import { publish } from "./realtime";

export type Tipo = "natural" | "juridica";
export type Cuenta = { tipo: "staff"; key: string } | { tipo: "client"; mail: string };
export type Reg = {
  nombre: string;
  tipo: Tipo;
  persona?: string;
  correo: string;
  tel: string;
  dir?: string;
  pass: string;
};

const norm = (s: string) => s.trim().toLowerCase();
const readArr = <T>(k: string): T[] => {
  try {
    const a = JSON.parse(lsGet(k) || "[]") as unknown;
    return Array.isArray(a) ? (a as T[]) : [];
  } catch {
    return [];
  }
};
const readEwx = (): unknown[] | null => {
  try {
    const j = JSON.parse(lsGet("ewx3") || "null") as unknown;
    return Array.isArray(j) && j.length >= 4 ? j : null;
  } catch {
    return null;
  }
};

export function registrar(r: Reg): { ok: true; tipo: Tipo } | { ok: false; error: string } {
  const mail = norm(r.correo);
  if (!r.nombre.trim() || !mail || !r.tel.trim() || !r.pass)
    return { ok: false, error: "Completa nombre, correo, teléfono y contraseña." };
  if (!/^\S+@\S+\.\S+$/.test(mail)) return { ok: false, error: "Escribe un correo válido." };
  if (r.pass.length < 8)
    return { ok: false, error: "La contraseña debe tener al menos 8 caracteres." };
  const ewx = readEwx();
  const cli = ewx ? ((ewx[1] as { correo?: string }[]) ?? []) : [];
  const regs = readArr<{ correo?: string }>("ew_reg");
  if (
    cli.some((c) => norm(String(c.correo || "")) == mail) ||
    regs.some((c) => norm(String(c.correo || "")) == mail)
  )
    return { ok: false, error: "Ese correo ya tiene una cuenta." };
  const persona = r.persona?.trim() || r.nombre.trim();
  const item = {
    id: Date.now(),
    tipo: r.tipo,
    nombre: r.nombre.trim(),
    persona,
    ruc: "",
    contacto: persona,
    tel: r.tel.trim(),
    correo: mail,
    dir: r.dir?.trim() || "",
    f: Date.now(),
  };
  regs.unshift(item);
  lsSet("ew_reg", JSON.stringify(regs));
  publish("ew_reg");
  if (ewx) {
    const arr = (ewx[1] as Record<string, unknown>[]) ?? [];
    arr.push({
      id: Math.max(0, ...arr.map((c) => +(c.id as number) || 0)) + 1,
      tipo: r.tipo,
      nombre: item.nombre,
      persona,
      ruc: "",
      contacto: persona,
      tel: item.tel,
      correo: mail,
      dir: item.dir,
    });
    lsSet("ewx3", JSON.stringify(ewx));
    publish("ewx3");
  }
  lsSet("ewc_pw_" + mail, r.pass);
  publish("ewc_pw_" + mail);
  return { ok: true, tipo: r.tipo };
}

export function buscarCuenta(id: string): Cuenta | null {
  const k = norm(id);
  if (!k) return null;
  if (U[k]) return { tipo: "staff", key: k };
  const ewx = readEwx();
  const cli = ewx ? ((ewx[1] as { correo?: string }[]) ?? []) : [];
  const regs = readArr<{ correo?: string }>("ew_reg");
  const c =
    cli.find((x) => norm(String(x.correo || "")) == k) ||
    regs.find((x) => norm(String(x.correo || "")) == k);
  return c ? { tipo: "client", mail: k } : null;
}

export function cambiarPass(t: Cuenta, p: string): { ok: true } | { ok: false; error: string } {
  if (p.length < 8)
    return { ok: false, error: "La nueva contraseña debe tener al menos 8 caracteres." };
  if (t.tipo == "staff") lsSet("ewpw_" + t.key, p);
  else lsSet("ewc_pw_" + t.mail, p);
  try {
    localStorage.removeItem("ewl_p");
    localStorage.removeItem("ewl_c");
  } catch {
    /* sin almacenamiento */
  }
  publish(t.tipo == "staff" ? "ewpw_" + t.key : "ewc_pw_" + t.mail);
  return { ok: true };
}
