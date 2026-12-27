/* L'AUDIOGUIDE en cours : un genre, un chapitre, une voix. Il continue d'un écran du musée à l'autre ; livre, casque et barre du bas l'écoutent. */
import {t as T} from "../../i18n/i18n";
import {P, toggle as deckToggle} from "../platine/player";
import {linesOf} from "./oral";
import {Voice, RATES} from "./voix";
import {markAt, markRead, museeMem, saveRate} from "./musee";
import {hush} from "./ecoute";
import type {Shown} from "./cadre";
const LOCALE: Record<string, string> = {fr: "fr-FR", en: "en-US", es: "es-ES", de: "de-DE", it: "it-IT", ja: "ja-JP"};
export type Guide = ReturnType<typeof makeGuide>;
/** none = pas de voix sur cet appareil · all = le parcours entier vient d'être fini pour la première fois */
export function makeGuide(on: {none(): void; all(): void}) {
  const ears = new Set<() => void>(); let s: Shown | null = null, i = 0, voice: Voice | null = null, ended = false;
  const tell = () => ears.forEach(f => f());
  const quiet = () => { hush(); if (P.state === "playing" || P.state === "starting") deckToggle(); };   // extrait et platine se taisent
  const load = (n: number, at = 0) => {
    const c = s!.g.chapters[n], x = s!.tx.chapters[c.id]; i = n; ended = false; markAt(s!.g.id, c.id);
    /* la voix annonce dans la langue du récit, pas dans celle de l'appli */ const N = s!.g.chapters.length, fr = s!.lang === "fr";
    voice!.load(linesOf(x, fr ? `Chapitre ${n + 1} sur ${N}. ${x.title}.` : T("Chapitre {0} sur {1}. {2}.", {0: n + 1, 1: N, 2: x.title}), fr ? "Ce qu'il faut retenir." : T("Ce qu'il faut retenir") + ".", s!.tx.say), c.audioSrc?.[s!.lang], at);
  };
  const over = (why: "end" | "none") => {
    if (why === "none") { tell(); on.none(); return; }
    if (markRead(s!.g, s!.g.chapters[i].id)) on.all();
    if (i + 1 < s!.g.chapters.length) { load(i + 1); voice!.play(); } else { ended = true; tell(); }
  };
  const wake = () => { if (!document.hidden) voice?.wake(); }; document.addEventListener("visibilitychange", wake);
  return {
    get s() { return s; }, get i() { return i; }, get playing() { return !!voice?.playing; }, get line() { return voice?.lines[voice.i]; }, get at() { return voice?.i || 0; }, get count() { return voice?.lines.length || 0; }, get rate() { return voice?.rate || 1; }, get ended() { return ended; },
    /** le chapitre affiché est-il celui qu'on écoute ? */
    is: (x: Shown, n: number) => s?.g === x.g && i === n,
    start(x: Shown, n: number) { quiet(); if (!voice || s?.g !== x.g) { voice?.stop(); voice = new Voice(LOCALE[x.lang], tell, over); voice.rate = museeMem().rate || 1; s = x; load(n); } else if (i !== n || ended) load(n); voice.play(); },
    toggle() { if (!voice) return; if (!voice.playing) { quiet(); if (ended) load(i); } voice.toggle(); },
    pause() { voice?.pause(); },
    seek(n: number) { ended = false; voice?.seek(n); },
    chapter(n: number) { if (!voice || !s!.g.chapters[n]) return; const go = voice.playing; load(n); if (go) voice.play(); },
    speed() { const r = RATES[(RATES.indexOf(voice?.rate || 1) + 1) % RATES.length]; voice?.setRate(r); saveRate(r); },
    stop() { voice?.stop(); voice = null; s = null; ended = false; tell(); },
    hear(f: () => void) { ears.add(f); return () => { ears.delete(f); }; },
    end() { voice?.stop(); voice = null; ears.clear(); document.removeEventListener("visibilitychange", wake); }
  };
}
