/* Service worker Tuneaway (v19+) — mêmes règles que la v18 :
   · l'app (coquille, textures NASA, contours) est en cache : l'Atlas s'ouvre même hors ligne ;
   · DÉMARRAGE RAPIDE : les fichiers de /assets/ ont une empreinte dans leur nom (leur contenu ne change jamais) → pris en cache
     sans rien demander au réseau. La page, elle, est demandée au réseau (pour voir tout de suite une nouvelle version), mais
     pas plus de 1,5 s : au-delà (métro, réseau faible), la version déjà sur le téléphone s'ouvre ;
   · les pochettes déjà vues sont gardées (cache « ph-img-1 », le même qu'en v18) : ta sélection reste consultable hors ligne ;
   · les API (Apple, YouTube, MusicBrainz, Wikipédia, Discogs) passent toujours par le réseau.
   Sécurité : les caches sont partagés par tout le site (/ et /next/). Ce service worker
   ne supprime donc QUE ses propres anciennes versions (même adresse), jamais celles d'une autre version de l'app.
   La liste des fichiers et le numéro de version ci-dessous sont remplis à la construction (vite.config.ts). */
const SHELL = ["./","index.html","assets/index-nNYcsVU2.js","assets/account-DPd6FeYc.js","assets/artistes-t3ziDWVG.js","assets/aura-glHH9vWC.js","assets/catalogue-Co1-6nzU.js","assets/content-D1mOxwet.js","assets/de-D-dRzAmo.js","assets/defineProperty-D36W847_.js","assets/dist-DDBUtAr3.js","assets/dom-CNXRhyop.js","assets/en-Drei74gS.js","assets/es-fz-rAucY.js","assets/follow-BoJNYKJD.js","assets/it-DzdWxcWD.js","assets/ja-BIHY7BBY.js","assets/join-CsiUQQOV.js","assets/legal-EETV3zLl.js","assets/liquid-DYwszj_P.js","assets/mondial-B-Ued_VS.js","assets/preload-helper-DUTjbZNf.js","assets/public-BHS8kccr.js","assets/quiz-CU9VXXwq.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/ui-D3vJ68V9.js","assets/ui-boussole-bMcZ4UC8.js","assets/ui-community-TbcHVTJl.js","assets/ui-friends-DXrsEH4F.js","assets/ui-musee-C8IbGKti.js","assets/ui-racines-DcnPnSDO.js","assets/ui-shared-coll-UK9THWoh.js","assets/ui-sorties-Bj5f7_hJ.js","assets/vedettes-BVFe1H-k.js","assets/youtube-Cr-eJ4l8.js","assets/zxing-lite-CHb2rY0X.js","assets/account-yAa0fXZm.css","assets/index-BhutZolh.css","assets/legal-H_ETVeAl.css","assets/liquid-worker-BvrcwSBz.js","assets/mona-sans-extra-wdth-normal-CN2RkKWg.woff2","assets/mona-sans-latin-ext-wdth-normal-CKu1oHVA.woff2","assets/mona-sans-latin-wdth-normal-DK-4eQ1f.woff2","assets/ui-boussole-BrYcYQ2k.css","assets/ui-community-DW8HsV1J.css","assets/ui-musee-Bm2dhcM5.css","manifest.webmanifest","icon-192.png","apple-touch-icon.png","favicon.svg","tex/earth-day.jpg","tex/earth-night.jpg","tex/earth-ocean.png","geo/countries-110m.json"], BUILD = "20261230111524";
const SCOPE = self.registration.scope;
const PREFIX = "phono-b|" + SCOPE + "|", V = PREFIX + BUILD, IMG = "ph-img-1";
/* anciennes versions (phono-v17, phono-v18…) : seulement quand cette app a pris la place de la v18, à la racine du site */
const OWNS_LEGACY = !/\/next\/$/.test(SCOPE);
const mine = k => k.startsWith(PREFIX) || (OWNS_LEGACY && /^phono-v\d+$/.test(k));

