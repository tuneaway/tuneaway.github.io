/* =====================================================================
   LA VOIX DE L'AUDIOGUIDE. Deux sources, une seule commande :
   · un enregistrement (audioSrc du chapitre), s'il existe ;
   · sinon la voix du téléphone (speechSynthesis), phrase par phrase.
   Pause = on arrête et on retient la phrase : reprendre la redit du début (la vraie pause de Safari se bloque).
   ===================================================================== */
import {lineAt, partAt, type Line} from "./oral";
export type VoiceEnd = "end" | "none";
export const RATES = [1, 1.25, 1.5];

/** la voix la plus naturelle dans la langue demandée */
export function bestVoice(list: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | null {
  const l = lang.slice(0, 2), ok = list.filter(v => v.lang.toLowerCase().replace("_", "-").startsWith(l)); if (!ok.length) return null;
  const pts = (v: SpeechSynthesisVoice) => (/natural|premium|neural/i.test(v.name) ? 8 : 0) + (/enhanced|améliorée|amélioré|google/i.test(v.name) ? 5 : 0) + (/^(audrey|aurélie|amélie|thomas|marie|denise|henri)\b/i.test(v.name) ? 2 : 0) + (v.lang.toLowerCase().replace("_", "-") === lang.toLowerCase() ? 3 : 0) + (/compact|eloquence|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|jacques)\b/i.test(v.name) ? -6 : 0) + (v.default ? 1 : 0);
  return [...ok].sort((a, b) => pts(b) - pts(a))[0];
}
export const canSpeak = () => typeof speechSynthesis !== "undefined" && typeof SpeechSynthesisUtterance !== "undefined";

export class Voice {
  lines: Line[] = []; i = 0; playing = false; rate = 1;
  private aud: HTMLAudioElement | null = null; private tok = 0; private watch = 0; kept: SpeechSynthesisUtterance | null = null; private lock: {release(): Promise<void>} | null = null;
  constructor(private lang: string, private paint: () => void, private over: (why: VoiceEnd) => void) {}

  /** prépare un chapitre ; play() le lance */
  load(lines: Line[], src?: string, at = 0) {
    this.stop(); this.lines = lines; this.i = Math.min(at, lines.length - 1);
    if (src) { const a = this.aud = new Audio(src); a.preload = "auto"; a.setAttribute("playsinline", ""); a.ontimeupdate = () => { const n = lineAt(lines, a.currentTime / (a.duration || 1e9)); if (n !== this.i) { this.i = n; this.paint(); } }; a.onended = () => this.finish("end"); a.onerror = () => { if (this.aud !== a) return; this.aud = null; if (this.playing) this.say(); }; }   // enregistrement introuvable : la voix du téléphone prend le relais
    this.paint();
  }
  play() {
    if (this.playing || !this.lines.length) return; this.playing = true; void this.awake();
    if (this.aud) { this.aud.playbackRate = this.rate; const a = this.aud, go = () => { if (Math.abs(lineAt(this.lines, a.currentTime / (a.duration || 1e9)) - this.i) > 0) a.currentTime = partAt(this.lines, this.i) * (a.duration || 0); }; if (a.readyState) go(); else a.onloadedmetadata = go; void a.play().catch(() => { if (this.aud === a) this.pause(); }); } else this.say();
    this.paint();
  }
  pause() { if (!this.playing) return; this.playing = false; this.tok++; clearInterval(this.watch); this.aud?.pause(); if (canSpeak()) speechSynthesis.cancel(); this.sleep(); this.paint(); }
  toggle() { if (this.playing) this.pause(); else this.play(); }
  stop() { this.pause(); this.tok++; if (this.aud) { this.aud.onerror = this.aud.onended = this.aud.ontimeupdate = null; this.aud.removeAttribute("src"); this.aud = null; } }
  /** va à une phrase */
  seek(n: number) { this.i = Math.max(0, Math.min(this.lines.length - 1, n)); if (this.aud) { if (this.aud.duration) this.aud.currentTime = partAt(this.lines, this.i) * this.aud.duration + .05; } else if (this.playing) this.say(); this.paint(); }
  setRate(r: number) { this.rate = r; if (this.aud) this.aud.playbackRate = r; else if (this.playing) this.say(); this.paint(); }
  /** de retour dans l'appli : la voix a pu être coupée par le téléphone */
  wake() { if (this.playing) { void this.awake(); if (!this.aud && canSpeak() && !speechSynthesis.speaking) this.say(); } }

  private finish(why: VoiceEnd) { this.playing = false; this.tok++; clearInterval(this.watch); this.sleep(); this.paint(); this.over(why); }
  private say() {
    if (!canSpeak()) { this.finish("none"); return; }
    const s = speechSynthesis, my = ++this.tok, l = this.lines[this.i], u = this.kept = new SpeechSynthesisUtterance(l.say), v = bestVoice(s.getVoices(), this.lang);
    u.lang = this.lang; if (v) u.voice = v; u.rate = this.rate; let begun = false, tries = 0, since = Date.now();
    const next = () => { if (my !== this.tok) return; if (this.i + 1 >= this.lines.length) { this.finish("end"); return; } this.i++; this.paint(); this.say(); };
    u.onstart = () => { begun = true; }; u.onend = next;
    u.onerror = e => { if (my !== this.tok || e.error === "interrupted" || e.error === "canceled") return; if (e.error === "not-allowed" || tries++ > 1) { if (e.error === "not-allowed") this.pause(); else this.finish("none"); return; } since = 0; };
    if (s.speaking || s.pending) { s.cancel(); setTimeout(() => { if (my === this.tok) s.speak(u); }, 60); } else s.speak(u);   // la première phrase part dans le geste (règle de l'iPhone)
    clearInterval(this.watch); this.watch = window.setInterval(() => {   // certaines voix oublient de dire qu'elles ont fini, ou ne démarrent pas
      if (my !== this.tok || document.hidden || s.speaking || s.pending || Date.now() - since < 1800) return;
      if (begun) next(); else if (tries++ < 2) { since = Date.now(); s.cancel(); s.speak(u); } else this.finish("none");
    }, 600);
  }
  /** l'écran reste allumé pendant l'écoute : éteint, le téléphone coupe sa voix */
  private async awake() { try { const w = (navigator as unknown as {wakeLock?: {request(t: string): Promise<{release(): Promise<void>}>}}).wakeLock; if (!w || this.lock) return; const l = await w.request("screen"); if (this.playing) this.lock = l; else void l.release(); } catch { /* refusé : tant pis */ } }
  private sleep() { void this.lock?.release().catch(() => {}); this.lock = null; }
}
