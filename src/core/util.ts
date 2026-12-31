/* Petits outils partagés (sans dépendance au reste de l'app). */
export const $ = (id: string) => document.getElementById(id);
export const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
/** jours du calendrier entre deux moments : c'est minuit qui compte, pas 24 h (ce qu'on a fait ce matin reste « aujourd'hui » jusqu'au soir) */
export const midnight = (t: number) => { const d = new Date(t); return +new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
export const daysAgo = (t: number, now = Date.now()) => Math.round((midnight(now) - midnight(t)) / 864e5);
export const slow = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Texte → mots simples (sans accents, minuscules, alphabet latin). */
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ");

/** Les lettres et les chiffres d'un nom, toutes écritures (latin, kanji, cyrillique…) : minuscules, sans accents ni ponctuation. */
export const letters = (s: unknown) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");
/** Clé de comparaison : les lettres et les chiffres du nom.
    Un nom fait seulement de signes (« ÷ », « ? », « !!! ») garde ses signes : avec une clé vide, tous ces disques n'en faisaient qu'un. */
export const ukey = (s: unknown) => letters(s) || String(s || "").toLowerCase().replace(/[\s\p{C}\uFE0F]+/gu, "");
/** « Lovers Logic (2019 Remaster) » → « Lovers Logic » : la mention entre parenthèses empêche souvent de retrouver le disque. Un titre tout entier entre parenthèses (« ( ) ») reste tel quel. */
export const bareTitle = (s: unknown) => String(s || "").replace(/\s*[([].*?[)\]]/g, "").trim() || String(s || "");
export const tkey = (s: unknown) => ukey(bareTitle(s));
/** de quoi lancer une recherche : deux lettres, ou un seul idéogramme ou signe (« 嵐 », « ÷ ») */
export const enough = (q: unknown) => { const k = ukey(q); return k.length > 1 || /^[\p{Script=Han}\p{S}\p{P}]$/u.test(k); };

/** Aléatoire reproductible (mêmes disques à chaque visite). */
export function rng(seed: number) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export function hashStr(s: unknown) {
  let h = 2166136261;
  for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
