/* =====================================================================
   LE RAYON DU JOUR : six disques de six pays, les mêmes toute la journée pour tout le monde (30/12).
   Un disque par genre (sa « face », data/faces.ts) : la pochette est déjà connue, rien à demander à Apple.
   Le grand, en premier : un genre que tout le monde connaît ; les cinq autres viennent de n'importe où.
   ===================================================================== */
import {FACES} from "../../data/faces";
import {VEDETTES} from "../../data/vedettes";
import {faceOf} from "../racines/faces";
import {hashStr, rng} from "../../core/util";
import type {Album} from "../../core/types";

let ids: string[] | null = null;
export function dayShelf(d = new Date(), n = 6): Album[] {
  ids ??= FACES.split("\n").map(l => l.slice(0, l.indexOf("|"))).filter(Boolean);
  const r = rng(hashStr(`rayon:${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`)), out: Album[] = [], from = new Set<string>(), by = new Set<string>();
  const take = (pool: string[]) => {
    while (pool.length) {
      const al = faceOf(pool.splice(Math.floor(r() * pool.length), 1)[0]); if (!al || !al.cover || !al.year) continue;
      const cc = String(al.cc2 || ""), who = al.a.toLowerCase(); if (!cc || from.has(cc) || by.has(who)) continue;
      from.add(cc); by.add(who); out.push(al); return;
    }
  };
  take([...VEDETTES]); const pool = ids.slice(); while (out.length < n && pool.length) take(pool);
  return out;
}
