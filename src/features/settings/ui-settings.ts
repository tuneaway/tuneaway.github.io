/* =====================================================================
   RÉGLAGES (refaits le 30/12) : une vraie page, ouverte par « Réglages » en haut du Profil.
   Avant : dix-huit rubriques à la suite sous deux écrans de profil. Maintenant : un sommaire qui se lit d'un coup d'œil
   (chaque ligne dit déjà la valeur choisie), et une page par sujet. Ordinateur : sommaire à gauche, page à droite.
   Un seul bouton retour ; Échap et le geste « retour » du téléphone reviennent d'un pas.
   ===================================================================== */
import "./settings.css";
import {el, btn, svgBtn, ICON, toast, infoNote, link} from "../../core/dom";
import {SET, saveSet, seenCount, clearSeen, hasUserData, log} from "../../core/store";
import {probe} from "../../services/data";
import {dgsLink, dgsReady} from "../../services/discogs-user";
import {supportUrl} from "../money/money";
import {drawLegal} from "../legal/legal";
import {setCrackle} from "../platine/player";
import {listenWays} from "../platine/ui-deck";
import {turntable} from "../platine/turntable";
import {finishPicker} from "../platine/finish-panel";
import {TT_MODELS, lookFor, ttModel} from "../platine/models";
import {vinylPicker} from "../platine/vinyl-panel";
import {FINISHES, loadVinyl} from "../platine/vinyl-style";
import {fullOn} from "../../data/youtube";
import {accentPicker, currentAccent} from "../../app/accent";
import {ACCENTS} from "../../design/accents";
import {TEXT_SIZES, textPicker} from "../../app/text-size";
import {currentLogo, logoImg} from "../../core/logo";

import {STYLES, logoPicker, openIconSwap} from "../collection/logo-picker";
import {avatar, askImport, doExport} from "../collection/ui-coll";
import {drawDiscogs} from "../collection/ui-discogs";
import {isStandalone, openInstall, onComputer, platform} from "../onboarding/install";
import {startTour} from "../onboarding/tour";
import {accountReady, accountUser} from "../account/account";
import {drawAccount, openAuth} from "../account/ui-account";
import {NAV} from "../../app/nav";
import {closeLayers, openLayer, type Layer} from "../../shared/layer";
import {langPicker} from "../../i18n/lang-picker";
import {LANGS, getLang, t as T, tk, tn} from "../../i18n/i18n";

export type Page = "compte" | "platine" | "couleur" | "logo" | "texte" | "langue" | "ecoute" | "decouverte" | "discogs" | "sauvegarde" | "aide" | "sources" | "legal" | "don";
const NAME: Record<Page, string> = {compte: tk("Compte"), platine: tk("Platine et disque"), couleur: tk("Couleur de l'appli"), logo: tk("Logo"), texte: tk("Taille du texte"), langue: tk("Langue"), ecoute: tk("Écoute"),
  decouverte: tk("Découverte"), discogs: "Discogs", sauvegarde: tk("Sauvegarde"), aide: tk("Prise en main"), sources: tk("Sources & mentions"), legal: tk("Légal"), don: tk("Soutenir Tuneaway")};
const probeNet = probe as unknown as () => Promise<[string, string, boolean][]>;
const wide = () => matchMedia("(min-width:900px)").matches;

/* ---------- une ligne d'une page : ce que c'est, ce que ça fait, et de quoi le changer ---------- */
type Row = (title: string, sub: string, control: HTMLElement) => void;
const rowIn = (b: HTMLElement): Row => (title, sub, control) => { const r = el("div", "srow"), d = el("div"); d.append(el("b", "", title), el("span", "", sub)); r.append(d, control); if (control.classList.contains("sw")) control.setAttribute("aria-label", title); b.appendChild(r); };
const sw = (on: boolean, fn: (v: boolean) => void) => { const s = btn("sw" + (on ? " on" : ""), null, () => { const v = !s.classList.contains("on"); s.classList.toggle("on", v); s.setAttribute("aria-pressed", String(v)); fn(v); }); s.setAttribute("aria-pressed", String(on)); s.appendChild(el("i")); return s; };

