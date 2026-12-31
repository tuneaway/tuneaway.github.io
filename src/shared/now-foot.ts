/* Un plein écran cache le mini-lecteur : ce qu'on entend se tient alors en bas, avec « Extrait 30 s », le lien Apple Music et de quoi l'arrêter (Mes vinyles, Sorties). */
import {btn, cover, el, ICON, svgBtn} from "../core/dom";
import type {Album} from "../core/types";
import {NAV} from "../app/nav";
import {P, on, tapPlay, wantsFull} from "../features/platine/player";
import {appleLink} from "../features/genres/disc";
import {t as T} from "../i18n/i18n";

const LIVE = ["loading", "starting", "playing", "flip"];
interface Opts { /** son nom, s'il se dit autrement ici ; rien = ce disque ne regarde pas cet écran */ name(al: Album): string | null; sheet(al: Album): void; /** l'écran se referme : on va à la platine */ close(): void; /** un autre disque s'y pose */ shown?(al: Album): void }
/** tient `foot` à jour ; rend de quoi l'arrêter */
export function nowFoot(foot: HTMLElement, o: Opts): () => void {
  let was: Album | null = null;
  const live = () => {
    const al = P.al, playing = LIVE.includes(P.state), name = al && (playing || P.state === "paused") ? o.name(al) : null; if (!al || name == null) { was = null; foot.className = "ra-foot off"; return; }
    if (was !== al) {
      was = al; foot.className = "ra-foot eg-foot"; const pic = btn("ra-cov", null, () => o.sheet(al)), tx = el("div", "ra-tx"); pic.appendChild(cover(al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t);
      tx.append(el("b", "", name), el("span", "", (wantsFull() ? "" : T("Extrait 30 s") + " · ") + al.a), appleLink(al)); foot.replaceChildren(pic, tx, svgBtn("ib", ICON.deck, T("Platine"), () => { o.close(); NAV.go("deck"); }), btn("ra-play soft", null, () => tapPlay())); o.shown?.(al);
    }
    const pb = foot.lastElementChild as HTMLElement; pb.innerHTML = playing ? ICON.pause : ICON.play; pb.setAttribute("aria-label", playing ? T("Mettre en pause") : T("Écouter"));
  };
  const offs = [on("state", live), on("load", live), on("advance", live)]; live(); return () => offs.forEach(f => f());
}