const WAIT = 1500, isAsset = url => /\/assets\//.test(new URL(url, SCOPE).pathname);
/* mes propres versions, la plus récente d'abord ; on garde aussi la précédente : une page restée ouverte pendant une mise à jour retrouve ses fichiers */
const versions = () => caches.keys().then(ks => ks.filter(k => k.startsWith(PREFIX)).sort().reverse());
const fromAny = async r => { for (const k of await versions()) { const m = await caches.open(k).then(c => c.match(r, {ignoreSearch: true})); if (m) return m; } };
/* installation : un fichier à empreinte déjà sur le téléphone est repris tel quel ; le reste est revérifié auprès du site (jamais une vieille page) */
async function add(c, f) {
  const url = new URL(f, SCOPE).href, have = isAsset(url) && await fromAny(url), res = have || await fetch(url, {cache: "no-cache"});
  if (!res.ok) throw new Error(f + " : " + res.status);
  await c.put(url, res);
}
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(f => add(c, f)))).then(() => self.skipWaiting())); });
/* LE SON NE PASSE JAMAIS PAR LE CACHE. Safari lit l'audio par morceaux (requêtes « Range ») : une copie
   en cache le rend muet. Or les extraits Deezer sont sur dzcdn.net, comme les pochettes Deezer :
   la v18 les rangeait par erreur avec les pochettes, d'où « pas de son après réouverture ». */
const IMG_HOSTS = /(^|\.)mzstatic\.com$|(^|\.)dzcdn\.net$|^images\.unsplash\.com$/;
const AUDIO = /preview|\.(mp3|m4a|aac|mp4|wav)$/i;
const isAudioUrl = url => { try { const u = new URL(url); return AUDIO.test(u.hostname) || AUDIO.test(u.pathname); } catch (e) { return false; } };
const purgeAudio = () => caches.open(IMG).then(c => c.keys().then(ks => Promise.all(ks.filter(k => isAudioUrl(k.url)).map(k => c.delete(k)))));
self.addEventListener("activate", e => { e.waitUntil(Promise.all([caches.keys(), versions()]).then(([ks, vs]) => { const prev = vs.find(k => k < V); return Promise.all(ks.filter(k => k !== V && k !== prev && mine(k)).map(k => caches.delete(k))); }).then(purgeAudio).then(() => self.clients.claim())); });
async function trim(c) { const ks = await c.keys(); if (ks.length > 450) await Promise.all(ks.slice(0, ks.length - 400).map(k => c.delete(k))); }
const fromMine = r => caches.open(V).then(c => c.match(r, {ignoreSearch: true}));
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    /* une autre version de l'app (/ vue depuis /next/, ou l'inverse) : on ne s'en mêle pas, sinon sa page serait remplacée par la nôtre */
    if (!r.url.startsWith(SCOPE) || (OWNS_LEGACY && u.pathname.startsWith(new URL("next/", SCOPE).pathname))) return;
    if (/\/(tex|geo)\//.test(u.pathname)) { e.respondWith(fromMine(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; }))); return; }
    if (isAsset(r.url)) { e.respondWith(fromAny(r).then(m => m || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; }))); return; }
    const page = r.mode === "navigate", saved = () => fromMine(r).then(m => m || (page ? fromMine(new URL("./", SCOPE).href) : undefined));
    /* la page n'est jamais rangée ici : celle du cache reste celle dont tous les fichiers sont là */
    const net = fetch(r, {cache: "no-cache"}).then(res => { if (res.ok && !page) { const c = res.clone(); caches.open(V).then(ch => ch.put(r, c)); } return res; });
    e.respondWith(new Promise((ok, ko) => {
      const t = setTimeout(() => saved().then(m => { if (m) ok(m); }), WAIT);
      net.then(res => { clearTimeout(t); if (page && !res.ok) saved().then(m => ok(m || res)); else ok(res); }, err => { clearTimeout(t); saved().then(m => m ? ok(m) : ko(err)); });
    }));
    return;
  }
  if (r.destination === "audio" || r.destination === "video" || r.headers.has("range") || isAudioUrl(r.url)) return;   // son : réseau direct
  /* archives du musée déjà vues : elles se rouvrent hors ligne (demandées en « cors », donc jamais de réponse opaque) */
  if (IMG_HOSTS.test(u.hostname) || (/^(upload|thumb)\.wikimedia\.org$/.test(u.hostname) && r.mode === "cors")) {
    e.respondWith(caches.open(IMG).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === "opaque") { c.put(r, res.clone()); trim(c); } return res; }))).catch(() => fetch(r)));
  }
});
