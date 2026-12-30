/* La face d'un genre : un vrai disque, le plus connu de ses artistes vérifiés (data/faces.ts, écrit par tools/racines/ecrire.mjs). */
import {FACES} from "../../data/faces";
import {unpack} from "../../services/data";
import {sceneById} from "../discovery/discover";
import type {Album} from "../../core/types";

const ROW = new Map(FACES.split("\n").map(l => { const [id, ...r] = l.split("|"); return [id, r] as const; })), MADE = new Map<string, Album | null>();
/** toujours le même objet : le lecteur sait ainsi que c'est lui qui joue */
export function faceOf(id: string): Album | null {
  if (MADE.has(id)) return MADE.get(id)!;
  const r = ROW.get(id), sc = r && sceneById(id); let al: Album | null = null;
  if (r && sc) { const x = unpack([+r[0], r[2], +r[3] || null, r[4], r[5], "", r[1]], r[1]) as Album | null; al = x && {...x, sc: id, cc2: sc.pays}; }
  MADE.set(id, al); return al;
}
/** la même pochette, à la bonne taille */
export const coverAt = (al: Album | null, px: number) => (al?.cover || "").replace(/\/\d+x\d+bb\./, `/${px}x${px}bb.`);
