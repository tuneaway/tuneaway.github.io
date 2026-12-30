/* Choisir un genre qui a des liens : une fiche avec un champ, les plus connus d'abord. */
import {btn, closeSheet, el, focusField, openSheet} from "../../core/dom";
import {popularite} from "../../data/artistes";
import {t as T} from "../../i18n/i18n";
import {searchGenres} from "../atlas/ui-atlas";
import {allLinked, info, linked} from "./graph";
import {genreDisc, whereWhen} from "./disc";

const SHOW = 40;
/** `own` : une ligne en plus, tout en haut (« Mes goûts ») */
export function pickGenre(title: string, done: (id: string) => void, own: {name: string; sub: string; id: string; act: () => void} | null = null) {
  const root = el("div", "sh-pad ra-pick"), stick = el("div", "stick"), inp = el("input", "gs-in"), res = el("div", "gs-res");
  inp.type = "search"; inp.placeholder = T("Un genre, un pays, un artiste…"); inp.enterKeyHint = "search"; inp.autocapitalize = "none"; inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", title);
  stick.appendChild(inp); root.append(el("h2", "sh-h", title), stick, res);
  const known = allLinked().sort((a, b) => popularite(b) - popularite(a)).slice(0, SHOW);
  const draw = () => {
    const q = inp.value.trim(), ids = q ? searchGenres(q).map(h => h.id).filter(linked).slice(0, SHOW) : known; res.textContent = "";
    if (own && !q) { const b = btn("gs-row", null, () => { closeSheet(); own.act(); }), d = el("div"); d.append(el("b", "", own.name), el("span", "", own.sub)); b.append(genreDisc(own.id, 160), d); res.appendChild(b); }
    ids.forEach(id => { const b = btn("gs-row", null, () => { closeSheet(); done(id); }), d = el("div"); d.append(el("b", "", info(id)!.nom), el("span", "", whereWhen(id))); b.append(genreDisc(id, 160), d); res.appendChild(b); });
    if (!ids.length) res.appendChild(el("p", "empty sm", T("Aucun genre trouvé.")));
  };
  inp.addEventListener("input", draw); inp.addEventListener("keydown", e => { if (e.key === "Enter") res.querySelector<HTMLElement>(".gs-row")?.click(); }); draw();
  openSheet(root, {tall: true, find: true, closeButton: true}); if (matchMedia("(hover: hover) and (pointer: fine)").matches) focusField(inp);
}
