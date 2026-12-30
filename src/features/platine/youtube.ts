/* =====================================================================
   ÉCOUTE EN ENTIER AVEC YOUTUBE : lecteur officiel (YouTube IFrame API), rien d'autre.
   Règles (YouTube et Tao) : la vidéo reste toujours visible, 200 × 200 au moins, sans rien par-dessus ; jamais de son seul,
   d'extraction ni de lecture cachée. Quitter la Platine, ouvrir une fiche ou verrouiller le téléphone met donc en pause (player.ts : hideVideo).
   · Rien n'est demandé à YouTube tant que la personne n'a pas choisi « En entier » (script chargé à la première vidéo seulement).
   · Le lecteur est réduit à la taille minimale permise (200 × 200), à la place de la pochette ; nos boutons et notre barre de temps le commandent.
   · Les pubs sont celles de YouTube : on ne les cache pas et on ne les saute pas.
   · iPhone : la vidéo doit partir PENDANT l'appui sur notre bouton (early) ; sinon il la refuse et il fallait appuyer dans la vidéo.
   · En pause ou à l'arrêt, le lecteur n'est pas affiché : la pochette est à sa place (donc ni titre ni liens de YouTube). Dès qu'il joue, il est visible, sans rien dessus.
   ===================================================================== */
import type {Track} from "../../core/types";
import type {Engine, EngineEvents} from "./engine";

interface YTPlayer {
  getPlaylist(): string[] | null; destroy(): void;
  loadVideoById(o: {videoId: string; startSeconds?: number}): void; cueVideoById(o: {videoId: string; startSeconds?: number}): void;
  playVideo(): void; pauseVideo(): void; mute(): void; unMute(): void; seekTo(t: number, ahead: boolean): void; getCurrentTime(): number; getDuration(): number;
}
interface YTApi { Player: new (node: HTMLElement, o: object) => YTPlayer }
type Win = Window & {YT?: YTApi & {loaded?: number}; onYouTubeIframeAPIReady?: () => void};

/** la boîte de la vidéo : un seul exemplaire, posé une fois dans la Platine et jamais déplacé (déplacer un lecteur le recharge) */
export const videoBox = (() => { let b: HTMLElement | null = null; return () => { if (!b) { b = document.createElement("div"); b.className = "dk-video"; b.hidden = true; b.appendChild(document.createElement("div")); } return b; }; })();

export const API_MS = 12000;
let api: Promise<YTApi> | null = null;
function loadApi(): Promise<YTApi> {
  return api || (api = new Promise<YTApi>((ok, ko) => {
    const w = window as Win; if (w.YT && w.YT.Player) { ok(w.YT); return; }
    const s = document.createElement("script"), fail = () => { clearTimeout(t); s.remove(); api = null; ko(new Error("youtube")); }, t = setTimeout(fail, API_MS);
    w.onYouTubeIframeAPIReady = () => { clearTimeout(t); ok(w.YT!); };
    s.src = "https://www.youtube.com/iframe_api"; s.onerror = fail; document.head.appendChild(s);
  }));
}

/** le contenu d'une liste : un lecteur neuf à chaque fois (un lecteur déjà ouvert répond parfois avec la liste d'avant), qui ne joue rien, puis disparaît */
export const LIST_MS = 6000;
async function videosIn(list: string): Promise<string[]> {
  const YT = await loadApi(), box = document.createElement("div"); box.className = "yt-list"; box.setAttribute("aria-hidden", "true"); box.appendChild(document.createElement("div")); document.body.appendChild(box);
  let x: YTPlayer | null = null, poll: ReturnType<typeof setInterval> | undefined, t: ReturnType<typeof setTimeout> | undefined;
  try {
    return await new Promise<string[]>((ok, ko) => {
      t = setTimeout(() => ko(new Error("youtube")), LIST_MS);
      x = new YT.Player(box.firstElementChild as HTMLElement, {width: "200", height: "200", playerVars: {playsinline: 1, controls: 0, origin: location.origin, listType: "playlist", list},
        events: {onError: () => ok([]), onReady: () => { poll = setInterval(() => { const L = x && x.getPlaylist(); if (L && L.length) ok(L.slice()); }, 50); }}});
    });
  } finally { clearTimeout(t); clearInterval(poll); try { (x as YTPlayer | null)?.destroy(); } catch (e) { /* déjà parti */ } box.remove(); }
}

