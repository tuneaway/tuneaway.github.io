/* « MES GOÛTS » : le bilan, page par page, fait seulement de TES réponses (aucun compteur d'écoute), puis une image à partager.
   Une réponse = un disque : il sort de sa pochette, il tourne pendant son extrait. Tes mots prennent toute la page. Le livre lui-même : shared/story.ts. */
import {el} from "../../core/dom";
import {SET} from "../../core/store";
import {ukey} from "../../core/util";
import {sceneById} from "../discovery/discover";
import {COUNTRIES} from "../../data/countries";
import {coverAt, faceOf} from "../racines/faces";
import {genreDisc} from "../racines/disc";
import {poster, foot, text, jpg, drawable, INK, MUT, FAINT, type LL} from "../../shared/poster";
import {drawPile, figures, grid, line, map, openStory, pile, record, sharePage, tile, vinyl, type Page, type Voice} from "../../shared/story";
import {t as T, quote, countryName} from "../../i18n/i18n";
import {portrait, ofYear, posterPick, questionById, type Answer} from "./tastes";
import {answerPic, answerText} from "./ui-tastes";

const FR = new Map((COUNTRIES as unknown as {c: string; name: string}[]).map(c => [c.c, c.name]));
const label = (a: Answer) => T(questionById(a.q)!.s);
const placeOf = (id?: string) => { const s = id ? sceneById(id) : null; return s ? s.lieu.split(" · ")[0] + " · " + countryName(s.pays, FR.get(s.pays) || s.pays) : ""; };
/** ce qu'on entend : le morceau, un titre de l'artiste, ou le disque qui représente le genre */
const face = (a: Answer) => a.k === "genre" && a.g ? faceOf(a.g) : null;
const V: Voice<Answer> = {
  src: a => { const al = face(a); return al ? {k: "album", am: Number(al.id) || undefined} : a; },
  kind: a => (a.k === "song" ? "song" : a.k === "artist" ? "artist" : "album"), cover: a => a.cover || face(a)?.cover, get none() { return T("Pas d'extrait pour ce choix"); },
  words: (a, title, heard) => { const own = title === answerText(a), al = face(a); return a.k === "song" ? {t: own ? a.a || a.t : a.t, by: own ? "" : a.a} : {t: heard || (al ? al.t : a.t), by: al ? al.a : own ? "" : a.t}; }
};