const PAGES: Record<Page, (b: HTMLElement) => void> = {
  compte(b) {
    if (accountUser()) {
      drawAccount(b); const s = el("div"); b.appendChild(s);   // montrer ou cacher ma collection (compte seulement, et si la base est prête)
      void import("../community/ui-shared-coll").then(async x => { if (!await x.collReady()) return; const rows = el("div"); s.append(el("p", "stg-lab", T("Collection")), rows); await x.shareRows(rows); }).catch(() => {});
      return;
    }
    const two = el("div", "stg-two"); two.append(btn("big cop", T("Créer un compte"), () => openAuth("signup")), btn("big ghost", T("Se connecter"), () => openAuth("login")));
    b.append(el("p", "stg-lead", T("Tout est gardé dans ton compte, le même sur tous tes appareils.")), two);
  },
  platine(b) {
    b.append(finishPicker({preview: true, toast: true}), el("p", "stg-lab", T("Style du disque")), vinylPicker());
    rowIn(b)(T("Craquement du vinyle"), T("Un léger souffle superposé, jamais mélangé au son."), sw(!!SET.crackle, v => { SET.crackle = v; saveSet(); (setCrackle as (v: boolean) => void)(v); }));
  },
  couleur(b) {
    /* ce que la couleur change, en vrai : l'action principale, ce qui est allumé, ce qui joue */
    const p = el("div", "stg-see"), play = el("i", "stg-play"), on = el("i", "sw on"); p.setAttribute("aria-hidden", "true"); play.innerHTML = ICON.play; on.appendChild(el("i")); p.append(play, el("i", "stg-pill", T("Sortir le disque")), on);
    b.append(p, accentPicker());
  },
  logo(b) {
    b.appendChild(logoPicker({preview: true}));   // le logo de l'appli change tout de suite ; l'icône posée sur l'écran d'accueil d'un iPhone, elle, ne peut qu'être remplacée (guide)
    if (platform() === "ios" && isStandalone()) rowIn(b)(T("Icône de l'écran d'accueil"), T("Mets ta couleur sur ton iPhone, sans rien perdre."), btn("pill", T("Changer"), () => openIconSwap({account: !!accountUser(), save: hasUserData() ? doExport : undefined})));
  },
  texte(b) { b.appendChild(textPicker()); },
  langue(b) { b.appendChild(langPicker()); },
  ecoute(b) {
    if (fullOn()) listenWays(b);
    b.appendChild(infoNote(T("Extraits de 30 s fournis par Apple Music."), T("Apple autorise 30 secondes par morceau, sans compte.")));
    const out = el("div", "diag"), dg = btn("pill", T("Tester la connexion"), async () => { dg.disabled = true; out.textContent = T("Test…"); const r = await probeNet(); out.textContent = ""; r.forEach(([k, v, ok]) => out.appendChild(el("p", ok ? "ok" : "ko", (ok ? "✓ " : "✗ ") + k + " : " + v))); dg.disabled = false; });
    dg.classList.add("stg-test"); b.append(dg, out);
  },
  decouverte(b) {
    const row = rowIn(b);
    row(T("Revoir les disques déjà proposés"), T("Un disque déjà proposé ne revient jamais tout seul."), sw(!!SET.showSeen, v => { SET.showSeen = v; saveSet(); }));
    const clr = btn("pill ghost", T("Effacer"), () => { if (clr.dataset.a) { clearSeen(); toast(T("Mémoire des propositions effacée")); NAV.refresh(); } else { clr.dataset.a = "1"; clr.textContent = T("Confirmer"); } });
    const n = seenCount();
    row(T("Mémoire des propositions"), (n ? tn(n, "{n} disque", "{n} disques") + " · " : "") + T("Repartir de zéro : tout pourra être reproposé."), clr);
  },
  discogs(b) { drawDiscogs(b, () => NAV.refresh()); },
  sauvegarde(b) {
    const row = rowIn(b), file = el("input"); file.type = "file"; file.accept = "application/json,.json"; file.hidden = true;
    file.addEventListener("change", () => { const f = file.files && file.files[0]; file.value = ""; if (f) f.text().then(askImport, () => toast(T("Ce fichier n'est pas lisible"))); });
    row(T("Exporter mes données"), T("Un fichier « .json » à garder (Fichiers, iCloud, mail…)."), btn("pill", T("Exporter"), () => void doExport()));
    row(T("Importer une sauvegarde"), T("Remplace les données de ce téléphone par celles du fichier."), btn("pill ghost", T("Importer"), () => file.click()));
    b.append(accountUser() ? infoNote(T("Tes données sont dans ton compte."), T("Collection, playlists, coups de cœur, passeport, profil : tout est gardé dans ton compte, le même sur tous tes appareils. Le fichier exporté reste une sécurité de plus, rien qu'à toi."))
      : infoNote(T("Tes données restent sur ce téléphone : pense à les exporter."), T("Tes données (collection, playlists, coups de cœur, passeport, profil…) vivent sur ce téléphone. Exporte-les de temps en temps : le fichier permet de tout retrouver sur un autre appareil ou après une réinstallation.")), file);
  },
  aide(b) {
    const row = rowIn(b), pcI = onComputer(), instT = pcI ? T("Installer l'app sur l'ordinateur") : T("Installer l'app sur l'écran d'accueil");
    /* déjà installée : le tuto reste accessible (le retester, aider quelqu'un) */
    if (isStandalone()) row(instT, pcI ? T("C'est fait : Tuneaway s'ouvre dans sa propre fenêtre.") : T("C'est fait : Tuneaway s'ouvre depuis ton écran d'accueil."), btn("pill ghost", T("Revoir le tuto"), () => openInstall({again: true})));
    else row(instT, pcI ? T("Sa propre fenêtre, comme un vrai logiciel.") : T("Plein écran, comme une vraie application."), btn("pill", T("Voir le tuto"), () => openInstall()));
    row(T("Relancer la visite guidée"), T("Les écrans de Tuneaway en une minute, sur la vraie interface."), btn("pill ghost", T("Lancer"), () => { closeLayers(); startTour(); }));
  },
  sources(b) {
    const M: [string, string][] = [
      [tk("Écoute"), tk("Extraits et pochettes : Apple Music (iTunes Search API). Chaque disque renvoie vers sa page Apple Music.")],
      [tk("Crédits, labels, pressages"), tk("MusicBrainz (données CC0), 1 requête par seconde maximum.")],
      [tk("Histoires des disques et des genres"), tk("Wikipédia, texte sous licence CC BY-SA 4.0, avec lien vers l'article.")],
      [tk("Genres et artistes de l'Atlas mondial"), tk("Wikidata (CC0), artistes vérifiés un par un.")],
      [tk("Éditions et prix vinyle"), tk("Discogs. « This application uses Discogs' API but is not affiliated with, sponsored or endorsed by Discogs. 'Discogs' is a trademark of Zink Media, LLC. »")],
      [tk("Lecture des codes-barres"), tk("ZXing (licence Apache 2.0), sur ton téléphone.")],
      [tk("Images de la Terre"), tk("NASA Visible Earth : The Blue Marble et Earth's City Lights (domaine public). Contours : Natural Earth via world-atlas.")],
      [tk("Photos des scènes"), tk("Unsplash (licence Unsplash).")],
      [tk("Sélections"), tk("Sélection Tuneaway : albums de référence documentés pour chaque scène, puis accès au catalogue Apple Music.")],
      accountReady() ? [tk("Vie privée"), tk("Sans compte, tout reste sur ton téléphone. Avec un compte, ton e-mail, tes réglages et une copie de tes données sont gardés en ligne chez Supabase, pour toi seul. Aucun pistage publicitaire.")]
        : [tk("Vie privée"), tk("Aucun compte, aucun pistage publicitaire. Tout reste sur ton téléphone.")]];
    M.forEach(([k, v]) => { const p = el("div", "mrow"); p.append(el("b", "", T(k)), el("span", "", T(v))); b.appendChild(p); });
  },
  legal(b) { drawLegal(rowIn(b)); },
  don(b) { const u = supportUrl(); if (u) rowIn(b)(T("Faire un don"), T("Tuneaway est gratuit et sans pub. Un don aide à le garder ainsi ; il ne débloque rien de plus."), link("pill", T("Donner") + " ↗", u)); }
};

