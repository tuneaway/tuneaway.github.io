/* =====================================================================
   La COLLECTION sur un profil public, et le choix de la montrer ou de la cacher (Réglages et mon profil).
   ===================================================================== */
import {el, btn, cover, sec, toast, emptyState, ICON} from "../../core/dom";
import {t as T, tk, locale, lbl} from "../../i18n/i18n";
import {accountUser} from "../account/account";
import {resolveItem} from "../../services/data";
import {albumSheet} from "../../shared/ui-common";
import {discCard} from "../../shared/shelf";
import {akey} from "../../core/store";
import {between, collReady, collOf, myShow, setShow, type SharedColl, type SharedItem, type ShelfId, type Show} from "./shared-coll";
import {myProfile, type PubProfile} from "./public";
import {needLogin, profileSetup} from "./ui-public";
import type {Album} from "../../core/types";

const err = (e: unknown): string => e instanceof Error && e.message ? e.message : T("Ça n'a pas marché. Réessaie.");
const resolve = resolveItem as unknown as (it: {a: string; t: string; y?: number | null}, prio?: number) => Promise<Album | null>;
const SHELVES: [ShelfId, string][] = [["v", tk("Vinyles")], ["h", tk("Coups de cœur")], ["s", tk("Mis de côté")]];
const FIRST = 9, STRIP = 20;

/** les interrupteurs : montrer ma collection, puis rayon par rayon. Rien si la base n'est pas prête. */
export async function shareRows(box: HTMLElement, done?: () => void) {
  if (!accountUser() || !await collReady()) return;
  let busy = false;
  const draw = () => {
    box.textContent = ""; const S = myShow();
    const row = (title: string, sub: string, on: boolean, next: () => Show | null) => {
      const r = el("div", "srow"), d = el("div"); d.appendChild(el("b", "", title)); if (sub) d.appendChild(el("span", "", sub));
      const sw = btn("sw" + (on ? " on" : ""), null, () => void flip());
      const flip = async () => {
        if (busy) return; busy = true; sw.classList.toggle("on", !on);
        try { const p = await myProfile(); if (!p) { busy = false; draw(); profileSetup(() => void flip()); return; } await setShow(next()); toast(myShow() ? T("Ta collection est visible") : T("Ta collection est cachée")); done?.(); } catch (e) { toast(err(e)); }
        busy = false; draw();
      };
      sw.setAttribute("aria-label", title); sw.setAttribute("aria-pressed", String(on)); sw.appendChild(el("i")); r.append(d, sw); box.appendChild(r);
    };
    row(T("Montrer ma collection"), S ? T("Visible depuis ton profil public.") : T("Cachée : personne d'autre ne la voit."), !!S, () => S ? null : {v: true, h: true, s: true});
    if (S) SHELVES.forEach(([k, name]) => row(T(name), "", S[k], () => ({...S, [k]: !S[k]})));
  };
  draw();
}

/** l'onglet « Collection » d'un profil ; back = rouvrir ce profil au même endroit */
export function drawColl(box: HTMLElement, p: PubProfile, C: SharedColl | null, mine: boolean, back: () => void) {
  box.textContent = "";
  if (mine) { const s = el("div", "cm-share"); box.appendChild(s); void shareRows(s, back).catch(() => {}); if (!C) return; }
  if (!C) {
    box.appendChild(accountUser() ? emptyState({icon: ICON.vinyl, title: T("Collection cachée"), text: T("{0} a choisi de ne pas la montrer.", {0: p.pseudo})})
      : emptyState({icon: ICON.vinyl, title: T("Collection"), text: T("Il faut un compte (gratuit) pour voir les collections."), action: btn("pill cop", T("Se connecter"), () => needLogin(T("Il faut un compte (gratuit) pour voir les collections.")))}));
    return;
  }
  const ctx = {kind: "side", ...lbl(tk("Collection de {0}"), {0: p.pseudo})}, find = async (it: SharedItem) => it.al.id ? it.al : await resolve({a: it.al.a, t: it.al.t, y: it.al.year}, -6).catch(() => null);
  /* d'abord ce qui vous relie : ses vinyles que je cherche, ce qu'on a tous les deux, ce qui me reste à découvrir */
  if (!mine) {
    const B = between(C), strip = el("div", "cm-strip");
    ([[T("Dans ta wishlist"), B.want], [T("En commun"), B.both], [T("À découvrir"), B.near]] as [string, SharedItem[]][]).forEach(([title, L]) => {
      if (!L.length) return;
      const g = el("section", "cm-grp"), h = el("h3", "", title), r = el("div"); h.appendChild(el("i", "", String(L.length)));
      L.slice(0, STRIP).forEach(it => r.appendChild(discCard(cover(it.al), it.tr || it.al.t, it.al.a, "ami:" + akey(it.al), () => void open(it), () => find(it), ctx))); g.append(h, r); strip.appendChild(g);
    });
    if (strip.children.length) box.appendChild(strip);
  }
  const st = el("div", "pstats");
  ([[C.xp.toLocaleString(locale()), "XP"], [String(C.pays), T("Pays")], [String(p.variety), T("Variété /100")]] as const).forEach(([v, l]) => { const s = el("div", "pstat" + (v.length > 4 ? " long" : "")); s.append(el("b", "", v), el("span", "", l)); st.appendChild(s); });
  box.appendChild(st);
  const open = async (it: SharedItem) => {
    let al: Album | null = it.al;
    if (!al.id) { toast(T("Je cherche le disque…")); al = await resolve({a: al.a, t: al.t, y: al.year}, -6).catch(() => null) || it.al; }
    albumSheet(al, {ctx});
    const inn = document.querySelector("#sheetin .albsheet"); if (inn) { const b = btn("lnk cm-back", "‹ " + T("Collection de {0}", {0: p.pseudo}), back); inn.prepend(b); }
  };
  let any = false;
  SHELVES.forEach(([k, name]) => {
    const L = C.shelves[k]; if (!L) return; any = any || L.length > 0;
    const h = sec("", T(name), C.n[k]); box.appendChild(h);
    if (!L.length) { box.appendChild(el("p", "muted cm-pempty", T("Rien pour l'instant."))); return; }
    const g = el("div", "grid3 cm-cgrid"), fill = (N: SharedItem[]) => N.forEach(it => { const c = btn("acard", null, () => void open(it)), m = el("div", "am"); m.append(el("b", "", it.tr || it.al.t), el("span", "", it.al.a)); c.append(cover(it.al), m); g.appendChild(c); });
    fill(L.slice(0, FIRST)); box.appendChild(g);
    if (L.length > FIRST) { const more = btn("lnk", T("Tout voir"), () => { fill(L.slice(FIRST)); more.remove(); }); h.appendChild(more); }
  });
  if (!any) box.querySelectorAll(".sec,.cm-pempty").forEach(n => n.remove());
  if (!any) box.appendChild(emptyState({icon: ICON.vinyl, text: T("Rien pour l'instant.")}));
}
export {collReady, collOf};
