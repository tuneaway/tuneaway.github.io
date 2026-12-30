/* =====================================================================
   MOTEURS DE LECTURE (interchangeables).
   · Aujourd'hui : « extrait 30 s » = un simple élément <audio>, SANS aucun traitement du flux.
   · Écoute en entier : la vidéo YouTube, dans youtube.ts (même interface).
   · Demain (compte développeur Apple) : un moteur MusicKit avec la même interface, branché par setEngine().
     Faces, reprise, écran verrouillé et interface ne bougent pas.
   ===================================================================== */
import type {Track} from "../../core/types";

/** Ce que le moteur signale au lecteur. Le moteur filtre lui-même ses bruits internes (son muet de déverrouillage, fin de piste…). */
export interface EngineEvents {
  ended(): void;
  meta(): void;
  /** pause venue de l'extérieur (Centre de contrôle, écouteurs…), pas une fin de piste */
  paused(): void;
  resumed(): void;
  playing(): void;
  /** le son attend la suite (réseau coupé ou trop lent) */
  waiting(): void;
  error(): void;
  time(): void;
  /** le navigateur a refusé de lancer la vidéo : il faut un nouvel appui */
  blocked?(): void;
  /** vidéo indisponible : le moteur est passé à l'extrait du même morceau (was : la lecture était demandée) */
  swapped?(was: boolean): void;
}
export interface Engine {
  readonly kind: string;
  /** true = morceaux entiers (MusicKit) ; false = extraits */
  readonly full: boolean;
  /** charge la piste ; `at` = position de départ en secondes (reprise) */
  load(tr: Track, at?: number): void;
  play(): Promise<void> | void;
  /** relance le chargement de la piste en cours (son bloqué) */
  retry(): Promise<void> | void;
  pause(): void;
  seek(t: number): void;
  readonly t: number;
  readonly d: number;
  /** cette piste est-elle déjà chargée (pour reprendre sans recharger) ? */
  isLoaded(tr: Track | null | undefined): boolean;
  /** iOS : le son doit naître d'un geste de l'utilisateur */
  unlock(): void;
  bind(ev: EngineEvents): void;
  /** vidéo : elle démarre quand elle veut (pub, appui dans la vidéo) ; on attend son vrai départ au lieu de la relancer */
  readonly patient?: boolean;
  /** position de départ possible pour cette piste */
  fit?(tr: Track, at: number): number;
  /** cette piste peut-elle être écoutée ? (par défaut : elle a un extrait) */
  can?(tr: Track | null | undefined): boolean;
  /** vidéo : démarre à l'instant de l'appui, SON COUPÉ, pendant que le bras se pose ; play() remet au début et rend le son (l'iPhone refuse un départ plus tardif) */
  early?(): void;
  /** les vidéos d'une liste officielle (vide : liste retirée) ; ne joue rien */
  videosIn?(list: string): Promise<string[]>;
  /** charge le son d'une piste d'avance, à côté de ce qui joue : elle partira à l'instant de l'appui */
  warm?(tr: Track): void;
  /** prépare la piste sans la lancer */
  cue?(tr: Track, at: number): void;
}

/* ---------- moteur « extrait 30 s » ---------- */
const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
/* Deux lecteurs <audio> qui se relaient : pendant que l'un joue (ou se tait), l'autre charge d'avance le son du disque qu'on regarde.
   À l'appui, on échange les deux : le son est déjà là, il part tout de suite.
   iPhone : un lecteur n'a le droit de jouer que s'il a été réveillé PENDANT un appui (le doigt qui se relève, pas le doigt qui se pose).
   On les réveille donc tous les deux, et on recommence à chaque appui tant que ce n'est pas prouvé (avant : un seul essai, au mauvais moment). */
export function createPreviewEngine(): Engine {
  const make = () => { const a = new Audio(); a.preload = "auto"; a.setAttribute("playsinline", ""); (a as HTMLAudioElement & {playsInline: boolean}).playsInline = true; return a; };
  let au = make(), spare: HTMLAudioElement | null = null;
  const awake = new WeakSet<HTMLAudioElement>(), base = (a: HTMLAudioElement) => (a.src || "").split("#")[0];
  const loaded = (a: HTMLAudioElement) => !!a.src && a.src !== SILENT, real = () => loaded(au);
  let ev: EngineEvents | null = null;
  /* le son muet de déverrouillage (iOS) ne doit RIEN déclencher : sinon son chargement « consommait »
     la position de reprise et la lecture repartait à 0:00 */
  const listen = (a: HTMLAudioElement) => {
    const on = (type: string, fn: () => void, any = false) => a.addEventListener(type, () => { if (a === au && (any || real())) fn(); });
    on("ended", () => ev?.ended()); on("loadedmetadata", () => ev?.meta()); on("pause", () => { if (!a.ended) ev?.paused(); }); on("play", () => ev?.resumed());
    on("playing", () => ev?.playing()); on("waiting", () => ev?.waiting()); on("error", () => ev?.error()); on("timeupdate", () => ev?.time(), true);
    a.addEventListener("playing", () => awake.add(a));
  };
  listen(au);
  const second = () => { if (!spare) { spare = make(); listen(spare); } return spare; };
  const wake = (a: HTMLAudioElement) => {
    if (awake.has(a)) return;
    if (loaded(a)) { if (a !== au && a.paused !== false) a.load(); return; }              // déjà un vrai son : le recharger pendant l'appui suffit
    a.src = SILENT; const p = a.play(); if (p) p.then(() => { awake.add(a); if (a.src === SILENT) a.pause(); }).catch(() => {});
  };
  return {
    kind: "preview", full: false,
    /* reprise : la position est donnée dans l'adresse (#t=15.0, norme « media fragments », gérée par Safari) :
       le son démarre directement au bon endroit, sans déplacement après coup (qu'iPhone ignore parfois) */
    load(tr, at) {
      if (spare && tr.src && !(at && at > 0) && base(spare) === tr.src && !spare.error) { const old = au; au = spare; spare = old; old.pause(); if (au.currentTime) au.currentTime = 0; return; }   // déjà prêt à côté
      au.src = (tr.src || "") + (at && at > 0 ? "#t=" + at.toFixed(1) : "");
    },
    warm(tr) { if (!tr.src || base(au) === tr.src) return; const a = second(); if (base(a) !== tr.src) { a.src = tr.src; a.load(); } },
    play() { return au.play(); },
    /* relancé au même endroit : un simple load() repartirait du début */
    retry() { const t = au.currentTime; if (t > 0) au.src = base(au) + "#t=" + t.toFixed(1); else au.load(); return au.play(); },
    pause() { au.pause(); },
    seek(t) { try { au.currentTime = Math.max(0, t); } catch (e) { /* pas encore prêt */ } },
    get t() { return au.currentTime || 0; },
    get d() { return isFinite(au.duration) && au.duration > 0 ? au.duration : 30; },
    isLoaded(tr) { return real() && !au.error && !!tr && base(au) === tr.src; },
    unlock() {
      try { const n = navigator as Navigator & {audioSession?: {type: string}}; if (n.audioSession) n.audioSession.type = "playback"; } catch (e) { /* non géré */ }
      wake(au); if (spare) wake(spare);
    },
    bind(e) { ev = e; }
  };
}