export function createYoutubeEngine(): Engine {
  let ev: EngineEvents | null = null, p: YTPlayer | null = null, making: Promise<YTPlayer> | null = null;
  /** want = la vidéo voulue ; on = celle que le lecteur a vraiment ; go = lecture demandée ; ran = elle a déjà démarré */
  let want: {id: string; at: number; ms: number} | null = null, onId = "", go = false, ran = false, quiet = false, state = -1, tick: ReturnType<typeof setInterval> | undefined;
  const beat = (on: boolean) => { clearInterval(tick); if (on) tick = setInterval(() => ev?.time(), 250); };
  const changed = (s: number) => {
    state = s; beat(s === 1 && !quiet); if (!want || onId !== want.id || quiet) return;
    if (s === 1) { go = true; if (!ran) { ran = true; ev?.meta(); } ev?.resumed(); ev?.playing(); }
    else if (s === 2) { if (E.d - E.t > 1.5) { go = false; ev?.paused(); } }        // YouTube signale parfois « pause » juste avant « fin »
    else if (s === 0) { go = false; ev?.ended(); }
  };
  const player = () => making || (making = loadApi().then(YT => new Promise<YTPlayer>((ok, ko) => {
    const slot = videoBox().firstElementChild as HTMLElement, t = setTimeout(() => ko(new Error("youtube")), API_MS);
    const x: YTPlayer = new YT.Player(slot, {width: "100%", height: "100%", playerVars: {playsinline: 1, controls: 0, fs: 0, iv_load_policy: 3, rel: 0, origin: location.origin},
      events: {onReady: () => { clearTimeout(t); p = x; ok(x); }, onStateChange: (e: {data: number}) => changed(e.data), onError: () => { if (want && onId === want.id) { quiet = false; ev?.error(); } }, onAutoplayBlocked: () => { if (!quiet && go) { go = false; ev?.blocked?.(); } }}});
  })).catch(e => { making = null; throw e; }));
  /** met le lecteur d'accord avec ce qui est voulu */
  const sync = () => {
    const w = want; if (!w) return;
    const act = (x: YTPlayer) => {
      if (want !== w) return;
      if (go) { if (quiet) x.mute(); else x.unMute(); }
      if (onId !== w.id || !w.ms) { onId = w.id; ran = false; const o = {videoId: w.id, startSeconds: w.at}; if (go) x.loadVideoById(o); else x.cueVideoById(o); return; }
      if (go) x.playVideo(); else if (state !== 0 && state !== 5) x.pauseVideo();
    };
    if (p) act(p); else player().then(act, () => { if (want === w) { quiet = false; ev?.error(); } });   // lecteur prêt : tout de suite, pendant l'appui
  };
  const E: Engine = {
    kind: "youtube", full: true, patient: true, videosIn,
    load(tr: Track, at = 0) {
      if (want && want.id === tr.yt && onId === want.id && !ran && (quiet || Math.abs(want.at - at) < .05)) { want.at = at; return; }   // déjà prête, ou déjà en route son coupé
      quiet = false; want = {id: String(tr.yt || ""), at, ms: tr.ms || 1}; onId = ""; ran = false; go = false; beat(false); queueMicrotask(sync);
    },
    early() { quiet = go = true; sync(); },
    play() {
      go = true; if (!quiet) { if (p && onId) sync(); return; }
      quiet = false; if (!p) return;                                       // pas encore prêt : partira avec le son
      if (state !== 1) { sync(); return; }
      const at = want ? want.at : 0; if (p.getCurrentTime() > 0 && Math.abs(p.getCurrentTime() - at) > .3) p.seekTo(at, true);
      p.unMute();                                                        // le son seulement une fois revenue au début
      changed(1);
    },
    retry() { quiet = false; go = true; sync(); },
    pause() { go = quiet = false; if (p && onId && state !== 0 && state !== 5) p.pauseVideo(); }   /* même si YouTube la dit déjà en pause : une lecture demandée juste avant peut encore partir */,
    seek(t) { if (p && ran) p.seekTo(Math.max(0, t), true); else if (want) { want.at = Math.max(0, t); onId = ""; if (p) sync(); } },
    get t() { return p && ran ? p.getCurrentTime() || 0 : want ? want.at : 0; },
    get d() { const x = p && ran ? p.getDuration() : 0; return x > 0 ? x : want ? want.ms / 1000 : 0; },
    isLoaded(tr) { return !!tr && !!want && want.id === tr.yt; },
    unlock() { /* le geste compte dans la vidéo elle-même */ },
    bind(e) { ev = e; }
  };
  return E;
}

