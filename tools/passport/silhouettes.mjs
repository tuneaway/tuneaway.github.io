/* LES TIMBRES DU PASSEPORT : la silhouette de chaque pays (Natural Earth 50m, domaine public) → src/data/silhouettes.ts. node tools/passport/silhouettes.mjs
   Chaque pays est projeté autour de son centre, simplifié, puis ramené dans une boîte de 200 de côté. Les territoires lointains (Guyane, Alaska, Svalbard) ne sont pas dessinés. */
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import {geoArea, geoAzimuthalEqualArea, geoCentroid, geoDistance} from "d3-geo";
import {feature} from "topojson-client";
const at = p => fileURLToPath(new URL(p, import.meta.url));
const topo = JSON.parse(fs.readFileSync(at("../../public/geo/countries-50m.json"), "utf8")), feats = feature(topo, topo.objects.countries).features, EARTH = 6371, SIDE = 200;
const CODE = new Map([...fs.readFileSync(at("../../src/data/" + fs.readdirSync(at("../../src/data")).find(f => /^countries\.(js|ts)$/.test(f))), "utf8").matchAll(/"c":"([A-Z]{2})","n":(\d+)/g)].map(m => [+m[2], m[1]]));
/** pays faits d'îles : elles comptent toutes, même loin les unes des autres */
const ISLES = new Set("ID PH JP NZ MY GR DK CV BS FJ SB VU KI FM MH MV SC KM ST TO WS CK PF NC TV PW MP GU VC AG TC VG TT GQ PG".split(" "));
function simplify(P, tol) { if (P.length < 4) return P; const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]]; while (st.length) { const [a, b] = st.pop(), [ax, ay] = P[a], dx = P[b][0] - ax, dy = P[b][1] - ay, L = Math.hypot(dx, dy) || 1e-9; let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = L < 1e-6 ? Math.hypot(P[i][0] - ax, P[i][1] - ay) : Math.abs(dy * (P[i][0] - ax) - dx * (P[i][1] - ay)) / L; if (d > m) { m = d; k = i; } } if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => keep[i]); }
const area2 = P => { let s = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length]; s += a * d - c * b; } return Math.abs(s / 2); };
const out = []; for (const f of feats) {
  const code = CODE.get(+f.id); if (!code || out.some(o => o[0] === code) || !f.geometry) continue;
  const polys = (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map(p => ({p, a: geoArea({type: "Polygon", coordinates: p}), c: geoCentroid({type: "Polygon", coordinates: p})})).sort((x, y) => y.a - x.a), big = polys[0], r = Math.sqrt(big.a / Math.PI) * EARTH;
  const far = ISLES.has(code) ? 4200 : Math.max(420, 2.1 * r), set = polys.filter(x => x.a >= big.a * (ISLES.has(code) ? .008 : .012) && geoDistance(x.c, big.c) * EARTH <= far).slice(0, 14);
  const mid = geoCentroid({type: "MultiPolygon", coordinates: set.map(x => x.p)}), pr = geoAzimuthalEqualArea().rotate([-mid[0], -mid[1]]).scale(1000).translate([0, 0]); let R = set.map(x => x.p[0].map(q => pr(q)));
  const all = R.flat(), x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1])), k = SIDE / Math.max(x1 - x0, y1 - y0), w = Math.round((x1 - x0) * k), h = Math.round((y1 - y0) * k);
  R = R.map(P => simplify(P.map(([x, y]) => [(x - x0) * k, (y - y0) * k]), 1.15).map(p => p.map(Math.round))).filter(P => P.length > 3 && area2(P) > 9);
  const d = R.map(P => { let [x, y] = P[0], s = `m${x} ${y}`; P.slice(1, -1).forEach(([u, v]) => { const a = u - x, b = v - y; if (!a && !b) return; s += (s.endsWith(")") || a < 0 ? "" : " ") + a + (b < 0 ? "" : " ") + b; x = u; y = v; }); return s + "z"; });
  /* chaque « m » est relatif au point de départ du précédent : on repart donc de l'absolu */
  out.push([code, w, h, d.map(s => s.replace(/^m/, "M").replace(/^(M\S+ \S+?)(?=[ -]|z)/, (_, a) => a + "l")).join("").replace(/l\s/g, "l").replace(/lz/g, "z")]);
}
out.sort((a, b) => a[0] < b[0] ? -1 : 1); const body = out.map(([c, w, h, d]) => `${c}|${w}|${h}|${d}`).join("\n");
fs.writeFileSync(at("../../src/data/silhouettes.ts"), `/* =====================================================================
   LA SILHOUETTE DE CHAQUE PAYS, pour les timbres du passeport (fichier généré par tools/passport/silhouettes.mjs : ne pas éditer à la main).
   Contours : Natural Earth 50m (domaine public). pays|largeur|hauteur|tracé SVG, dans une boîte de 200 de côté
   ===================================================================== */
export const SHAPES = \`${body}\`;
`); console.log("pays", out.length, "taille", (body.length / 1024).toFixed(0) + " Ko"); console.log(out.filter(o => ["FR", "JM", "CV"].includes(o[0])).map(o => o.join("|").slice(0, 160)).join("\n"));