/* ---------- le sommaire ---------- */
const colorName = () => T(ACCENTS.find(a => a[0] === currentAccent())?.[1] || "");
const textName = () => T(TEXT_SIZES.find(x => x[0] === (SET.text === "l" || SET.text === "xl" ? SET.text : "m"))![1]);
function list(open: (p: Page) => void, cur: Page | ""): HTMLElement {
  const box = el("div", "stg-list"), u = accountUser();
  const door = (p: Page, cls: string, label = "") => { const b = btn(cls + (cur === p ? " cur" : ""), null, () => open(p)); b.dataset.p = p; if (label) b.setAttribute("aria-label", label); return b; };
  if (accountReady()) {
    const me = door("compte", "stg-me"), tx = el("span", "stg-tx"); tx.append(el("b", "", (SET.name || "").trim() || T("Compte")), el("i", "", u ? u.email || T("Compte") : T("Créer un compte"))); me.append(avatar(), tx); me.insertAdjacentHTML("beforeend", ICON.right); box.appendChild(me);
  }
  /* ce qui se voit, montré en vrai : sa platine avec son disque, sa couleur, son logo, sa taille de texte */
  const m = ttModel(SET), v = loadVinyl(), look = el("div", "stg-look"), deck = door("platine", "stg-tile stg-deck"), tx = el("span", "stg-tx"), pic = el("i", "stg-pic"); pic.setAttribute("aria-hidden", "true"); pic.appendChild(turntable(null, lookFor(SET, m), {model: m, still: true}));
  tx.append(el("b", "", T(NAME.platine)), el("i", "", T(TT_MODELS.find(x => x[0] === m)![1])), el("i", "", T(FINISHES.find(f => f[0] === v.finish)?.[1] || ""))); deck.append(tx, pic);
  const tile = (p: Page, label: string, val: string, art: HTMLElement) => { const b = door(p, "stg-tile"), t = el("span", "stg-tx"); t.append(el("b", "", T(label)), el("i", "", val)); art.setAttribute("aria-hidden", "true"); b.append(art, t); return b; };
  const aa = el("em", "stg-aa", "Aa"), dot = el("em", "stg-dot"), ic = el("em", "stg-ic"); ic.appendChild(logoImg(44));
  look.append(deck, tile("couleur", tk("Couleur"), colorName(), dot), tile("logo", tk("Logo"), T(STYLES.find(x => x[0] === currentLogo().split("-")[1])?.[1] || ""), ic), tile("texte", tk("Texte"), textName(), aa)); box.appendChild(look);
  const group = (...L: ([Page, string, string] | null | false)[]) => { const g = el("div", "stg-group"); L.forEach(x => { if (!x) return; const [p, icon, val] = x, b = door(p, "stg-row"); b.innerHTML = icon; const t = el("span", "stg-tx"); t.append(el("b", "", T(NAME[p])), el("i", "", val)); b.append(t); b.insertAdjacentHTML("beforeend", ICON.right); g.appendChild(b); }); box.appendChild(g); };
  group(["langue", ICON.globe, LANGS.find(l => l[0] === getLang())?.[1] || ""], ["ecoute", ICON.phones, fullOn() && SET.listen === "youtube" ? T("Morceaux entiers") : T("Extraits de 30 s")], ["decouverte", ICON.compass, ""]);
  group(dgsReady() && ["discogs", ICON.vinyl, dgsLink()?.user || ""], ["sauvegarde", ICON.save, ""]);
  group(["aide", ICON.info, ""], ["sources", ICON.notes, ""], ["legal", ICON.shield, ""], !!supportUrl() && ["don", ICON.heart, ""]);
  if (log().length) box.appendChild(el("p", "fine", tn(log().length, "{n} écoute enregistrée sur cet appareil.", "{n} écoutes enregistrées sur cet appareil.")));
  return box;
}

