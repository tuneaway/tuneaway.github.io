/* L'AUDIOGUIDE, côté texte (pur : testé). Le même récit que le livre, préparé pour l'oreille : phrase par phrase, chacune avec l'archive à montrer.
   Les sous-titres ne sont pas dits ; les encarts sont annoncés ; les signes que la voix lirait mal sont remplacés. */
import type {ChapterText} from "../../data/musee/types";
/** say = ce que la voix dit · text = ce qu'on lit à l'écran · block = bloc du récit (-1 = annonce, story.length = « à retenir ») · pic = archive à l'écran */
export interface Line { say: string; text: string; block: number; pic?: string }

export function speakable(s: string, words: Record<string, string> = {}): string {
  let x = s; Object.entries(words).sort((a, b) => b[0].length - a[0].length).forEach(([k, v]) => { x = x.split(k).join(v); });
  return x.replace(/[«»"“”]/g, "").replace(/\s*\(([^)]*)\)/g, ", $1,").replace(/\b(1[6-9]\d\d|20\d\d)-(1[6-9]\d\d|20\d\d)\b/g, "$1 à $2").replace(/\s*[/·]\s*/g, ", ").replace(/,\s*([.,;:!?])/g, "$1").replace(/[\s\u00a0\u202f]+/g, " ").trim();
}
/** coupe en phrases sans casser « M. » ni les initiales ; un guillemet fermant reste avec sa phrase */
export const sentences = (s: string) => s.replace(/([.!?…][»”"]?|[.!?…][\s\u00a0\u202f]»)\s+(?=[«“"]?[\s\u00a0\u202f]?[A-ZÀ-ÖØ-Þ0-9])/g, (m, a: string, i: number) => /(^|[\s.])[A-ZÀ-Þ]$/.test(s.slice(Math.max(0, i - 2), i)) ? m : a + "\u0001").split("\u0001").map(x => x.trim()).filter(Boolean);

export function linesOf(c: ChapterText, open: string, keep: string, words: Record<string, string> = {}): Line[] {
  const out: Line[] = []; let pic = c.story.map(b => ("pic" in b ? b.pic : undefined)).find(Boolean);
  const push = (text: string, block: number) => sentences(text).forEach(t => out.push({say: speakable(t, words), text: t, block, pic}));
  push(open, -1); push(c.here, -1);
  c.story.forEach((b, i) => { if ("h" in b) return; if (b.pic) pic = b.pic; if ("who" in b) push(b.who + ", " + b.role + ".", i); else if ("note" in b) push(b.note + ".", i); push(b.p, i); });
  push(keep, c.story.length); c.keep.forEach(k => push(k, c.story.length));
  return out;
}
/** où en est un enregistrement (0 à 1) → la phrase en cours, d'après la longueur des phrases */
export function lineAt(lines: Line[], part: number): number {
  const all = lines.reduce((n, l) => n + l.say.length, 0); let sum = 0;
  for (let i = 0; i < lines.length; i++) { sum += lines[i].say.length; if (sum / all > part) return i; } return Math.max(0, lines.length - 1);
}
export const partAt = (lines: Line[], i: number) => { const all = lines.reduce((n, l) => n + l.say.length, 0) || 1; return lines.slice(0, i).reduce((n, l) => n + l.say.length, 0) / all; };
