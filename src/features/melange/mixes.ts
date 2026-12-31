/* =====================================================================
   LE MÉLANGEUR, les données : 26 sons que tout le monde connaît, et ce que donne chaque mélange de deux d'entre eux.
   Calcul pur, sans écran (tests/melange.test.ts). Morceaux : data/melanges.ts (choisis à la main, vérifiés chez Apple).
   ===================================================================== */
import {MIXES} from "../../data/melanges";
import {tk} from "../../i18n/i18n";
import {songOf} from "../../shared/song";
import {info, plays} from "../genres/info";
import {SCENE_FAM} from "../../data/vedettes";
import {worldById} from "../../data/mondial";
import type {Album} from "../../core/types";

/** un son : son nom de tous les jours, et la couleur de son disque (deux sons mélangés = deux couleurs mélangées) */
export interface Base { id: string; nom: string; c: string }
export const BASES: Base[] = [
  {id: "rap", nom: tk("Rap"), c: "#F4B52E"}, {id: "rock", nom: tk("Rock"), c: "#E5402B"}, {id: "pop", nom: tk("Pop"), c: "#FF6FA6"}, {id: "electro", nom: tk("Électro"), c: "#2EC4F1"},
  {id: "jazz", nom: tk("Jazz"), c: "#3E63EA"}, {id: "reggae", nom: tk("Reggae"), c: "#2FB65A"}, {id: "metal", nom: tk("Metal"), c: "#8E95A6"}, {id: "punk", nom: tk("Punk"), c: "#CFE12B"},
  {id: "soul", nom: tk("Soul"), c: "#C8693A"}, {id: "funk", nom: tk("Funk"), c: "#9C4FE6"}, {id: "disco", nom: tk("Disco"), c: "#E88CF2"}, {id: "latino", nom: tk("Latino"), c: "#FF7B3A"},
  {id: "afro", nom: tk("Afro"), c: "#14B095"}, {id: "bresil", nom: tk("Brésil"), c: "#5AD04C"}, {id: "chanson", nom: tk("Chanson"), c: "#82ABEC"}, {id: "classique", nom: tk("Classique & opéra"), c: "#EADFC3"},
  {id: "country", nom: tk("Country"), c: "#B8874D"}, {id: "blues", nom: tk("Blues"), c: "#2C7EC2"}, {id: "folk", nom: tk("Folk"), c: "#94B14A"}, {id: "swing", nom: tk("Swing"), c: "#EBD673"},
  {id: "gospel", nom: tk("Gospel"), c: "#7A6CF3"}, {id: "flamenco", nom: tk("Flamenco"), c: "#CB1F46"}, {id: "arabe", nom: tk("Arabe"), c: "#CFA02F"}, {id: "inde", nom: tk("Indien"), c: "#E2489F"},
  {id: "celte", nom: tk("Celtique"), c: "#1F9E6F"}, {id: "kpop", nom: tk("K-pop"), c: "#B76DFF"}
];
const BY = new Map(BASES.map(b => [b.id, b]));
export const base = (id: string): Base | null => BY.get(id) || null;

export interface Mix { a: string; b: string; /** un genre de l'Atlas, sinon rien */ genre: string | null; /** le nom de ce mélange, quand il en a un */ name: string | null; lines: string[] }
const ALL = new Map<string, Mix>(), key = (a: string, b: string) => [a, b].sort().join("+");
for (const block of MIXES.split(/\n(?=>)/)) {   // un titre peut contenir « > » (Caravan Palace, « <I°_°I> ») : seul celui d'un début de ligne compte
  const [head, ...lines] = block.slice(1).split("\n"), [pair, g = ""] = head.split("|"), [a, b] = pair.split("+"); if (!BY.has(a) || !BY.has(b)) continue;
  ALL.set(key(a, b), {a, b, genre: g && g[0] !== "=" ? g : null, name: g[0] === "=" ? g.slice(1) : null, lines: lines.filter(Boolean)});
}
export const allMixes = () => [...ALL.values()];
export function mixOf(a: string, b: string): Mix | null { return a === b ? null : ALL.get(key(a, b)) || null; }
/** les sons qui donnent quelque chose avec celui-ci, dans l'ordre de la roue : jamais d'impasse */
export const partners = (id: string): Base[] => BASES.filter(b => !!mixOf(id, b.id));
/** le nom du mélange dans la langue choisie : « Punk celtique », « Electro swing » ; null s'il n'en a pas */
export const mixName = (m: Mix): string | null => (m.genre && info(m.genre)?.nom) || m.name;
/** ses morceaux, chacun prêt à jouer ; toujours les mêmes objets, pour que le lecteur les reconnaisse */
const MADE = new Map<string[], Album[]>();
export function songsOf(m: Mix): Album[] { let l = MADE.get(m.lines); if (!l) { l = m.lines.map(songOf).filter((x): x is Album => !!x); MADE.set(m.lines, l); } return l; }

