/* motifs du cartel dessiné (quand l'image manque ou n'est pas encore là). Un genre choisit le sien dans genre.ts. */
import type {Genre} from "../../data/musee/types";
const arcs = (cx: number, cy: number) => [14, 26, 38, 50].map(r => `<path d="M${cx - r} ${cy}a${r} ${r} 0 0 1 ${2 * r} 0"/>`).join("");
const DRAW: Record<Genre["motif"], string> = {
  /* éventails Art déco : les façades des salles de bal */
  eventail: [0, 1, 2, 3].map(y => [0, 1, 2, 3, 4].map(x => arcs(x * 100 + (y % 2 ? 50 : 0) - 50, 50 + y * 50)).join("")).join(""),
  ondes: Array.from({length: 11}, (_, i) => `<path d="M0 ${i * 20}q25 ${i % 2 ? 16 : -16} 50 0t50 0t50 0t50 0t50 0t50 0"/>`).join(""),
  grille: Array.from({length: 16}, (_, i) => `<path d="M${i * 20} 0v200M0 ${i * 20}h300"/>`).join("")
};
/** une seule image par dessin, partagée par tous les cadres (avant : jusqu'à 1 700 traits dans la page, pour des images qui les recouvraient aussitôt) */
const URLS = new Map<string, string>();
export function motif(m: Genre["motif"]) {
  let u = URLS.get(m); if (!u) { u = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#9a9aa4" stroke-opacity=".34" stroke-width="1">${DRAW[m]}</g></svg>`)}")`; URLS.set(m, u); }
  const i = document.createElement("i"); i.className = "mu-mo"; i.style.backgroundImage = u; return i;
}
