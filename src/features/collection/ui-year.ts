/* « TON ANNÉE », en grand : le journal d'écoute raconté par ses disques, page par page, puis une image à partager.
   Tout ce qui se touche s'entend. Le livre (pages, son, boutons) : shared/story.ts ; les calculs : recap.ts ; la porte : ui-recap.ts. */
import {btn, cover, el, ICON, toast} from "../../core/dom";
import {log, recent, SET, type LogEntry} from "../../core/store";
import {SC, decLabel} from "../discovery/curation";
import {worldById} from "../../data/mondial";
import {NAV} from "../../app/nav";
import {t as T, tk, tn, lbl, nb, fmtNum, fmtDate, locale} from "../../i18n/i18n";
import {drawMap, loadLand, poster, foot, text, jpg, drawable, INK, MUT, FAINT} from "../../shared/poster";
import {drawPile, figures, grid, line, map, openStory, pile, record, sharePage, tile, vinyl, type Page, type Voice} from "../../shared/story";
import {drawPaper, drawStamp, lookOf} from "../passport/stamp";
import {myVisits, words as stampWords} from "../passport/mine";
import {recap, type Recap} from "./recap";
import {entryAlbum} from "./history";
import {cname} from "./ui-coll";

const gname = (id: string) => (SC as unknown as Map<string, {nom: string}>).get(id)?.nom || worldById.get(id)?.nom || id;
const dname = decLabel as (d: number) => string;
const EARTH = 40075;
const plays = (n: number) => tn(n, "{n} écoute", "{n} écoutes"), sleeve = (e: LogEntry, big = true) => cover({cover: e.cover, a: e.a, t: e.al}, big);
const genreOf = (e: LogEntry) => e.sc || e.g;

/** un disque du journal s'entend par son numéro Apple ; une vieille entrée sans numéro est retrouvée par son titre */
const V: Voice<LogEntry> = {
  src: e => (e.id && /^\d+$/.test(e.id) ? {k: "album", am: +e.id} : {k: "album", key: e.k, find: async () => { const id = (await entryAlbum(e))?.id; return id && /^\d+$/.test(String(id)) ? +id : null; }}),
  kind: () => "album", cover: e => e.cover, get none() { return T("Pas d'extrait pour ce disque."); },
  words: (e, title, heard) => { const L = [heard, title === e.al ? "" : e.al, title === e.a ? "" : e.a].filter(Boolean); return {t: L[0] || e.al, by: heard && title !== e.a ? e.a : L[1] || ""}; }
};

/** les tampons sur la page du passeport : centre et largeur, en % de la page ; le plus écouté est le plus grand */
const SPOTS: [number, number, number][][] = [
  [[50, 46, 84]], [[39, 29, 66], [64, 74, 54]], [[38, 25, 62], [72, 58, 48], [30, 82, 44]], [[38, 22, 58], [74, 50, 44], [27, 62, 42], [67, 84, 42]],
  [[37, 20, 56], [77, 43, 42], [26, 52, 42], [68, 70, 40], [27, 85, 40]], [[37, 18, 54], [78, 37, 40], [25, 46, 40], [66, 60, 40], [26, 77, 40], [71, 88, 38]]
];

