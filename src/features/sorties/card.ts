/* UNE SORTIE EN GRAND : la pochette, la date telle qu'on la dit, la sorte (réédition, remaster), et les deux gestes : écouter, voir le vinyle. */
import "./sorties.css";
import {btn, cover, el, ICON, svgBtn} from "../../core/dom";
import {NAV} from "../../app/nav";
import {hear} from "../../shared/hear";
import {albumSheet} from "../../shared/ui-common";
import {idOf, plain, said, since, tagOf, when, type Out} from "./agenda";
import {t as T} from "../../i18n/i18n";

export function bigCard(x: Out, o: {ctx: unknown; isNew?: boolean; /** ce qui arrive : plus petit, rien à écouter encore */ small?: boolean}): HTMLElement {
  const c = el("article", "so-card" + (o.isNew ? " fresh" : "")), t = tagOf(x), title = x.kind === "album" ? x.al.t : plain(x.al.t), face = btn("so-face", null, () => albumSheet({...x.al, why: when(x.d)}, {ctx: o.ctx})), tags = el("span", "so-tags"), foot = el("div", "so-foot"), tx = btn("so-name", null, () => albumSheet({...x.al, why: when(x.d)}, {ctx: o.ctx}));
  c.dataset.k = idOf(x); tags.appendChild(el("span", "so-tag day", said(x.d))); const kind = t === "remaster" ? T("Remaster") : t === "again" ? T("Réédition") : t === "live" ? T("Live") : x.kind === "ep" ? T("EP") : x.kind === "single" ? T("Single") : ""; if (kind) tags.appendChild(el("span", "so-tag", kind));
  face.append(cover(x.al, !o.small), tags); face.setAttribute("aria-label", T("Fiche du disque") + " : " + title); face.tabIndex = -1; tx.append(el("b", "", title), el("span", "", x.al.a)); foot.append(tx, svgBtn("ib so-shop", ICON.shop, T("Vinyle : éditions et prix") + " : " + title, () => NAV.shop(x.al)));
  c.append(face, foot); if (since(x.d) >= 0) { const p = btn("so-play", null); hear(p, "so:" + idOf(x), title, () => ({al: x.al, ctx: o.ctx})); c.appendChild(p); } return c;
}
