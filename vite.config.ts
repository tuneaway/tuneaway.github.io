import {defineConfig} from "vitest/config";
import type {Plugin} from "vite";
import {existsSync, readFileSync} from "node:fs";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";

/* =====================================================================
   Service worker : on garde le sw.js écrit à la main (règles v18), et la construction
   y injecte la liste des fichiers de l'app + un numéro de version unique.
   ===================================================================== */
function serviceWorker(): Plugin {
  let shell: string[] = [], out = "";
  return {
    name: "phono-sw",
    apply: "build",
    /* en dernier : un morceau qui ne contient que du style perd son fichier .js en route (Vite l'enlève). Listé quand même, il ferait échouer toute l'installation hors ligne */
    enforce: "post",
    generateBundle: {order: "post", handler(_opts, bundle) {
      /* + les polices de l'interface en alphabet latin (les autres alphabets ne se chargent que si besoin) : l'app garde son allure hors ligne */
      /* les salles du musée (un récit par genre) : pas à l'installation, trente genres pèseraient plus lourd que l'app ; chacune est gardée sur le téléphone dès qu'elle est ouverte */
      const room = (f: string) => { const c = bundle[f], ids = c.type === "chunk" ? c.moduleIds : []; return ids.length > 0 && ids.every(m => /[\\/]data[\\/]musee[\\/][a-z]+[\\/]/.test(m)); };
      const built = Object.keys(bundle).filter(f => (/\.(js|css)$/.test(f) && !room(f)) || /mona-sans-(latin(-ext)?|extra)-wdth-normal-.*\.woff2$/.test(f));
      shell = ["./", "index.html", ...built, "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "favicon.svg",
        "tex/earth-day.jpg", "tex/earth-night.jpg", "tex/earth-ocean.png", "geo/countries-110m.json"];
      const build = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
      const tpl = readFileSync(new URL("./src/sw.js", import.meta.url), "utf8");
      if (!tpl.includes("= __SHELL__, BUILD = __BUILD__;")) throw new Error("sw.js : marqueurs __SHELL__ / __BUILD__ introuvables");
      const code = tpl.replace("= __SHELL__, BUILD = __BUILD__;", `= ${JSON.stringify(shell)}, BUILD = ${JSON.stringify(build)};`);
      this.emitFile({type: "asset", fileName: "sw.js", source: code});
    }},
    /* garde-fou : un seul fichier absent, et le téléphone n'installerait plus jamais la nouvelle version */
    closeBundle: {order: "post", handler() {
      if (!shell.length || !out) return; const gone = shell.filter(f => f !== "./" && !existsSync(resolve(out, f))); if (gone.length) throw new Error("sw.js : fichiers absents de la construction : " + gone.join(", "));
    }},
    configResolved(c) { out = resolve(c.root, c.build.outDir); }
  };
}

/* ESSAI=1 (robots de vérification) : le même site, construit dans dist-essai */
const ESSAI = process.env.ESSAI === "1";

export default defineConfig({
  base: "./",                    // chemins relatifs : marche à la racine comme sur /next/
  build: {target: "es2020", cssTarget: ["safari16", "chrome111", "firefox113"], outDir: ESSAI ? "dist-essai" : "dist", emptyOutDir: true, assetsInlineLimit: 0,
    /* le catalogue (artistes, liens, pays) à part : il change rarement, donc une mise à jour de l'app ne le retélécharge pas (moitié du poids) */
    rolldownOptions: {output: {codeSplitting: {groups: [{name: "artistes", test: /src[\\/]data[\\/](mondial-(artistes|liens|popularite)|scenes-apple)/}, {name: "catalogue", test: /src[\\/]data[\\/](mondial-|countries)|node_modules[\\/]d3-/}]}}}},
  plugins: [serviceWorker()],
  test: {
    alias: [{find: /^.*\/data\/artistes$/, replacement: fileURLToPath(new URL("./tests/fixtures/artistes-sync.ts", import.meta.url))}],
    environment: "happy-dom",
    environmentOptions: {happyDOM: {url: "https://tuneaway.github.io/"}},
    include: ["tests/**/*.test.ts"],
    setupFiles: ["./tests/reseau-coupe.ts"],
    testTimeout: 20000,   // 1 213 essais à la fois sur un PC occupé : la lenteur n'est pas une panne
    restoreMocks: true
  }
});
