import { lsGet, lsSet } from "./storage";
export type CookiePrefs = { a: number; k: number };
export function readCookies(): CookiePrefs | null {
  try {
    return JSON.parse(lsGet("ew_ck") ?? "null") as CookiePrefs | null;
  } catch {
    return null;
  }
}
export const saveCookies = (p: CookiePrefs) => lsSet("ew_ck", JSON.stringify(p));
export const resetCookies = () => lsSet("ew_ck", "");
