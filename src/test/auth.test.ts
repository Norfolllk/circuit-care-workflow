import { beforeEach, describe, expect, it } from "vitest";
import { login, ordenValida } from "@/lib/sitio/auth";

describe("acceso a portales", () => {
  beforeEach(() => localStorage.clear());
  it("entra con la cuenta demo y su rol", () => {
    expect(login("Luis", "tec123")).toEqual({ ok: true, rol: "tec" });
    expect(login("pablo", "adm123")).toEqual({ ok: true, rol: "adm" });
    expect(login("dev", "dev123")).toEqual({ ok: true, rol: "dev" });
  });
  it("bloquea 15 minutos tras 5 intentos fallidos", () => {
    const t = 1_000_000;
    for (let i = 1; i < 5; i++)
      expect(login("luis", "x", t)).toEqual({
        ok: false,
        error: `Credenciales incorrectas (intento ${i} de 5).`,
      });
    expect(login("luis", "x", t)).toEqual({
      ok: false,
      error: "5 intentos fallidos: cuenta bloqueada 15 minutos.",
    });
    expect(login("luis", "tec123", t + 60000).ok).toBe(false);
    expect(login("luis", "tec123", t + 9e5 + 1).ok).toBe(true);
  });
  it("rechaza cuentas desactivadas por el administrador", () => {
    localStorage.setItem(
      "ew1",
      JSON.stringify([[], [], [{ nombre: "Luis Mora", estado: "Inactivo" }]]),
    );
    expect(login("luis", "tec123")).toEqual({
      ok: false,
      error: "Tu cuenta está desactivada. Contacta al administrador.",
    });
  });
  it("número de orden: solo 3 a 6 dígitos", () => {
    expect(ordenValida("1008")).toBe(true);
    expect(ordenValida("10")).toBe(false);
    expect(ordenValida("10a8")).toBe(false);
  });
});
