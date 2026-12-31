/* « aujourd'hui », « hier », « il y a 5 j », puis la date : le même mot pour un avis et pour un coup de cœur. Date inconnue : rien. */
import {daysAgo} from "../core/util";
import {fmtDate, t as T} from "../i18n/i18n";

export function when(t: number): string {
  if (!t) return ""; const d = daysAgo(t);
  return d < 1 ? T("aujourd'hui") : d === 1 ? T("hier") : d < 31 ? T("il y a {0} j", {0: d}) : fmtDate(t, {day: "numeric", month: "short", year: "numeric"});
}
