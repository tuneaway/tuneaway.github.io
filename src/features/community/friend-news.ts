/* =====================================================================
   NOUVELLES DES AMIS : demandes reçues, et amis arrivés par mon lien. Petit nombre sur l'onglet Communauté et sur « Amis », un message une fois.
   Regardé à l'ouverture, au retour dans l'appli et en ouvrant la Communauté. Rien sans compte ; pas de notification du téléphone.
   ===================================================================== */
import {el, toast} from "../../core/dom";
import {t as T, tn} from "../../i18n/i18n";
import {following, friendsReady, friendRequests} from "./follow";
import {getProfile, myId, pubReady} from "./public";

/** ids = amis déjà vus dans la fiche « Amis » ; told = déjà annoncés (par téléphone et par compte) */
interface Seen { uid: string; ids: string[]; told: string[] }
const KEY = "ph17auth:amis-vus";
const read = (uid: string): Seen | null => { try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); return s && s.uid === uid && Array.isArray(s.ids) && Array.isArray(s.told) ? s : null; } catch (e) { return null; } };
const write = (s: Seen) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* plein */ } };
let count = 0, last = 0, busy = false;

/** le nombre sur l'onglet et sur le bouton « Amis » */
export function paintNews() {
  const tab = document.querySelector("#tabs button[data-v=comm]"), old = tab?.querySelector(".tabdot"), n = myId() ? count : 0;
  if (tab && n) { const d = old || tab.appendChild(el("i", "tabdot")); d.textContent = String(n); d.setAttribute("aria-label", tn(n, "{n} nouveauté", "{n} nouveautés")); } else old?.remove();
  document.querySelectorAll<HTMLElement>(".cm-nb").forEach(e => { e.textContent = String(n); e.hidden = !n; });
}
/** un ami que je viens d'ajouter moi-même n'est pas une nouvelle */
export function knowFriend(id: string) { const uid = myId(), s = uid && read(uid); if (s) write({uid: s.uid, ids: [...new Set([...s.ids, id])], told: [...new Set([...s.told, id])]}); }
/** la fiche « Amis » est ouverte : les nouveaux amis sont vus ; seules les demandes restent comptées */
export function sawFriends(ids: string[], asks: number) { const uid = myId(); if (!uid) return; const s = read(uid); write({uid, ids, told: [...new Set([...(s?.told || []), ...ids])]}); count = asks; paintNews(); }

export async function checkNews(force = false): Promise<void> {
  const uid = myId();
  if (!uid || !pubReady()) { count = 0; last = 0; paintNews(); return; }
  if (busy || (!force && Date.now() - last < 45e3)) { paintNews(); return; }
  busy = true;
  try {
    if (!await friendsReady()) return;
    const ids = [...await following(true)], asks = (await friendRequests(true)).got; last = Date.now(); if (myId() !== uid) return;
    const s = read(uid) || {uid, ids, told: ids}, fresh = ids.filter(i => !s.ids.includes(i));      // première fois sur ce téléphone : les amis déjà là ne sont pas des nouvelles
    count = fresh.length + asks.length; paintNews();
    const key = (i: string) => asks.includes(i) ? "?" + i : i, tell = [...fresh, ...asks].filter(i => !s.told.includes(key(i)));   // « ? » = une demande, pas encore un ami
    if (tell.length && !document.querySelector(".quiz,.musee,.tour,.welcome")) {
      if (tell.length > 1) toast(tn(tell.length, "{n} nouveauté dans tes amis", "{n} nouveautés dans tes amis"));
      else { const p = await getProfile(tell[0]); if (p) toast(asks.includes(tell[0]) ? T("{0} te demande en ami", {0: p.pseudo}) : T("{0} et toi êtes amis", {0: p.pseudo})); }
      s.told = [...new Set([...s.told, ...tell.map(key)])];
    }
    /* une demande refusée puis renvoyée sera de nouveau annoncée */
    write({uid, ids: s.ids.filter(i => ids.includes(i)), told: s.told.filter(i => ids.includes(i) || asks.includes(i.slice(1)))});
  } catch (e) { /* pas de réseau : la prochaine fois */ } finally { busy = false; }
}
export const _resetNews = () => { count = 0; last = 0; busy = false; };
