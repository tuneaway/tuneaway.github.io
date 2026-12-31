/* Un morceau précis (Mélangeur, Remonter le temps) : son disque d'origine, qui sait par quel morceau commencer (« hit », lu par player.ts).
   Une ligne des fichiers de données : numéro Apple|disque|année|pochette|pays (« » = FR)|artiste|morceau. Chaque titre a été retrouvé chez Apple avant d'être écrit. */
import {unpack} from "../services/data";
import type {Album} from "../core/types";

export function songOf(line: string): Album | null {
  const [id, t, y, cover, cc, a, hit] = line.split("|"); if (!hit) return null;
  const al = unpack([+id, t, +y || null, cover, cc, "", a], a) as Album | null; return al && {...al, hit};
}
