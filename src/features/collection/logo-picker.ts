/* LOGO : Style (uni, nuancé, dégradé, lumière) puis Couleur (15). Dans les Réglages et dans le tuto d'installation. */
import "./logo-picker.css";
import {el, btn} from "../../core/dom";
import {currentLogo, logoImg, setLogo} from "../../core/logo";
import {LOGO_ART, type LogoStyle} from "../../design/logo-art";
import {t as T, tk} from "../../i18n/i18n";

const STYLES: [LogoStyle, string][] = [["uni", tk("Uni")], ["nuance", tk("Nuancé")], ["degrade", tk("Dégradé")], ["lumiere", tk("Lumière")]];
tk("Orange"); tk("Noir"); tk("Blanc"); tk("Rouge"); tk("Rose"); tk("Jaune"); tk("Vert"); tk("Turquoise"); tk("Bleu ciel"); tk("Bleu"); tk("Bleu nuit"); tk("Violet"); tk("Bordeaux"); tk("Marron"); tk("Gris");   // noms de logo-art.ts

export function logoPicker(o: {preview?: boolean} = {}): HTMLElement {
  const box = el("div", "lgset"), rows = el("div");
  if (o.preview) { const p = el("div", "lgprev"); p.append(logoImg(132)); box.appendChild(p); }
  const row = (label: string, cls: string, kids: HTMLElement[]) => {
    const r = el("div", "lgrow " + cls); r.setAttribute("role", "group"); r.setAttribute("aria-label", label); r.append(...kids); rows.append(el("p", "ttlab", label), r);
  };
  const chip = (id: string, name: string, on: boolean) => {
    const b = btn("ttth" + (on ? " on" : ""), null, () => { setLogo(id); draw(); }); b.setAttribute("aria-pressed", String(on)); b.dataset.k = id;
    b.append(logoImg(46, id), el("span", "", T(name))); return b;
  };
  const draw = () => {
    const was = document.activeElement as HTMLElement | null, group = was && box.contains(was) ? [...rows.querySelectorAll(".lgrow")].findIndex(r => r.contains(was)) : -1;
    const [c, s] = currentLogo().split("-"); rows.textContent = "";
    row(T("Style"), "lgs", STYLES.map(([id, name]) => chip(c + "-" + id, name, id === s)));
    row(T("Couleur"), "lgc", LOGO_ART.map(a => chip(a[0] + "-" + s, a[1], a[0] === c)));
    if (group >= 0) rows.querySelectorAll(".lgrow")[group]?.querySelector<HTMLElement>(".on")?.focus({preventScroll: true});   // clavier : on garde sa place
  };
  box.appendChild(rows); draw();
  return box;
}

/** tuto d'installation : l'icône qui va arriver sur l'écran d'accueil, et de quoi la changer */
export function logoChoice(): HTMLElement {
  const box = el("div", "lgpick"), line = el("div", "lgline"); let open: HTMLElement | null = null;
  const b = btn("pill", T("Changer la couleur"), () => {
    if (open) { open.remove(); open = null; } else { open = logoPicker(); box.appendChild(open); }
    b.setAttribute("aria-expanded", String(!!open)); b.textContent = open ? T("Valider") : T("Changer la couleur");
  });
  b.setAttribute("aria-expanded", "false");
  line.append(logoImg(52), el("b", "", T("Ton icône")), b); box.appendChild(line);
  return box;
}
