/* =====================================================================
   RÉSEAU : une requête sans réponse est abandonnée (réponse à lire comprise), pour que l'écran dise « ne répond pas »
   au lieu de charger sans fin. Les envois (avis, photo…) ont plus de temps : abandonner trop tôt ferait douter à tort.
   ===================================================================== */
export const READ_MS = 12000, SEND_MS = 30000;
export function fetchT(url: string, init: RequestInit = {}, ms = !init.method || init.method === "GET" ? READ_MS : SEND_MS): Promise<Response> {
  return fetch(url, typeof AbortSignal !== "undefined" && AbortSignal.timeout ? {...init, signal: AbortSignal.timeout(ms)} : init);   // vieux navigateur : comme avant
}
/** l'appli va laisser la place à un autre site : on vérifie d'abord qu'il répond, sinon elle serait remplacée par une page d'erreur */
export const answers = (url: string, ms = 8000) => fetchT(url, {mode: "no-cors", cache: "no-store"}, ms).then(() => true, () => false);
/* ---------- un service ne répond pas : on le laisse tranquille un moment (15 s, puis 30 s, 1 min, 2 min) ----------
   La pause vaut pour ce que l'appli demande d'elle-même. Un geste de la personne (« Réessayer », lecture, un autre disque) la lève,
   le retour du réseau aussi ; rien n'est retenu d'une ouverture à l'autre. */
function pause() {
  let until = 0, n = 0; const on = () => Date.now() < until;
  return {on, fail() { if (!on()) until = Date.now() + Math.min(120000, 15000 * 2 ** n++); }, ok() { until = n = 0; }, lift() { until = 0; }};
}
export const rests = {apple: pause(), discogs: pause()};
/** quelqu'un redemande : on essaie tout de suite (si ça échoue encore, la pause suivante est plus longue) */
export const retryNow = () => { rests.apple.lift(); rests.discogs.lift(); };
if (typeof window !== "undefined") window.addEventListener("online", () => { rests.apple.ok(); rests.discogs.ok(); });
/** un son va suivre : la connexion au serveur des extraits s'ouvre pendant qu'Apple donne la liste des pistes (jusqu'à un tiers de seconde gagné) */
let dialled = 0;
export function dial(host = "https://audio-ssl.itunes.apple.com") {
  const now = Date.now(); if (typeof document === "undefined" || now - dialled < 8000) return; dialled = now;
  const l = document.createElement("link"); l.rel = "preconnect"; l.href = host; document.head.appendChild(l); setTimeout(() => l.remove(), 9000);
}