/** un genre de l'Atlas, ramené au mélange ou au son qui lui ressemble (fiche d'un genre → Mélangeur) */
const FAM: Record<string, string> = {jazz: "jazz", soul: "soul", hiphop: "rap", rock: "rock", electro: "electro", pop: "pop", latin: "latino", afro: "afro", roots: "folk"};
const NEAR: [RegExp, string][] = [[/metal|grindcore/i, "metal"], [/punk|hardcore/i, "punk"], [/reggae|dancehall|\bdub\b|\bska\b|rocksteady/i, "reggae"], [/disco/i, "disco"], [/funk/i, "funk"], [/blues/i, "blues"], [/country|bluegrass|honky/i, "country"], [/samba|bossa|mpb|baile|carioca|forr[oó]/i, "bresil"],
  [/flamenco|rumba catal/i, "flamenco"], [/ra[iï]\b|arabe|chaabi|gnawa/i, "arabe"], [/bollywood|bhangra|hindi|carnati|hindou/i, "inde"], [/k-pop/i, "kpop"], [/swing/i, "swing"], [/gospel/i, "gospel"], [/celt|irland|breton|[eé]coss/i, "celte"], [/op[eé]ra|classi|baroque|symphoni/i, "classique"], [/chanson|vari[eé]t[eé]|y[eé]-y[eé]/i, "chanson"], [/\brap\b|hip.?hop|trap|drill/i, "rap"], [/soul|r&b/i, "soul"], [/jazz|bebop/i, "jazz"], [/house|techno|trance|electro|[eé]lectro|ambient|jungle|drum and bass/i, "electro"], [/rock|grunge/i, "rock"]];
export function baseFor(genre: string): string | null {
  const g = worldById.get(genre), nom = g?.nom0 || g?.nom || info(genre)?.nom || ""; if (!nom) return null;
  return NEAR.find(([r]) => r.test(nom))?.[1] || FAM[g?.fam || SCENE_FAM[genre] || ""] || null;
}
/** la recette d'un genre né d'un mélange connu : « Rap rock » → rap et rock */
export const recipe = (genre: string): Mix | null => allMixes().find(m => m.genre === genre) || null;
/** au hasard : un mélange bien fourni, jamais celui qu'on a ni un déjà sorti (on fait le tour d'abord) ; `rnd` pour les tests */
const drawn = new Set<string>();
export function lucky(now: string, rnd: () => number = Math.random): Mix {
  const rich = allMixes().filter(m => m.lines.length >= 5), left = () => rich.filter(m => key(m.a, m.b) !== now && !drawn.has(key(m.a, m.b))); let pool = left(); if (!pool.length) { drawn.clear(); pool = left(); }
  const m = pool[Math.floor(rnd() * pool.length)] || rich[0]; drawn.add(now).add(key(m.a, m.b)); return m;
}
export const pairKey = key;
/** le genre du mélange a-t-il un bac ? (pour continuer après les morceaux choisis) */
export const crateOf = (m: Mix): string | null => m.genre && plays(m.genre) ? m.genre : null;

/* ---------- lien partagé : #melange=rap,flamenco ; le premier reste à gauche ---------- */
export const mixHash = (m: Mix) => `#melange=${m.a},${m.b}`;
export function readMix(hash: string): Mix | null { const x = /^#melange=([a-z]{2,12}),([a-z]{2,12})$/.exec(hash || ""), m = x && mixOf(x[1], x[2]); return m ? {...m, a: x[1], b: x[2]} : null; }
