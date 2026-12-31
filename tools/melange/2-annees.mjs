/* LE MÉLANGEUR, étape 2 : la première année de chaque morceau trouvé (MusicBrainz, une par seconde, reprise possible ; environ deux heures en tout). node tools/melange/2-annees.mjs */
import {readFileSync} from "node:fs";
import {fits, ukey} from "../apple/morceaux.mjs";
import {doubtful, firstYear, knownYear} from "../apple/premiere-annee.mjs";
import {PAIRS} from "./1-apple.mjs";
const had = JSON.parse(readFileSync(new URL("../apple/morceaux.json", import.meta.url), "utf8")), key = x => ukey(x.a) + "|" + ukey(x.t), L = [...new Map(PAIRS.flatMap(p => p.songs).filter(x => had[key(x)] && fits(had[key(x)], x)).map(x => [key(x), x])).values()], todo = L.filter(x => knownYear(x) === undefined).sort((p, q) => doubtful(had[key(q)]) - doubtful(had[key(p)])); let n = 0;
/* d'abord ceux qu'Apple date mal (compilations) */
console.log("morceaux", L.length, "années à demander", todo.length, "dont douteuses", todo.filter(x => doubtful(had[key(x)])).length); for (const x of todo) { await firstYear(x); if (++n % 50 === 0) console.log(n + "/" + todo.length); } console.log("fini");