export function openYear(year: number) {
  const mine = log().filter(e => new Date(e.t).getFullYear() === year), R = recap(mine, year); if (!R.n) return;
  const count = new Map<string, number>(); mine.forEach(e => count.set(e.k, (count.get(e.k) || 0) + 1));
  /** le disque qui parle pour les autres : le plus écouté ; à égalité, le dernier passé */
  const best = (f: (e: LogEntry) => boolean) => { const m = new Map<string, LogEntry>(); mine.forEach(e => { if (!m.has(e.k) && f(e)) m.set(e.k, e); }); return [...m.values()].sort((a, b) => count.get(b.k)! - count.get(a.k)!)[0]; };
  const face = R.top || R.last!;

  openStory<LogEntry>(T("Ton année") + " " + year, V, recent(9, mine).map(e => e.cover), s => {
    const P: Page<LogEntry>[] = [], disc = (e: LogEntry) => s.spot(e, record(vinyl(e.cover), sleeve(e)));
    const small = (e: LogEntry, name: string, n: number) => s.spot(e, tile(vinyl(e.cover), name, plays(n), () => s.touch(e)));
    /** du bilan à la platine : le même disque, en entier */
    const deck = (e: LogEntry) => { const b = btn("pill ghost pt-deck", null, async () => { const al = await entryAlbum(e); if (!al) { toast(T("Disque introuvable en écoute pour l'instant")); return; } s.end(); NAV.play(al, {autoplay: true, ctx: {kind: "log", ...lbl(tk("Ton année"))}}); }); b.innerHTML = ICON.vinyl + "<span></span>"; b.querySelector("span")!.textContent = T("Écouter sur la platine"); return b; };

    /* 1. les disques de l'année, en tas : celui qu'on entend est dessus */
    P.push({kick: T("Ton année"), h: String(year), snd: face, fit: true, draw: (stage, end) => {
      stage.appendChild(pile([face, ...recent(12, mine).filter(e => e.k !== face.k)].map(e => sleeve(e))));
      end.append(figures([[fmtNum(R.discs), R.discs > 1 ? T("disques") : T("disque")], [R.genres.length, R.genres.length > 1 ? T("genres") : T("genre")], [R.countries.length, T("pays")]]),
        line(nb(tn(R.days, "sur {n} jour d'écoute", "sur {n} jours d'écoute") + (R.run > 1 ? " · " + T("jusqu'à {0} jours d'affilée", {0: R.run}) : ""))));
    }});
    /* 2. le voyage se redessine, d'un lieu de naissance à l'autre */
    if (R.route.length > 1) P.push({kick: T("Ton voyage"), h: T("{0} km sans bouger", {0: fmtNum(R.km)}), snd: R.first, fit: true, draw: (stage, end) => {
      stage.appendChild(map(R.route, true)); if (R.km >= EARTH) end.appendChild(line(nb(T("D'un disque à l'autre, tu as fait {0} fois le tour de la Terre.", {0: fmtNum(Math.round(R.km / EARTH * 10) / 10)}))));
    }});
    /* 3. les pays : une page de passeport */
    const lands = R.countries.map(c => ({...c, e: best(e => e.c === c.v)})), seen = lands.slice(0, 6), visits = new Map(myVisits().map(v => [v.code, v]));
    if (seen.length) P.push({kick: T("Tes pays"), h: cname(seen[0].v), snd: seen[0].e, fit: true, draw: (stage, end) => {
      const row = el("div", "yr-say"), now = el("b"), say = (v: string, n: number) => { now.textContent = cname(v) + " · " + plays(n); }; say(seen[0].v, seen[0].n); row.append(now, el("span", "", tn(lands.length, "{n} pays écouté", "{n} pays écoutés"))); end.appendChild(row); end.hidden = false;
      const page = el("div", "yr-page"), sheet = el("canvas"), dpr = Math.min(3, devicePixelRatio || 1), W = Math.min(stage.clientWidth || 353, 430), H = stage.clientHeight || 400, c = sheet.getContext("2d");
      sheet.width = W * dpr; sheet.height = H * dpr; if (c) drawPaper(c, sheet.width, sheet.height, dpr); page.appendChild(sheet); stage.appendChild(page);
      /* un tampon ne sort jamais de la page : sa largeur suit aussi la hauteur */
      const fitW = Math.min(1, H / W / 1.14);
      seen.forEach(({v, n, e}, k) => {
        const [px, py, z] = SPOTS[seen.length - 1][k], w = W * z / 100 * fitW, look = lookOf(v), ink = el("canvas"), visit = visits.get(v), name = cname(v), b = btn("yr-st", null, () => { say(v, n); s.touch(e); });
        const hw = w * .52 + 6, hh = w * .43 + 6, x = Math.min(W - hw, Math.max(hw, W * px / 100)), y = Math.min(H - hh, Math.max(hh, H * py / 100));
        if (!drawStamp(ink, visit ? stampWords(visit) : {code: v, name: name.toLocaleUpperCase(locale()), date: String(year), by: ""}, look, w, dpr)) return;
        b.style.cssText = `--x:${(x / W * 100).toFixed(1)}%;--y:${(y / H * 100).toFixed(1)}%;--w:${Math.round(w)}px;--r:${look.turn}deg;--d:${120 + k * 130}ms`; b.appendChild(ink); b.setAttribute("aria-label", name + ", " + plays(n)); page.appendChild(s.spot(e, b));
      });
    }});
    /* 4. les genres : le premier en grand, les suivants à toucher */
    const genres = R.genres.map(g => ({...g, e: best(e => genreOf(e) === g.v)}));
    if (genres.length) { const [g, ...others] = genres; P.push({kick: T("Tes genres"), h: gname(g.v), snd: g.e, fit: true, draw: (stage, end) => {
      stage.appendChild(s.spot(g.e, record(vinyl(g.e.cover)))); end.appendChild(line(tn(g.n, "{n} écoute cette année", "{n} écoutes cette année"))); if (others.length) end.appendChild(grid(others.slice(0, 3).map(o => small(o.e, gname(o.v), o.n))));
    }}); }
    /* 5. les époques : une pochette par écoute, empilées */
    if (R.decades.length > 1) { const max = Math.max(...R.decades.map(d => d.n)), of = (e: LogEntry) => (e.y ? Math.floor(e.y / 10) * 10 : 0), tops = R.decades.map(d => ({...d, e: best(e => of(e) === d.v)})), first = tops.reduce((a, b) => (b.n > a.n ? b : a));
      P.push({kick: T("Ton époque"), h: T("Les {0}", {0: dname(first.v)}), snd: first.e, fit: true, draw: stage => {
        const sky = el("div", "yr-sky"); sky.style.setProperty("--c", String(tops.length)); sky.style.setProperty("--m", String(max));
        tops.forEach(({v, n, e}, k) => {
          const b = btn("yr-col", null, () => s.touch(e)), box = el("div"), all = mine.filter(x => of(x) === v), one = [e, ...all.filter((x, j) => x.k !== e.k && all.findIndex(o => o.k === x.k) === j)], again = all.filter(x => !one.includes(x)), L = [...one, ...again].slice(0, 14);
          L.forEach((x, j) => { const c = sleeve(x, tops.length < 5); c.style.setProperty("--d", 60 + k * 50 + j * 45 + "ms"); box.appendChild(c); });
          b.style.setProperty("--n", String(n)); const l = el("span", "", (v >= 2000 ? v : String(v).slice(2)) + "s"); b.append(el("b", "", String(n)), box, l); b.setAttribute("aria-label", T("Les {0}", {0: dname(v)}) + ", " + plays(n)); sky.appendChild(s.spot(e, b));
        }); stage.appendChild(sky);
      }}); }
    /* 6. l'artiste, son disque ; les suivants à toucher */
    const artists = R.artists.map(a => ({...a, e: best(e => e.a === a.v)}));
    if (artists.length) { const [a, ...others] = artists; P.push({kick: T("Ton artiste"), h: a.v, snd: a.e, fit: true, draw: (stage, end) => {
      stage.appendChild(disc(a.e)); end.appendChild(line(tn(a.n, "{n} écoute cette année", "{n} écoutes cette année"))); if (others.length) end.appendChild(grid(others.slice(0, 3).map(o => small(o.e, o.v, o.n))));
    }}); }
    /* 7. et 8. le plus écouté, le tout premier : seulement s'ils n'ont pas déjà leur page */
    const solo = (kick: string, e: LogEntry, more?: string) => P.push({kick, h: e.al, snd: e, fit: true, draw: (stage, end) => { stage.appendChild(disc(e)); if (more) end.appendChild(line(more)); end.appendChild(deck(e)); }});
    if (R.top && R.top.k !== artists[0]?.e.k) solo(T("Le disque le plus écouté"), R.top, tn(count.get(R.top.k)!, "{n} écoute cette année", "{n} écoutes cette année"));
    if (R.first && ![artists[0]?.e.k, R.top?.k].includes(R.first.k)) solo(T("Le tout premier, le {0}", {0: fmtDate(R.first.t, {day: "numeric", month: "long"})}), R.first);
    P.push(sharePage(T("Ton année en une image"), `tuneaway-${year}.jpg`, T("Mon année {0} sur Tuneaway", {0: year}), () => yearImage(R, [face, ...recent(9, mine).filter(e => e.k !== face.k)])));
    return P;
  });
}

