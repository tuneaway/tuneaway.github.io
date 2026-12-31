/* =====================================================================
   LA COULEUR D'UNE ÉDITION : ce que Discogs écrit sur le pressage (« Orange Translucent », « Clear w/ Black Splatter »…)
   → la matière à dessiner (la même que les styles de disque) et son nom dans la langue de l'appli. Pur : testé.
   Rien d'inventé : pas de couleur écrite, ou des mots qu'on ne connaît pas → le disque reste noir, sans nom de couleur.
   ===================================================================== */
import {locale, t as T, tk} from "../../i18n/i18n";
import {cleanVinyl, type VinylStyle} from "./vinyl-style";

/** [nom, teinte, les mots de Discogs] ; du plus précis au plus général : « sky blue » avant « blue » */
const INKS: [string, string, string][] = [
  [tk("bordeaux"), "#6E1423", "burgundy|maroon|ox ?blood|wine|crimson|bordeaux"], [tk("turquoise"), "#1FA6A4", "turquoise|teal|aqua|aquamarine|cyan|sea ?foam"],
  [tk("bleu clair"), "#7DB9DE", "(?:sky|baby|light|ice|powder|pale|glacier) blue"], [tk("bleu nuit"), "#16264F", "navy(?: blue)?|(?:dark|midnight) blue"], [tk("bleu"), "#1D4FB4", "(?:royal|cobalt|electric|ocean) blue|blue|cobalt"],
  [tk("vert clair"), "#9CCB3B", "(?:light|lime|neon|mint) green|lime|mint"], [tk("vert foncé"), "#1E4A2C", "(?:dark|forest|olive|army) green|olive"], [tk("vert"), "#1F8A4C", "(?:emerald|kelly|sea) green|green|emerald"],
  [tk("rose"), "#E987A9", "(?:hot|baby|light|neon) pink|pink|rose|magenta|fuchsia"], [tk("violet"), "#6A37A5", "purple|violet|lavender|lilac|mauve|plum"],
  [tk("orange"), "#F07A1E", "orange|tangerine|amber|coral|peach|apricot"], [tk("jaune"), "#EBC52C", "yellow|lemon|mustard|canary"], [tk("or"), "#C39A3A", "gold(?:en)?"], [tk("argent"), "#B9BDC3", "silver"],
  [tk("rouge"), "#C4202E", "(?:blood|cherry|ruby|dark|bright) red|red|ruby|scarlet"], [tk("marron"), "#6B4428", "brown|bronze|copper|chocolate|tan"], [tk("gris"), "#85888D", "gr[ea]y|slate"],
  [tk("crème"), "#E9DFC8", "cream|ivory|bone|beige|eggshell|vanilla|off[- ]white"], [tk("blanc"), "#F1EFEA", "white|milky"], [tk("noir"), "#141416", "black"]
];
const WORDS = new RegExp("\\b(?:" + INKS.map(x => "(" + x[2] + ")").join("|") + ")\\b", "gi");
/* « Translucent Red » : un rouge translucide. « Clear w/ Red » : un disque transparent, et du rouge dessus */
const SHEER = "clear|transparent|translucent|crystal|see[- ]through|coke bottle", ANY = INKS.map(x => x[2]).join("|"), CLEAR = new RegExp("\\b(?:" + SHEER + ")\\b", "i"), STAINED = new RegExp("\\b(?:(?:" + SHEER + ") (?:" + ANY + ")|(?:" + ANY + ") (?:" + SHEER + "))\\b", "i");
/* ces mots-là parlent d'autre chose que du disque : l'étiquette, la pochette, un Black Friday… */
const ASIDE = /\b(?:labels?|sleeves?|stickers?|covers?|obi|stamp(?:ed)?|foil|jackets?|inserts?|posters?|inners?|print(?:ed|ing)?|text|letter(?:s|ing)?|booklet|box|bags?|tray|ticket|friday|etched|etching|cassette|cd)\b/i;
const GLASS = "#DCE5EB";
type Look = "splatter" | "marble" | "smoke" | "split" | "";
interface Read { inks: [string, string][]; /** il laisse passer la lumière */ clear: boolean; /** … sans être teinté */ glass: boolean; look: Look }

