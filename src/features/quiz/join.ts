/* les défis du jour déjà joués ne se perdent jamais, quelle que soit la version gardée : on réunit ceux des deux côtés.
   Même jour joué deux fois : le score déjà envoyé au classement, sinon celui de la version gardée. */
export type Quiz = {days?: Record<string, {sent?: string}>; best?: Record<string, number>} & Record<string, unknown>;
export const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === "object" && !Array.isArray(x);
/** kept = la version gardée ; rend null si l'autre n'apporte rien */
export function joinQuiz(kept: unknown, other: unknown): Quiz | null {
  if (!isObj(other)) return null; if (!isObj(kept)) return other as Quiz;
  const a = kept as Quiz, b = other as Quiz, days = {...(isObj(a.days) ? a.days : {})}, best: Record<string, number> = {...(isObj(a.best) ? a.best : {})}; let more = false;
  Object.entries(isObj(b.days) ? b.days : {}).forEach(([k, d]) => { if (isObj(d) && (!days[k] || (!days[k].sent && d.sent))) { days[k] = d; more = true; } });
  Object.entries(isObj(b.best) ? b.best : {}).forEach(([k, v]) => { if (typeof v === "number" && v > (best[k] || 0)) { best[k] = v; more = true; } });
  return more ? {...a, days, best} : null;
}
