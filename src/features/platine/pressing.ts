/* =====================================================================
   TON ÉDITION EN COULEUR : un vinyle qu'on possède, dans une édition précise, garde la couleur de son pressage,
   en rayon (Mes vinyles) comme sur la platine. Ailleurs, et pour tous les autres disques : le style choisi dans les Réglages.
   ===================================================================== */
import {editionOf, ownedEntry, patchEdition, type VinylEdition} from "../../core/store";
import type {Album} from "../../core/types";
import {el} from "../../core/dom";
import {release} from "../../services/discogs";
import {rests} from "../../services/net";
import {pressStyle} from "./press-color";
import {P} from "./player";
import {applied, applyVinyl, hasOpacity, hasSecond, loadVinyl, rgba, sameVinyl, softMask, type VinylStyle} from "./vinyl-style";

export const editionHeld = (al?: Album | null): VinylEdition | null => editionOf(ownedEntry(al));
/** la matière de l'édition qu'on possède ; null = noire, inconnue, ou pas d'édition précisée */
export const pressOf = (al?: Album | null): VinylStyle | null => pressStyle(editionHeld(al)?.col);
/* une édition rangée avant que l'appli sache lire les couleurs : on demande sa fiche une fois, sans gêner ce que la personne regarde */
const asked = new Set<number>();
export async function learnPress(al?: Album | null): Promise<void> {
  const e = editionHeld(al); if (!e || e.col !== undefined || asked.has(e.id) || navigator.onLine === false || rests.discogs.on()) return; asked.add(e.id);
  try { const r = await release(e.id, {catno: e.catno, label: e.label, y: e.y}, true); if (r.col !== undefined) patchEdition(e.id, {col: r.col}); }
  catch (err) { if (/ 404/.test((err as Error).message)) patchEdition(e.id, {col: ""}); else asked.delete(e.id); }   // « introuvable » est une réponse, on la retient ; un refus passager ou un silence, non : on redemandera
}
/** l'écran Platine habille le disque posé ; en le quittant, le style choisi revient (c'est lui que montrent les Réglages) */
export function dressDisc(seen: boolean) {
  const e = seen ? editionHeld(P.al) : null, s = (e && !e.plain && pressStyle(e.col)) || loadVinyl(); if (!sameVinyl(s, applied())) applyVinyl(s); if (seen) void learnPress(P.al);
}
/** la couleur d'une matière sur un petit disque : la teinte, et le motif de la seconde couleur par-dessus */
export function tintDisc(box: HTMLElement, s: VinylStyle) {
  const c = el("b"), m = softMask(s.finish); c.style.background = rgba(s.primaryColor, hasOpacity(s.finish) ? s.opacity : 1); box.appendChild(c);
  if (hasSecond(s.finish) && m) { const d = el("b"); d.style.background = s.secondaryColor; d.style.setProperty("--m", `url("${m}")`); d.className = "two"; box.appendChild(d); }
}