/** ce que dit un texte de Discogs ; null = aucune couleur */
function read(txt: string): Read | null {
  const parts = txt.split(/[,;()[\]]/).filter(p => p.trim() && !ASIDE.test(p)), inks: [string, string][] = []; let pair = false;
  for (const p of parts) {
    const here = [...p.matchAll(WORDS)].map(m => INKS[m.slice(1).findIndex(Boolean)]);
    if (!inks.length && new Set(here).size > 1) pair = true;
    here.forEach(i => { if (!inks.some(x => x[0] === i[0])) inks.push([i[0], i[1]]); });
  }
  const all = parts.join(" "), clear = CLEAR.test(all), has = (r: RegExp) => r.test(all);
  const look: Look = has(/splat|splash|spatter|speckl|streak|confetti/i) ? "splatter" : has(/marbl|swirl|galaxy|cosmic|cloudy|\b(?:mix|blend)\b/i) ? "marble" : has(/\bsmok/i) ? "smoke" : pair || has(/\bsplit\b|half/i) && inks.length > 1 ? "split" : "";
  return inks.length || clear || look === "smoke" ? {inks, clear, glass: clear && (!inks.length || look === "splatter" && !STAINED.test(all)), look} : null;
}
/** une seule couleur écrite pour un disque à deux tons : la même, plus claire ou plus sombre */
function shade(hex: string): string { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255], up = c[0] * .3 + c[1] * .59 + c[2] * .11 < 120; return "#" + c.map(v => Math.round(up ? v + (255 - v) * .5 : v * .5).toString(16).padStart(2, "0")).join(""); }
function look(r: Read): VinylStyle | null {
  const c = r.inks.map(x => x[1]), a = r.glass ? GLASS : c[0] || GLASS;
  if (r.look === "smoke") return cleanVinyl({finish: "smoke", primaryColor: a, secondaryColor: c[1] || "#0C0C0E", opacity: c.length ? .7 : .4});
  if (r.look && (c.length || r.clear)) {
    const b = r.glass ? c[0] : c[1]; if (r.look === "split" && !b) return null;
    return cleanVinyl({finish: r.look, primaryColor: a, secondaryColor: b || shade(a), opacity: r.look === "split" ? 1 : r.glass ? .4 : r.clear ? .7 : 1});
  }
  if (r.clear) return cleanVinyl({finish: "crystal", primaryColor: a, opacity: c.length ? .66 : .32});
  return r.inks[0][0] === "noir" ? null : cleanVinyl({finish: "opaque", primaryColor: a});
}
function name(r: Read): string {
  const list = (L: [string, string][]) => new Intl.ListFormat(locale(), {type: "conjunction"}).format(L.map(x => T(x[0]))), sheer = (s: string) => r.clear ? T("{0} translucide", {0: s}) : s;
  if (r.look === "splatter") { const [first, drops] = r.glass ? [T("transparent"), r.inks] : [r.inks.length ? sheer(T(r.inks[0][0])) : "", r.inks.slice(1)]; return !first ? "" : drops.length ? T("{0}, éclats {1}", {0: first, 1: list(drops)}) : T("{0}, éclaboussé", {0: first}); }
  const base = r.inks.length ? sheer(list(r.inks)) : T("transparent");
  return r.look === "marble" ? T("{0} marbré", {0: base}) : r.look === "smoke" ? r.inks.length ? T("{0} fumé", {0: base}) : T("transparent fumé") : base;
}
const sides = (col?: string) => String(col || "").split(" + ").map(read).filter((x): x is Read => !!x);
/** la matière à dessiner ; un album en deux disques prend celle du premier. null = noir */
export function pressStyle(col?: string): VinylStyle | null { for (const r of sides(col)) { const s = look(r); if (s) return s; } return null; }
/** « Orange translucide », « Transparent, éclats noir, rose et bleu » ; vide = rien de particulier */
export function pressName(col?: string): string {
  const L = sides(col); if (!L.some(look)) return "";
  const s = [...new Set(L.map(name).filter(Boolean))].join(" + "); return s && s[0].toLocaleUpperCase(locale()) + s.slice(1);
}