/** les deux moteurs derrière un seul : la vidéo quand elle existe et qu'on l'a choisie, sinon l'extrait Apple. Vidéo indisponible → extrait du même morceau. */
export function createDualEngine(preview: Engine, full: Engine, chosen: () => boolean): Engine {
  let ev: EngineEvents | null = null, cur = preview, last: Track | null = null, on = false; const bad = new Set<string>();
  const video = (tr: Track | null | undefined) => !!tr && !!tr.yt && !bad.has(tr.yt) && chosen();
  const pick = (tr: Track) => { const e = video(tr) ? full : preview; if (e !== cur) { cur.pause(); cur = e; } last = tr; return e; };
  const only = (e: Engine): EngineEvents => {
    const f = (k: keyof EngineEvents) => () => { if (cur === e) (ev?.[k] as (() => void) | undefined)?.(); };
    return {ended: f("ended"), meta: f("meta"), paused: f("paused"), resumed: f("resumed"), playing: f("playing"), waiting: f("waiting"), time: f("time"), error: f("error"), blocked: f("blocked")};
  };
  preview.bind(only(preview));
  full.bind({...only(full), error() {
    if (cur !== full || !last) return; const tr = last, was = on;
    if (tr.yt) bad.add(tr.yt); full.pause(); cur = preview;
    if (!tr.src) { ev?.error(); return; }
    preview.load(tr, 0); ev?.swapped?.(was); if (was) { const p = preview.play(); if (p && p.catch) p.catch(() => {}); }
  }});
  return {
    get kind() { return cur.kind; }, get full() { return cur.full; }, get patient() { return cur === full; },
    /** l'extrait ne dure que 30 s : une position prise dans la vidéo n'y existe pas */
    fit: (tr, at) => video(tr) || at < 28 ? at : 0,
    can: tr => !!tr && (!!tr.src || video(tr)), videosIn: full.videosIn,
    cue(tr, at) { if (video(tr)) pick(tr).load(tr, at); else pick(tr); on = false; },
    load(tr, at) { const e = pick(tr); if (!(e === full && full.isLoaded(tr) && !at)) e.load(tr, at); on = false; },
    warm(tr) { if (!video(tr)) preview.warm?.(tr); },
    early() { if (cur === full) full.early?.(); },
    play() { on = true; return cur.play(); }, retry() { on = true; return cur.retry(); }, pause() { on = false; cur.pause(); }, seek(t) { cur.seek(t); },
    get t() { return cur.t; }, get d() { return cur.d; },
    isLoaded(tr) { return !!tr && video(tr) === (cur === full) && cur.isLoaded(tr); },
    unlock() { preview.unlock(); }, bind(e) { ev = e; }
  };
}
