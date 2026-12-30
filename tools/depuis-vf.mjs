/* BASCULE (demande de Tao, 30/12) : la version VF devient le site principal.
   Copie vf-tuneaway → phono (branche sources), en remettant ce qui est propre au site principal. Relançable autant de fois qu'on veut : node tools/depuis-vf.mjs, depuis phono.
   Ne publie rien, n'efface rien : les fichiers en trop sont seulement listés. */
import {cpSync, readFileSync, writeFileSync, readdirSync, existsSync, statSync} from "node:fs";
import {join, relative} from "node:path";
const B = "C:/Users/taocl/Documents/site musique/", V = B + "vf-tuneaway/", P = B + "phono/";
const rd = f => readFileSync(f, "utf8"), wr = (f, s) => writeFileSync(P + f, s);
const one = (s, a, b, f) => { if (s.split(a).length !== 2) throw new Error(f + " : repère « " + a.slice(0, 60) + " »"); return s.replace(a, () => b); };
const walk = d => readdirSync(d).flatMap(n => { const f = join(d, n); return statSync(f).isDirectory() ? walk(f) : [f]; });
const rel = (d, f) => relative(d, f).replaceAll("\\", "/");

/* 1. le code et les tests */
cpSync(V + "src", P + "src", {recursive: true, filter: f => !/app[\\/]isolate\.js$/.test(f)});
cpSync(V + "tests", P + "tests", {recursive: true});
wr("tests/logo.test.ts", one(rd(V + "tests/logo.test.ts"), `expect(main.id).toBe("/vf-tuneaway/index.html"); // adresse partagée avec Tuneaway+ et test 2 : un identifiant à soi`, `expect(main.id).toBe("/index.html");`, "logo.test"));
for (const f of ["index.html", "tsconfig.json", ".gitignore", "DESIGN.md", "package.json", "package-lock.json"]) cpSync(V + f, P + f);

/* 2. construction : sans mémoire à part ; ESSAI=1 = même site, dans dist-essai (robots) */
let c = rd(V + "vite.config.ts"); const a = c.indexOf("/* =====================================================================\n   VERSION « VF »"), b = c.indexOf("function vf(): Plugin {"), e = c.indexOf("\n}\n", b); if (a < 0 || b < a || e < b) throw new Error("vite.config.ts : bloc VF introuvable");
c = c.slice(0, a) + `/* ESSAI=1 (robots de vérification) : le même site, construit dans dist-essai */\nconst ESSAI = process.env.ESSAI === "1";\n` + c.slice(e + 3);
c = one(c, "plugins: [serviceWorker(), vf()],", "plugins: [serviceWorker()],", "vite.config"); c = one(c, "marche sur /vf-tuneaway/ comme ailleurs", "marche à la racine comme sur /next/", "vite.config");
wr("vite.config.ts", c);

/* 3. public : tout sauf les listes du robot du lundi (celles du site principal font foi) ; le nom et l'identifiant de l'appli installée ne changent pas */
cpSync(V + "public", P + "public", {recursive: true, filter: f => !/public[\\/](bac|yt)([\\/]|$)/.test(f)});
for (const f of walk(V + "public").filter(f => /\.webmanifest$/.test(f))) {
  const r = "public/" + rel(V + "public", f), s = rd(f); if (!s.includes("Tuneaway VF") || !s.includes('"id":"/vf-tuneaway/index.html"')) throw new Error(r + " : fiche inattendue");
  wr(r, s.replaceAll("Tuneaway VF", "Tuneaway").replace('"id":"/vf-tuneaway/index.html"', '"id":"/index.html"'));
}

/* 4. outils : ceux de la VF, sans son script de publication */
cpSync(V + "tools", P + "tools", {recursive: true, filter: f => !/tools[\\/]publier\.sh$/.test(f)});

/* 5. la fiche du projet : celle de la VF, avec la publication du site principal */
let m = rd(V + "CLAUDE.md"); const old = rd(P + "CLAUDE.md"), cutAt = (s, h) => { const i = s.indexOf(h); if (i < 0) throw new Error("CLAUDE.md : « " + h + " »"); return i; };
const pub = old.slice(cutAt(old, "## Branches et publication"), cutAt(old, "## Contraintes absolues"));   // la publication du site principal : celle d'ici fait foi
m = m.slice(0, cutAt(m, "## Publication")) + pub + m.slice(cutAt(m, "## Contraintes absolues"));
m = "# Tuneaway — fiche pour les sessions Claude\n\n**Depuis le 30/12/2026, la refonte « VF » EST le site principal (demande de Tao : « ça devient la version finale de l'appli »).** On travaille ici. Le dépôt `vf-tuneaway` (l'atelier de la refonte, mémoire à part) ne sert plus que sur demande ; s'il a changé, `node tools/depuis-vf.mjs` reporte ses fichiers (jamais `src/app/isolate.js`, ni le nom « Tuneaway VF »). À lire avant de toucher à un écran : **DESIGN.md** (« La lumière du disque »). Les règles de design d'avant (fond #09090B, angles droits, ni verre ni ombre, « refonte sobre ») ne valent plus.\n" + m.slice(m.indexOf("\n\nPWA de découverte musicale") + 1);
wr("CLAUDE.md", m);

/* 6. ce qui n'existe plus dans la VF (à retirer à la main avec git rm) */
const gone = ["src", "tests", "public"].flatMap(d => walk(P + d).map(f => d + "/" + rel(P + d, f))).filter(f => !existsSync(V + f)); console.log(gone.length ? "en trop : " + gone.join(", ") : "rien en trop");
const left = ["src", "index.html", "public", "tests"].flatMap(d => statSync(P + d).isDirectory() ? walk(P + d) : [P + d]).filter(f => /\.(ts|js|html|webmanifest|css)$/.test(f) && /vf-tuneaway|content="Tuneaway VF"|"name":"Tuneaway VF"/.test(rd(f))).map(f => rel(P, f)); console.log(left.length ? "reste VF : " + left.join(", ") : "plus rien de propre à la VF");
