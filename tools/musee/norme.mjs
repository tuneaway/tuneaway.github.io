/* LE CONTRÔLE DES PARCOURS : où en est chaque genre par rapport à la norme 2 (CLAUDE.md, « Musée »). Ne modifie rien.
     node tools/musee/norme.mjs            les 50 genres
     node tools/musee/norme.mjs jpop rai   seulement ceux-là ; code de sortie 1 si l'un d'eux n'est pas à la norme */
import {createServer} from "vite";
import {readdirSync, existsSync} from "node:fs";
const only = process.argv.slice(2), dir = "src/data/musee/", ids = only.length ? only : readdirSync(dir).filter(d => existsSync(`${dir}${d}/genre.ts`));
const v = await createServer({server: {middlewareMode: true, hmr: false, ws: false}, appType: "custom", logLevel: "error", optimizeDeps: {noDiscovery: true}});
const words = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length, least = a => Math.min(...a), rows = []; let good = 0;
for (const id of ids) {
  const g = (await v.ssrLoadModule(`/${dir}${id}/genre.ts`)).GENRE, t = (await g.text.fr()).default, C = g.chapters.map(c => ({c, x: t.chapters[c.id]}));
  const shown = new Set(C.flatMap(({x}) => [x.open, ...x.story.flatMap(b => b.pair || [b.pic])].filter(Boolean))), n = C.map(({x}) => words([x.here, ...x.story.map(b => b.h || b.p)].join(" ")));
  const r = {genre: id, chapitres: g.chapters.length, "mots/chapitre": `${least(n)}-${Math.max(...n)}`, "extraits (min)": least(C.map(({c}) => (c.listen || []).length)), "musiques (min)": least(C.map(({c}) => g.music[c.id].length)), archives: g.archives.length, "image absente": g.archives.filter(a => a.pic.status !== "ok").length, "hors récit": g.archives.filter(a => !shown.has(a.id)).length, "quiz < 4 choix": g.quiz.filter(q => ["choice", "image"].includes(q.kind) && t.quiz[q.id].options.length !== 4).length, ponts: C.filter(({x}) => x.next).length, "grandes images": C.filter(({x}) => x.open).length, "résumé": t.recap ? "oui" : "non"};
  const ok = g.std === 2 && least(n) >= 450 && r["extraits (min)"] >= 3 && r["musiques (min)"] >= 3 && !r["image absente"] && !r["hors récit"] && !r["quiz < 4 choix"] && r.ponts === C.length - 1 && r["grandes images"] === C.length && !!t.recap; if (ok) good++; rows.push({...r, "norme 2": ok ? "oui" : "non"});
}
await v.close(); console.table(rows); console.log(`${good} parcours à la norme sur ${ids.length}`); process.exit(only.length && good < ids.length ? 1 : 0);