/** l'affiche : la carte du voyage (ou le tas de pochettes, quand tout vient du même endroit), le grand chiffre, puis l'année en quatre lignes */
async function yearImage(R: Recap, L: LogEntry[]) {
  const W = 1080, H = 1920, {cv, c} = await poster(W, H, SET.name || "Tuneaway", T("Mon année {0}", {0: R.year}), L[0]?.cover), trip = R.route.length > 1, Y = trip ? 1046 : 1186;
  if (trip) drawMap(c, await loadLand().catch(() => null), 0, 330, W, R.route, 2.6); else await drawPile(c, L.map(e => ({url: drawable(e.cover, 620)})), W / 2, 680, 330);
  text(c, trip ? fmtNum(R.km) + " km" : plays(R.n), 72, Y, 790, trip ? 168 : 136, INK, {max: W - 144, wide: true}); text(c, trip ? T("d'un disque à l'autre") : tn(R.days, "sur {n} jour d'écoute", "sur {n} jours d'écoute"), 80, Y + 56, 500, 34, MUT, {max: W - 160});
  ([[R.discs, R.discs > 1 ? T("disques") : T("disque")], [R.countries.length, T("pays")], [R.genres.length, R.genres.length > 1 ? T("genres") : T("genre")]] as [number, string][]).forEach(([n, l], k) => { if (!n) return; const x = 80 + k * 320; text(c, fmtNum(n), x - 5, Y + 218, 760, 112, INK, {max: 290, wide: true}); text(c, l, x, Y + 264, 500, 32, MUT, {max: 290}); });
  const top = R.decades.length ? R.decades.reduce((a, b) => (b.n > a.n ? b : a)) : null, y0 = Y + (trip ? 384 : 352), step = trip ? 100 : 74;
  ([[T("Pays"), R.countries[0] && cname(R.countries[0].v)], [T("Genre"), R.genres[0] && gname(R.genres[0].v)], [T("Époque"), top && dname(top.v)], [T("Artiste"), R.artists[0]?.v]] as [string, string | null | undefined][]).filter(x => x[1]).forEach(([l, v], k) => { const y = y0 + k * step; c.fillStyle = FAINT; c.fillRect(80, y - step * .63, W - 160, 1.5); text(c, l, 80, y, 500, 32, MUT); text(c, String(v), 300, y + 5, 720, trip ? 50 : 44, INK, {max: W - 380}); });
  await foot(c, W, H); return jpg(cv);
}