/* ---------- l'écran ---------- */
let now: {layer: Layer; page: Page | ""; draw: () => void} | null = null;
export const settingsOpen = () => !!now;
/** une donnée a changé ailleurs (compte, Discogs, mémoire) : on redessine sur place */
export function refreshSettings() { now?.draw(); }
export function openSettings(page: Page | "" = "") {
  if (now) { now.page = page; now.draw(); return; }
  const mq = matchMedia("(min-width:900px)"), flip = () => draw();
  const layer = openLayer("stg", T("Réglages"), {back: () => up(), closed: () => { now = null; mq.removeEventListener?.("change", flip); }, relang: () => { layer.w.setAttribute("aria-label", T("Réglages")); draw(); }}), w = layer.w, left = el("div", "stg-l"), right = el("div", "stg-r"); w.append(left, right);
  let was: Page | "" | null = null, root = 0;
  const me = now = {layer, page, draw: () => draw()};
  /** un pas en arrière ; faux = il n'y a plus de page à fermer */
  const up = () => { if (wide() || !me.page) return false; me.page = ""; draw(); return true; };
  const open = (p: Page) => { if (me.page === p) return; root = left.scrollTop || root; me.page = p; draw(); };
  const drawList = (p: Page | "") => {
    const keep = left.querySelector(".stg-scroll")?.scrollTop || root, head = el("header", "ra-top"), sc = el("div", "stg-scroll");
    head.append(svgBtn("ib", ICON.left, T("Retour"), () => layer.close())); sc.append(el("h1", "stg-h", T("Réglages")), list(open, wide() ? p : ""));
    left.replaceChildren(head, sc); sc.scrollTop = keep; sc.addEventListener("scroll", () => { root = sc.scrollTop; }, {passive: true});
  };
  const draw = () => {
    if (wide() && !me.page) me.page = accountReady() ? "compte" : "platine";
    const p = me.page, moved = was !== null && was !== p, seat = moved ? 0 : right.querySelector(".stg-page")?.scrollTop || 0;
    w.dataset.p = p; w.classList.toggle("fwd", moved && !!p && !wide()); w.classList.toggle("bwd", moved && !p);
    if (!p || wide()) drawList(p);
    if (p) { const top = el("header", "ra-top stg-back"), pg = el("div", "stg-page"), body = el("div", "stg-body"); top.append(svgBtn("ib", ICON.left, T("Réglages"), () => up())); PAGES[p](body); pg.append(el("h1", "stg-h", T(NAME[p])), body); right.replaceChildren(top, pg); pg.scrollTop = seat; }
    else right.replaceChildren();
    if (moved) (p && !wide() ? right.querySelector<HTMLElement>(".ib") : left.querySelector<HTMLElement>(`[data-p="${p || was}"]`))?.focus({preventScroll: true});
    was = p;
  };
  right.addEventListener("click", () => { if (wide()) setTimeout(() => { if (now === me) drawList(me.page); }); });
  draw(); left.querySelector<HTMLElement>(".ib")?.focus({preventScroll: true});
  mq.addEventListener?.("change", flip);
}
