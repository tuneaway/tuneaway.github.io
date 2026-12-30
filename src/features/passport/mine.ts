/* Mes visites, et ce qui est écrit sur mes tampons (dans la langue choisie). Partagé par le passeport et la page d'un pays. */
import {explore, log, past} from "../../core/store";
import {worldById} from "../../data/mondial";
import {sceneById} from "../discovery/discover";
import {fmtDate, getLang, locale} from "../../i18n/i18n";
import {cname} from "../collection/ui-coll";
import {info} from "../racines/graph";
import type {Words} from "./stamp";
import {visits, type Visit} from "./visits";

const landOf = (g: string) => worldById.get(g)?.pays || sceneById(g)?.pays || null;
/** les pays où on est entré, dans l'ordre ; un code inconnu n'a pas de tampon */
export const myVisits = (): Visit[] => visits(explore(), log(), past().c, landOf).filter(v => cname(v.code) !== v.code);
/** « 12 DÉC 2026 », sans les points des abréviations ; au Japon « 2026/12/12 » */
const stampDate = (at: number) => (getLang() === "ja" ? fmtDate(at, {year: "numeric", month: "2-digit", day: "2-digit"}) : fmtDate(at, {day: "numeric", month: "short", year: "numeric"})).replace(/\./g, "").toLocaleUpperCase(locale());
export const doorOf = (v: Visit) => (v.by && info(v.by)?.nom) || "";
export const words = (v: Visit): Words => ({code: v.code, name: cname(v.code).toLocaleUpperCase(locale()), date: v.at ? stampDate(v.at) : "", by: doorOf(v)});
