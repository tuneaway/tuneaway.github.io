/* =====================================================================
   LE NAVIGATEUR REFUSE LA MÉMOIRE (tous les cookies bloqués, page ouverte dans certaines applis) : toucher à localStorage
   lève une erreur, et Tuneaway ne démarrait pas. Une mémoire d'appoint prend sa place : tout marche, le temps de la visite.
   Ce module est lu avant tous les autres (main.ts, store.ts).
   ===================================================================== */
export function spare(): Storage {
  const m = new Map<string, string>();
  return {get length() { return m.size; }, key: i => [...m.keys()][i] ?? null, getItem: k => m.get(k) ?? null, setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: k => { m.delete(k); }, clear: () => m.clear()};
}
/** lisible ? (une mémoire pleine l'est : elle ne refuse que l'écriture) */
const readable = (k: "localStorage" | "sessionStorage") => { try { window[k].getItem(""); return true; } catch (e) { return false; } };
/** vrai : rien de ce qui est ajouté ne survivra à la visite */
export const REFUSED = typeof window !== "undefined" && !readable("localStorage");
if (typeof window !== "undefined") for (const k of ["localStorage", "sessionStorage"] as const) if (!readable(k)) Object.defineProperty(window, k, {value: spare(), configurable: true});
