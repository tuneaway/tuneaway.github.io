/* Petits outils d'interface partagés : éléments, icônes, logo, pochettes, feuille, toast. */
import type {Album} from "./types";
import {logoImg} from "./logo";
import {front} from "./front";
import {t as T, fmtEur} from "../i18n/i18n";

export const $ = (id: string) => document.getElementById(id)!;
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string | null, txt?: string | null): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e;
}
export const btn = (cls: string | null, txt: string | null, fn?: (e: MouseEvent) => void) => { const b = el("button", cls, txt); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; };
export const svgBtn = (cls: string, icon: string, label: string | null, fn?: (e: MouseEvent) => void) => { const b = btn(cls, null, fn); b.innerHTML = icon; if (label) b.setAttribute("aria-label", label); return b; };
/** adresse web sûre pour un lien (https/http seulement) : jamais « javascript: » ni « data: », même venue d'une sauvegarde importée */
export const safeHref = (href: unknown): string | null => typeof href === "string" && /^https?:\/\/[^\s"'<>\\]+$/i.test(href) ? href : null;
/** la petite flèche « ça s'ouvre ailleurs », dessinée comme les autres icônes (le signe ↗ changeait de police selon la langue et le téléphone) */
export const outArrow = () => { const i = el("i", "xout"); i.setAttribute("aria-hidden", "true"); i.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6.500 17.500 17 7M8.200 6.500h9.300v9.300"/></svg>'; return i; };
/** « ↗ » au bout du libellé devient cette flèche */
export const link = (cls: string, txt: string, href: string) => { const x = /[\s\u00a0]*↗$/.exec(txt), a = el("a", cls, x ? txt.slice(0, x.index) : txt), h = safeHref(href); if (x) a.appendChild(outArrow()); if (h) a.href = h; a.target = "_blank"; a.rel = "noopener"; return a; };

/* une seule famille d'icônes : grille de 24, trait rond (l'épaisseur vient du CSS), coins arrondis comme les boutons */
export const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M7.500 5.350c0-1.230 1.350-1.980 2.400-1.330l10.600 6.650c.98.620.98 2.050 0 2.670L9.900 19.980c-1.050.650-2.400-.1-2.400-1.330z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="5.600" y="4.200" width="4.700" height="15.600" rx="1.700"/><rect x="13.700" y="4.200" width="4.700" height="15.600" rx="1.700"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="currentColor" stroke-width="1.400" d="M18.600 6.300v11.400c0 .5-.6.8-1 .5l-8.300-5.700a.6.6 0 0 1 0-1l8.300-5.700c.4-.3 1 0 1 .5z"/><path stroke-width="2.300" d="M5.400 5.900v12.200"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="currentColor" stroke-width="1.400" d="M5.400 6.300v11.400c0 .5.6.8 1 .5l8.300-5.700a.6.6 0 0 0 0-1L6.400 5.800c-.4-.3-1 0-1 .5z"/><path stroke-width="2.300" d="M18.600 5.900v12.200"/></svg>',
  left: '<svg viewBox="0 0 24 24"><path d="m14.500 5.500-6.500 6.500 6.500 6.500"/></svg>',
  right: '<svg viewBox="0 0 24 24"><path d="m9.500 5.500 6.500 6.500-6.500 6.500"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="m5.500 9.200 6.500 6.300 6.500-6.300"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="m5.500 14.800 6.500-6.300 6.500 6.300"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6.200 6.200l11.600 11.600M17.800 6.200 6.200 17.800"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 4.800v14.400M4.800 12h14.400"/></svg>',
  addc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.800"/><path d="M12 8.200v7.600M8.200 12h7.600"/></svg>',
  addcOn: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.800"/><path d="m8.300 12.300 2.600 2.600 4.900-5.300"/></svg>',
  keep: '<svg viewBox="0 0 24 24"><path d="M8.200 3.800h7.600a2 2 0 0 1 2 2v13.100c0 .9-1 1.400-1.700.9L12 16.700l-4.100 3.100c-.7.5-1.700 0-1.700-.9V5.800a2 2 0 0 1 2-2z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20c-.3 0-.6-.1-.8-.3C7.100 16.600 3.500 13.500 3.500 9.500a4.700 4.700 0 0 1 8.500-2.800 4.700 4.700 0 0 1 8.500 2.800c0 4-3.600 7.100-7.700 10.200-.2.2-.5.3-.8.3z"/></svg>',
  shop: '<svg viewBox="0 0 24 24"><path d="M5.700 8.400h12.600l.9 9.700a2.200 2.200 0 0 1-2.200 2.400H7a2.200 2.200 0 0 1-2.200-2.400z"/><path d="M8.700 10.800V7.200a3.300 3.300 0 0 1 6.600 0v3.600"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 14.500V3.500M8.300 6.900 12 3.300l3.700 3.600"/><path d="M8 10H7a2 2 0 0 0-2 2v6.500a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V12a2 2 0 0 0-2-2h-1"/></svg>',
  ext: '<svg viewBox="0 0 24 24"><path d="M7.500 16.500l9-9M9 7.500h7.500V15"/></svg>',
  deck: '<svg viewBox="0 0 24 24"><rect x="3.200" y="4.200" width="17.600" height="15.600" rx="3.400"/><circle cx="10" cy="12" r="4.300"/><path d="M10 12h.01" stroke-width="2.200"/><path d="M17.400 7.600v5.200l-1.900 2.600"/></svg>',
  vinyl: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.800"/><circle cx="12" cy="12" r="2.500"/><path d="M12 6.500a5.500 5.500 0 0 1 5.500 5.500M12 17.500A5.500 5.500 0 0 1 6.500 12" stroke-width="1.300"/></svg>',
  /* deux disques qui se chevauchent (Mélangeur), un dé, une horloge qui recule (Remonter le temps) */
  mix: '<svg viewBox="0 0 24 24"><circle cx="8.700" cy="12" r="6"/><circle cx="15.300" cy="12" r="6"/></svg>',
  dice: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.400"/><path d="M8.700 8.700h.01M15.300 8.700h.01M12 12h.01M8.700 15.300h.01M15.300 15.300h.01" stroke-width="2.600"/></svg>',
  rewind: '<svg viewBox="0 0 24 24"><path d="M4.300 9.300A8.300 8.300 0 1 1 3.700 12.500"/><path d="M3.900 4.900v4.600h4.600"/><path d="M12 7.700V12l3 1.900"/></svg>',
  far: '<svg viewBox="0 0 24 24"><path d="M19.600 3.700 4 10c-.9.4-.8 1.600.1 1.900l5.900 1.700c.3.1.5.3.6.6l1.700 5.700c.3.900 1.500 1 1.900.1L20.500 4.600c.2-.6-.3-1.100-.9-.9z"/></svg>',
  plane: '<svg viewBox="0 0 24 24"><path d="M10.200 9.600V5.200a1.800 1.800 0 0 1 3.600 0v4.400l6.400 4.200c.3.200.5.500.5.900v.8c0 .4-.4.600-.7.5l-6.200-1.800v3.700l1.700 1.300c.2.100.3.300.3.500v.4c0 .4-.3.600-.6.500L12 19.700l-3.200.9c-.3.100-.6-.1-.6-.5v-.4c0-.2.100-.4.300-.5l1.700-1.300v-3.700L4 16c-.3.100-.7-.1-.7-.5v-.8c0-.4.200-.7.5-.9z"/></svg>',
  notes: '<svg viewBox="0 0 24 24"><path d="M7.500 3.600h6.300l4.700 4.700v9.800a2.300 2.300 0 0 1-2.300 2.300H7.500a2.300 2.300 0 0 1-2.300-2.300V5.900a2.300 2.300 0 0 1 2.300-2.300z"/><path d="M8.700 11.700h6.600M8.700 15.400h4.200"/></svg>',
  flip: '<svg viewBox="0 0 24 24"><path d="M4.500 11.300a7.700 7.700 0 0 1 13.200-4.700l1.800 1.800"/><path d="M19.700 4.200v4.300h-4.300M19.500 12.700a7.700 7.700 0 0 1-13.200 4.700l-1.800-1.800"/><path d="M4.300 19.800v-4.300h4.300"/></svg>',
  crate: '<svg viewBox="0 0 24 24"><rect x="3.600" y="9.400" width="16.800" height="11" rx="2.700"/><path d="M5.900 6.300h12.200M8.300 3.300h7.400"/></svg>',
  sort: '<svg viewBox="0 0 24 24"><path d="M8 5v14M8 19l-3.600-3.600M8 19l3.600-3.600M16 19V5M16 5l-3.600 3.600M16 5l3.600 3.600"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.800" cy="10.800" r="6.600"/><path d="m15.700 15.700 4.600 4.600"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5.200 12.600 4.400 4.500L18.900 7.200"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.800"/><path d="M12 11.200v5"/><path d="M12 7.900h.01" stroke-width="2.300"/></svg>',
  who: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.600 20.200c.3-4 3.500-6.200 7.400-6.200s7.100 2.200 7.400 6.200z"/></svg>',
  tune: '<svg viewBox="0 0 24 24"><path d="M4 8.200h7.700M18.300 8.200H20M4 15.800h1.700M12.300 15.800H20"/><circle cx="15" cy="8.200" r="2.700"/><circle cx="9" cy="15.800" r="2.700"/></svg>',
  phones: '<svg viewBox="0 0 24 24"><path d="M4.300 16.500v-3.200a7.700 7.700 0 0 1 15.400 0v3.200"/><rect x="3.700" y="13.700" width="4.300" height="6.500" rx="1.900"/><rect x="16" y="13.700" width="4.300" height="6.500" rx="1.900"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M12 3.800v10.900M8 10.900l4 4 4-4M4.300 15.500v2.700a2 2 0 0 0 2 2h11.400a2 2 0 0 0 2-2v-2.700"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3.400 18.900 6v5.300c0 4.400-2.800 7.700-6.900 9.300-4.100-1.600-6.900-4.900-6.900-9.300V6zM9 12l2.200 2.200 4-4.200"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3.900c.3 0 .6.200.7.400l2.100 4.400 4.800.7c.7.100 1 .9.5 1.400l-3.500 3.400.8 4.800c.1.700-.6 1.200-1.200.9L12 17.600l-4.300 2.300c-.6.300-1.300-.2-1.200-.9l.8-4.800-3.500-3.400c-.5-.5-.2-1.300.5-1.400l4.800-.7 2.100-4.400c.2-.2.500-.4.800-.4z"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.800"/><ellipse cx="12" cy="12" rx="3.900" ry="8.800"/><path d="M3.400 12h17.200"/></svg>',
  compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.800"/><path d="M15.700 8.300l-2 4.600c-.2.400-.4.600-.8.800l-4.600 2 2-4.600c.2-.4.400-.6.800-.8z"/></svg>',
  friends: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8.300" r="3.500"/><path d="M2.800 19.300c.3-3.500 2.900-5.400 6.200-5.400s5.900 1.900 6.200 5.400z"/><path d="M15.600 5a3.500 3.500 0 0 1 0 6.600M17.800 14.400c2 .6 3.200 2.200 3.400 4.900"/></svg>',
  moon: '<svg viewBox="0 0 24 24"><path d="M19.700 14.700A8.300 8.300 0 0 1 9.300 4.300c.2-.6-.4-1-.9-.7a8.800 8.800 0 1 0 12 12c.3-.5-.1-1.100-.7-.9z"/></svg>',
  trophy: '<svg viewBox="0 0 24 24"><path d="M7.300 4.200h9.400v5.600a4.700 4.700 0 0 1-9.400 0z"/><path d="M7.300 5.900H4.500c0 3.100 1 4.700 3.200 5.100M16.700 5.900h2.800c0 3.100-1 4.700-3.200 5.100M12 14.500v3.200M8.600 20.200v-.7c0-1 .8-1.800 1.800-1.800h3.200c1 0 1.800.8 1.800 1.800v.7z"/></svg>',
  museum: '<svg viewBox="0 0 24 24"><path d="M4.300 9.400 11.400 4.600c.4-.2.800-.2 1.200 0l7.100 4.800z"/><path d="M6.400 12.400v4.400M10.200 12.400v4.400M13.800 12.400v4.400M17.600 12.400v4.400M4.300 19.700h15.400"/></svg>',
  more: '<svg viewBox="0 0 24 24"><path d="M5.500 12h.01M12 12h.01M18.500 12h.01" stroke-width="3.200"/></svg>'
};

/* ---------- explication discrète : une ligne + « i » ; un appui déplie le texte complet (rien n'est caché pour de bon) ---------- */
export function infoNote(short: string, full: string) {
  const box = el("div", "note");
  const b = btn("note-b", null) as HTMLButtonElement; b.setAttribute("aria-expanded", "false");
  b.innerHTML = ICON.info; b.append(el("span", "", short), el("i", "", "▾"));
  const more = el("p", "note-more", full); more.hidden = true;
  b.addEventListener("click", () => { const open = more.hidden !== false; more.hidden = !open; b.setAttribute("aria-expanded", String(open)); box.classList.toggle("open", open); });
  box.append(b, more);
  return box;
}

/* ---------- état vide : le même modèle partout (icône au trait, titre, phrase, un bouton) ---------- */
export function emptyState(o: {icon?: string; title?: string; text: string; action?: HTMLElement | null; cls?: string}) {
  const e = el("div", "es" + (o.cls ? " " + o.cls : ""));
  if (o.icon) e.innerHTML = o.icon;
  if (o.title) e.appendChild(el("b", "", o.title));
  e.appendChild(el("p", "", o.text));
  if (o.action) e.appendChild(o.action);
  return e;
}

/* ---------- LOGO Tuneaway : l'icône de l'app (planète-vinyle, dans la couleur choisie)
   + le mot Tuneaway dans la typo des titres de l'app. Même logo que l'écran d'accueil du téléphone. ---------- */
export function phono(cls?: string) {
  const s = el("span", "phono" + (cls ? " " + cls : "")); s.setAttribute("role", "img"); s.setAttribute("aria-label", "Tuneaway");
  s.append(logoImg(30), el("b", "", "Tuneaway"));
  return s;
}

/* ---------- toast ---------- */
let tt: ReturnType<typeof setTimeout> | undefined;
/** ouvrir un écran chargé à la demande : quand le réseau manque, on le dit au lieu de ne rien faire */
export const late = <M>(load: Promise<M>, go: (m: M) => unknown) => void load.then(go, () => toast(T("Ça n'a pas marché. Réessaie.")));
export function toast(msg: string) { const e = document.getElementById("toast"); if (!e) return; e.textContent = msg; const v = document.querySelector("#v-deck.on.hasvideo .dk-video"); e.classList.toggle("low", !!v && v.getBoundingClientRect().top < 130);   /* jamais sur la vidéo */ e.classList.add("on"); const w = document.getElementById("views"); w?.toggleAttribute("data-say", !e.classList.contains("low"));   /* le titre s'efface sous le message, au lieu de le traverser */ clearTimeout(tt); tt = setTimeout(() => { e.classList.remove("on"); w?.removeAttribute("data-say"); }, 2800); }

/* ---------- pochettes ---------- */
type CoverLike = Pick<Album, "a" | "t"> & {cover?: string | null};
export function artFallback(d: HTMLElement, al: CoverLike) {
  d.classList.add("fb");                                                  // pas de pochette : un carré neutre avec le titre, sans fausse couleur
  const t = el("em"); t.append(el("b", "", al.t || ""), el("span", "", al.a || "")); d.appendChild(t);
}
export const bigCover = (u?: string | null) => u ? u.replace(/\/\d+x\d+bb\./, "/600x600bb.").replace("/250x250-", "/500x500-") : u;
export function cover(al: CoverLike | null | undefined, big?: boolean, cls?: string) {
  const d = el("div", "cov" + (cls ? " " + cls : ""));
  if (al && al.cover) {
    const im = new Image(); im.alt = ""; im.decoding = "async"; im.loading = "lazy"; im.referrerPolicy = "no-referrer";
    im.onerror = () => { im.remove(); artFallback(d, al); };
    im.src = (big ? bigCover(al.cover) : al.cover) || ""; d.appendChild(im);
  } else if (al) artFallback(d, al);
  return d;
}

/* ---------- feuille (panneau qui monte du bas) ---------- */
let sheetClose: (() => void) | null = null, sheetOff: (() => void) | null = null;
/** prévenu quand la dernière fiche se referme (même si elle en a remplacé une autre : fiche d'un disque ouverte depuis une scène) */
const sheetClosed = new Set<() => void>();
export const onSheetClosed = (fn: () => void) => { sheetClosed.add(fn); };
export function openSheet(node: Node, opts: {tall?: boolean; half?: boolean; find?: boolean; onClose?: () => void; closeButton?: boolean; clear?: boolean} = {}) {
  const s = $("sheet"), inner = $("sheetin"); inner.textContent = "";
  const grab = el("div", "grab"), kind = node instanceof HTMLElement ? node : null; if (kind) { grab.dataset.of = kind.className; if (kind.querySelector(".stick")) grab.classList.add("g-stick"); } inner.append(grab, node);   // la poignée sait ce que porte la fiche (:has() faisait recalculer toute la page à chaque geste)
  /* bouton « refermer » (chevron bas) en haut à droite : reste visible pendant le défilement ;
     le glissement vers le bas reste possible */
  if (opts.closeButton) {
    const x = svgBtn("sheet-x", ICON.down, T("Fermer"), () => closeSheet());
    x.addEventListener("pointerdown", e => e.stopPropagation());   // ne pas déclencher le glissement de la poignée
    grab.appendChild(x);
  }
  s.classList.toggle("tall", !!opts.tall && !opts.half); s.classList.toggle("half", !!opts.half); s.classList.toggle("find", !!opts.find); if (opts.find) followKeyboard(); s.scrollTop = 0; s.classList.add("on"); s.setAttribute("aria-hidden", "false");
  s.classList.remove("moved");
  s.onscroll = () => { s.classList.toggle("moved", s.scrollTop > 3); if (opts.half && s.scrollTop > 30 && s.classList.contains("half")) { s.classList.remove("half"); s.classList.add("tall"); } };   // moved : le contenu s'efface sous la poignée
  /* clear : pas de voile sombre (réglage à voir en direct derrière la fiche, ex. le pressage du disque) */
  const scrim = $("scrim"), name = kind?.querySelector("h1,h2,h3")?.textContent; scrim.classList.toggle("clear", !!opts.clear); scrim.classList.add("on"); sheetClose = opts.onClose || null; document.body.classList.add("sheeted");
  if (name) s.setAttribute("aria-label", name); else s.removeAttribute("aria-label"); sheetOff = front(s);
  /* glisser vers le bas pour fermer : la fiche suit le doigt 1:1, le voile s'éclaircit au même rythme ;
     elle se ferme si on la descend assez, OU d'un coup rapide ; vers le haut, elle résiste (élastique) */
  let y0: number | null = null, dy = 0, t0 = 0, h = 1, pid = -1;
  const wide = () => typeof matchMedia === "function" && matchMedia("(min-width:700px)").matches;
  grab.onpointerdown = e => {
    if (y0 != null) return;                                       // un 2e doigt est ignoré
    y0 = e.clientY; dy = 0; t0 = e.timeStamp; pid = e.pointerId; h = s.getBoundingClientRect().height || innerHeight * .6 || 500;
    try { grab.setPointerCapture(e.pointerId); } catch (x) { /* */ }
    s.classList.add("drag"); scrim.classList.add("drag");
  };
  grab.onpointermove = e => {
    if (y0 == null || e.pointerId !== pid) return;
    dy = sheetDrag(e.clientY - y0, h);
    s.style.transform = wide() ? `translate(-50%,${dy}px)` : `translateY(${dy}px)`;
    scrim.style.opacity = String(Math.max(0, 1 - Math.max(0, dy) / h));
  };
  grab.onpointerup = grab.onpointercancel = e => {
    if (y0 == null || e.pointerId !== pid) return; y0 = null;
    s.classList.remove("drag"); scrim.classList.remove("drag"); scrim.style.opacity = ""; s.style.transform = "";
    if (e.type === "pointerup" && sheetDismiss(dy, e.timeStamp - t0, h)) closeSheet();
  };
}
/* ---------- fiche de recherche (find) : elle occupe tout l'écran, son champ reste TOUJOURS en haut ----------
   Avant : posée en bas et haute comme ses résultats, elle passait derrière le clavier dès qu'il y en avait peu, puis remontait. */
let kbOn = false;
function followKeyboard() {
  const v = window.visualViewport; if (kbOn || !v) return; kbOn = true;
  const f = () => {
    const s = $("sheet"); if (!s.classList.contains("on") || !s.classList.contains("find")) return;
    s.style.setProperty("--kb", (v.scale > 1.01 ? 0 : Math.max(0, Math.round(innerHeight - v.height))) + "px");   // place sous les résultats : le dernier reste atteignable
    if (v.scale <= 1.01 && (v.offsetTop > 0 || scrollY > 0)) scrollTo(0, 0);                                          // l'iPhone pousse la page pour montrer le champ : inutile, il est déjà en haut
  };
  v.addEventListener("resize", f); v.addEventListener("scroll", f);
}
/** pose le curseur quand la fiche est arrivée (pendant le mouvement, l'iPhone vise le mauvais endroit) */
export const SHEET_IN_MS = 480;
export const focusField = (i: HTMLInputElement) => { setTimeout(() => { if (!i.isConnected) return; i.focus({preventScroll: true}); if (i.value) i.select(); }, SHEET_IN_MS); };
/** déplacement de la fiche pour un glissement brut : 1:1 vers le bas, élastique vers le haut (de plus en plus dur) */
export function sheetDrag(raw: number, h: number) {
  if (raw >= 0) return raw;
  const o = -raw, c = .55; return -(o * h * c) / (h + c * o) * .35;
}
/** on ferme si la fiche est descendue de 30 % (160 px au plus), ou d'un coup rapide (> 0,4 px/ms sur au moins 24 px) */
export function sheetDismiss(dy: number, ms: number, h: number) {
  return dy > Math.min(160, h * .3) || (ms > 0 && dy > 24 && dy / ms > .4);
}
export function closeSheet() {
  const s = $("sheet"); if (!s.classList.contains("on")) return;
  s.classList.remove("on"); s.setAttribute("aria-hidden", "true"); $("scrim").classList.remove("on"); document.body.classList.remove("sheeted"); sheetOff?.(); sheetOff = null;
  const f = sheetClose; sheetClose = null; if (f) f();
  sheetClosed.forEach(fn => fn());
}
export const sheetIsOpen = () => $("sheet").classList.contains("on");
/* clavier (ordinateur) : Échap referme la fiche ouverte */
if (typeof document !== "undefined") document.addEventListener("keydown", e => { if (e.key === "Escape" && !e.defaultPrevented && document.getElementById("sheet")?.classList.contains("on")) closeSheet(); });

/** titre de section (numéro + titre + compteur) */
export function sec(num: string | null, title: string, count?: number | string | null) {
  const h = el("div", "sec"); if (num) h.appendChild(el("i", "", num)); h.appendChild(el("h2", "", title)); if (count != null) h.appendChild(el("span", "", String(count))); return h;
}
export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
export const eur = (n: number) => fmtEur(n);
