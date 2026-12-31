/* Ce qu'on écrit d'un genre, qu'il soit signé ou de l'Atlas : son nom, sa ville, son pays, ses années, dans la langue choisie. */
import {familyOf, worldById} from "../../data/mondial";
import {SCENE_FAM} from "../../data/vedettes";
import {sceneById} from "../discovery/discover";
import * as CUR from "../discovery/curation";
import type {Scene} from "../discovery/types";
import {COUNTRIES as COUNTRIES_JS} from "../../data/countries";
import {countryName} from "../../i18n/i18n";

const SC = CUR.SC as unknown as Map<string, Scene>;
const FR: Record<string, string> = Object.fromEntries((COUNTRIES_JS as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));

export interface Info { id: string; nom: string; ville: string; pays: string; annees: string; color: string }
export function info(id: string): Info | null {
  const s = SC.get(id), g = s ? undefined : worldById.get(id), x = s || g; if (!x) return null;
  return {id, nom: x.nom, ville: s ? s.lieu.split(" · ")[0] : g!.ville, pays: landName(x.pays), annees: x.annees, color: familyOf(s ? SCENE_FAM[id] : g!.fam)?.[2] || x.acc};
}
/** le nom d'un pays dans la langue choisie */
export const landName = (cc: string) => countryName(cc, FR[cc] || cc);
/** le genre a-t-il de quoi faire écouter quelque chose ? */
export const plays = (id: string) => !!sceneById(id);