export function openPortrait(year: number) {
  const R = portrait(ofYear(year));
  openStory<Answer>(T("Mes goûts"), V, [...R.songs, ...R.artists].map(a => a.cover), s => {
    /** le disque d'une réponse ; un artiste ou un genre n'a pas de pochette */
    const disc = (a: Answer, px: number) => (a.k === "genre" ? genreDisc(a.g || "", px) : vinyl(a.cover));
    const big = (a: Answer) => s.spot(a, record(disc(a, 600), a.k === "song" ? answerPic(a) : null));
    const small = (a: Answer) => s.spot(a, tile(a.k === "song" ? answerPic(a) : disc(a, 300), answerText(a), label(a), () => s.touch(a)));
    const why = (a: Answer) => (a.why ? [el("p", "pt-why", quote(a.why))] : []);

    /* 1. toutes les pochettes, en tas ; la richesse est comptée dans tes réponses, jamais dans tes écoutes */
    const P: Page<Answer>[] = [{kick: T("Ce que j'aime vraiment") + " · " + year, h: SET.name || T("Mes goûts"), snd: R.songs[0] || R.artists[0] || R.genres[0], fit: true, draw: (stage, end) => {
      const pics = [...R.songs, ...R.artists].filter(a => a.cover); if (pics.length) stage.appendChild(pile(pics.map(a => answerPic(a)))); else if (R.genres[0]) stage.appendChild(big(R.genres[0]));
      const names = new Set([...R.songs.map(a => ukey(a.a)), ...R.artists.map(a => ukey(a.t))].filter(Boolean)), g = new Set(R.genres.map(a => a.g)), lands = new Set(R.genres.map(a => sceneById(a.g)?.pays).filter(Boolean));
      end.appendChild(figures([[names.size, names.size > 1 ? T("artistes") : T("artiste")], [g.size, g.size > 1 ? T("genres") : T("genre")], [lands.size > 1 ? lands.size : 0, T("pays")]]));
    }}];
    /* 2. les moments : une page chacun, avec l'extrait ; à partir de six, les suivants ensemble */
    const solo = R.songs.length > 5 ? 4 : 5, more = R.songs.slice(solo);
    R.songs.slice(0, solo).forEach(a => P.push({kick: label(a), h: a.t, snd: a, fit: true, draw: (stage, end) => { stage.appendChild(big(a)); end.append(...why(a)); }}));
    if (more.length) P.push({kick: "", h: T("Ma bande-son"), snd: more[0], draw: stage => { stage.appendChild(grid(more.map(small), more.length === 2 ? "duo" : more.length < 5 ? "two" : "")); }});
    /* 3. les artistes : le premier en grand, les autres dessous */
    if (R.artists.length) { const [a, ...others] = R.artists; P.push({kick: label(a), h: a.t, snd: a, fit: true, draw: (stage, end) => { stage.appendChild(big(a)); end.append(...why(a)); if (others.length) end.appendChild(grid(others.map(small))); }}); }
    /* 4. les genres : leurs disques, et d'où ils viennent */
    if (R.genres.length === 1) { const a = R.genres[0]; P.push({kick: label(a), h: answerText(a), snd: a, fit: true, draw: (stage, end) => { stage.appendChild(big(a)); end.append(...why(a), line(placeOf(a.g))); }}); }
    else if (R.genres.length) P.push({kick: "", h: T("Mes genres"), snd: R.genres[0], draw: (stage, end) => {
      stage.classList.add("top"); end.classList.add("grow"); stage.appendChild(grid(R.genres.map(small), R.genres.length === 2 ? "two" : "")); end.appendChild(map(R.genres.map(a => sceneById(a.g)?.ll as LL | undefined).filter((ll): ll is LL => !!ll)));
    }});
    /* 5. tes mots : une phrase par page ; à partir de cinq, les suivantes ensemble */
    const said = R.texts.length > 4 ? 3 : 4;
    R.texts.slice(0, said).forEach(a => P.push({kick: label(a), h: a.t, say: true}));
    if (R.texts.length > said) P.push({kick: "", h: T("Avec mes mots"), draw: stage => { stage.classList.add("list"); R.texts.slice(said).forEach(a => { const d = el("div", "pt-word"); d.append(el("p", "", quote(a.t)), el("span", "kick", label(a))); stage.appendChild(d); }); }});
    /* 6. l'image */
    P.push(sharePage(T("Mes goûts en une image"), "tuneaway-mes-gouts.jpg", T("Mes goûts sur Tuneaway"), () => tastesImage(posterPick(R), year)));
    return P;
  });
}

/** l'affiche : le tas de pochettes, puis tes réponses en toutes lettres */
async function tastesImage(L: Answer[], year: number) {
  const W = 1080, H = 1920, S = 372, CY = 748, {cv, c} = await poster(W, H, SET.name || "Tuneaway", T("Mes goûts") + " " + year, L.find(a => a.cover)?.cover);
  const kept = await drawPile(c, L.map(a => ({url: drawable(a.cover || (a.g ? coverAt(faceOf(a.g), 600) : null), 620), round: a.k !== "song"})), W / 2, CY, S);
  /* sans aucune image (réseau coupé) : les lignes montent et prennent toute l'affiche */
  const rows = L.slice(0, kept ? 6 : 7), y0 = kept ? 1326 : 420, step = kept ? Math.min(80, 470 / Math.max(1, rows.length)) : 190;
  if (kept) { const g = c.createLinearGradient(0, 1080, 0, 1290); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.72)"); c.fillStyle = g; c.fillRect(0, 1080, W, H - 1080); }
  rows.forEach((a, k) => { const y = y0 + k * step; if (k) { c.fillStyle = FAINT; c.fillRect(80, y - step * .64, W - 160, 1.5); } text(c, label(a), 80, y, 500, 30, MUT, {max: 330}); text(c, answerText(a), 430, y, 720, 42, INK, {max: W - 510}); });
  await foot(c, W, H); return jpg(cv);
}
