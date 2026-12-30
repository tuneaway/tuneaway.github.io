/* Une étagère d'essai pour les robots et les photos : de vrais disques (ceux qui représentent les genres dans Racines), des dates inventées.
   node tools/audit/etagere-donnees.mjs → tools/audit/etagere.json ; les dates y sont en jours avant aujourd'hui (robot : `etagereData()` les remet à l'heure). */
import {writeFileSync} from "node:fs";
import {createServer} from "vite";
const mem = new Map(); globalThis.localStorage = {getItem: k => mem.get(k) ?? null, setItem: (k, x) => void mem.set(k, String(x)), removeItem: k => void mem.delete(k), key: i => [...mem.keys()][i] ?? null, get length() { return mem.size; }};
const v = await createServer({configFile: false, server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const {FACES} = await v.ssrLoadModule("/src/data/faces.ts"), {unpack} = await v.ssrLoadModule("/src/services/data.js"), ROW = new Map(FACES.split("\n").map(l => { const [id, ...r] = l.split("|"); return [id, r]; })), faceOf = id => { const r = ROW.get(id); return r ? unpack([+r[0], r[2], +r[3] || null, r[4], r[5], "", r[1]], r[1]) : null; };
const {akey} = await v.ssrLoadModule("/src/core/store.ts");
const IDS = "usjazz usrock hiphop soul blues funk rhythmandblues rockandroll nypunk sfpsych postpunk nwobhm minimalism swing disco techno detroittechno chicagohouse popmusic citypop morna tango son mambo bolero cumbia britfolk krautrock nola cajun mali rumbacongo calypso madchester ukgarage bossa ethiopiques reggae frenchtouch afrobeat anatolia shibuya grunge salsa samba fado flamenco rai zouk country gospel ska dub triphop dnb shoegaze indieus rnbus newwave synthpop italodisco highlife".split(" ");
const L = [...new Map(IDS.map(id => [id, faceOf(id)]).filter(x => x[1]).map(([id, a]) => [a.a + a.t, {k: akey(a), id: a.id, t: a.t, a: a.a, cover: a.cover, year: a.year, src: a.src || "it", sc: id, genre: null}])).values()];
writeFileSync("tools/audit/etagere.json", JSON.stringify(L)); console.log(L.length, "disques"); await v.close();
