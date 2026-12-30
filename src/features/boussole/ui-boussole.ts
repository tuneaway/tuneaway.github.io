/* =====================================================================
   LA BOUSSOLE : on pose le doigt sur un disque où sont rangés tous les genres. La direction choisit le pays, la distance au centre
   choisit si on reste près de ses goûts ou si on part loin ; la musique de l'endroit démarre quand on lâche, et le bac se remplit autour.
   Le trait qui part du centre passe par les vrais liens de parenté entre les genres (racines/graph.ts). Plan du disque : plate.ts.
   ===================================================================== */
import "../racines/racines.css";
import "./boussole.css";
import {btn, closeSheet, cover, el, ICON, svgBtn} from "../../core/dom";
import {hearts, log, SET} from "../../core/store";
import {NAV} from "../../app/nav";
import {lamp} from "../../app/aura";
import {hear, hearNow} from "../../shared/hear";
import {openLayer} from "../../shared/layer";
import {albumSheet} from "../../shared/ui-common";
import {P, on, warmDisc} from "../platine/player";
import {bacOwn} from "../bac/ui-bac";
import {openGenre} from "../atlas/ui-atlas";
import {t as T, tn} from "../../i18n/i18n";
import {info, landName, linked, plays} from "../racines/graph";
import {faceOf} from "../racines/faces";
import {appleLink, calm, genreDisc, snug, whereShort, whereWhen} from "../racines/disc";
import {canvasFor} from "../racines/threads";
import {mixStream} from "../racines/crate";
import {pickGenre} from "../racines/pick";
import {genreCtx, openRacines} from "../racines/ui-racines";
import {engraved, HOLE, homeOf, layout, nearest, path, RIM, type Dot, type Plate} from "./plate";

const AROUND = 6, CRATE = 12, PER_GENRE = 2, GROW_MS = 620, living = () => ["playing", "starting", "loading", "flip"].includes(P.state);
let open = false;
/** pour finir : un genre connu, à deux ou trois pas, qu'on n'a jamais écouté */
function first(p: Plate): Dot { const heard = new Set(log().map(e => e.sc)), ok = p.dots.filter(d => d.steps >= 2 && d.steps <= 3 && !heard.has(d.id)).sort((a, b) => b.pop - a.pop); return ok[Math.floor(Math.random() * Math.min(12, ok.length))] || p.dots[0]; }

export function openBoussole() {
  if (open) return; open = true; closeSheet();
  const mineOf = () => homeOf(log(), hearts().map(h => h.sc)), lastSc = [P.al?.sc, SET.lastSc as string | undefined].find(x => !!x && linked(x) && plays(x)) || "soul";
  let taste = true, home = mineOf(); if (!home.length) { taste = false; home = [lastSc]; }
  let plate = layout(home), cur = first(plate), near: Dot[] = [], pos = {x: 0, y: 0}, aim = {x: 0, y: 0}, vel = {x: 0, y: 0}, held = false, raf = 0, born = performance.now(), last = 0, dead = false, R = 0, offCard = () => {};
  const layer = openLayer("ra bo", T("Boussole"), {closed: () => { dead = true; open = false; cancelAnimationFrame(raf); ro?.disconnect(); offs.forEach(f => f()); offCard(); }}), w = layer.w, glow = lamp(w, "racines");
  const top = el("header", "ra-top"), body = el("div", "ra-body in-bo"), foot = el("footer", "ra-foot"); w.append(top, body, foot);
  const live = () => w.classList.toggle("playing", P.state === "playing"), offs = [on("state", live), on("load", live)]; live();

  /* ---------- en haut : d'où l'on part ---------- */
  const from = btn("pill bo-from", null, () => pickGenre(T("Partir de"), id => go([id], false), mineOf().length ? {name: T("Mes goûts"), sub: mineOf().map(id => info(id)!.nom).join(" · "), id: mineOf()[0], act: () => go(mineOf(), true)} : null));
  const sayFrom = () => { from.replaceChildren(el("span", "", taste ? T("Mes goûts") : info(home[0])!.nom)); from.insertAdjacentHTML("beforeend", ICON.down); from.setAttribute("aria-label", T("Partir de") + " : " + from.textContent); };
  top.append(svgBtn("ib", ICON.x, T("Fermer"), () => layer.close()), el("span", "ra-gap"), from, svgBtn("ib", ICON.search, T("Chercher un genre"), () => pickGenre(T("Chercher un genre"), id => { const d = plate.byId.get(id); if (d) land(d, true); else openGenre(id); })));

  /* ---------- le nom de l'endroit, le disque, ce qu'il y a autour ---------- */
  const head = el("div", "ra-head"), h = el("h1", "ra-h"), where = btn("ra-where", null, () => openGenre(cur.id)), way = btn("bo-way", null, () => { if (cur.steps) openRacines(null, [cur.src, cur.id]); }); h.tabIndex = -1; head.append(h, where, way);
  const box = el("div", "bo-box"), disc = el("div", "bo-plate"), back = el("canvas"), front = el("canvas"), hub = btn("bo-hub", null, () => from.click()), row = el("div", "ra-row down bo-row");
  disc.tabIndex = 0; disc.setAttribute("role", "application"); disc.setAttribute("aria-label", T("Boussole")); [back, front].forEach(c => c.setAttribute("aria-hidden", "true")); hub.setAttribute("aria-label", T("Partir de")); disc.append(back, front, hub); box.appendChild(disc); body.append(head, box, row);
  const say = () => {
    h.textContent = info(cur.id)!.nom; where.replaceChildren(el("span", "ra-long", whereWhen(cur.id)), el("span", "ra-short", whereShort(cur.id))); where.insertAdjacentHTML("beforeend", ICON.right); where.setAttribute("aria-label", T("Voir la fiche") + " : " + h.textContent);
    way.replaceChildren(...(cur.steps ? [el("span", "ra-long", tn(cur.steps, "À un pas de {0}", "À {n} pas de {0}", {0: info(cur.src)!.nom})), el("span", "ra-short", tn(cur.steps, "À un pas", "À {n} pas"))] : [T("Ton point de départ")])); way.disabled = !cur.steps; if (cur.steps) way.insertAdjacentHTML("afterbegin", ICON.thread);
  };
  const around = () => {
    near = [cur, ...nearest(plate, cur.x, cur.y, CRATE + 1).filter(d => d !== cur)].slice(0, CRATE);
    row.replaceChildren(...near.slice(0, AROUND).map(d => { const b = btn("ra-g" + (d === cur ? " on" : ""), null, () => land(d, true)); b.append(el("b", "", info(d.id)!.nom), genreDisc(d.id, 160)); return b; })); row.scrollLeft = 0; snug(row);
  };

  /* ---------- en bas : le disque de l'endroit ---------- */
  const card = () => {
    offCard(); const id = cur.id, al = faceOf(id); foot.className = "ra-foot"; if (!al) { foot.replaceChildren(el("p", "ra-none", T("Pas encore de disque vérifié pour ce genre."))); offCard = () => {}; return; }
    const pic = btn("ra-cov", null, () => albumSheet(al, {ctx: genreCtx(id)})), tx = el("div", "ra-tx"), who = el("span"), ic = el("i"), play = btn("ra-play cop", null); pic.appendChild(cover(al)); pic.setAttribute("aria-label", T("Fiche du disque") + " : " + al.t); play.appendChild(ic);
    tx.append(el("b", "", al.t), who, appleLink(al)); hear(play, "bo:" + id, al.t, () => ({al, ctx: genreCtx(id)}), ic);
    const all = btn("pill bo-fill", null, fill); all.innerHTML = ICON.crate; all.appendChild(el("span", "", T("Remplir le bac"))); foot.replaceChildren(pic, tx, svgBtn("ib", ICON.crate, T("Remplir le bac"), fill), play, all);
    const tell = () => { who.textContent = P.al === al && living() ? T("Extrait 30 s") + " · " + al.a : al.a + (al.year ? " · " + al.year : ""); }; tell(); glow(al.cover || null); void warmDisc(al); const a = on("state", tell), b = on("load", tell); offCard = () => { a(); b(); };
  };
  const fill = () => {
    const parts = near.map(d => ({id: d.id, n: PER_GENRE, face: true, why: [info(d.id)!.nom, d.steps ? tn(d.steps, "À un pas de {0}", "À {n} pas de {0}", {0: info(d.src)!.nom}) : ""].filter(Boolean).join(" · ")})), id = cur.id;
    bacOwn({label: () => info(id)!.nom, kick: () => tn(parts.length, "{n} genre", "{n} genres"), stream: given => mixStream(parts, given)}); NAV.go("bac");
  };

  /* ---------- se poser quelque part ---------- */
  const over = (d: Dot) => { if (d === cur) return; cur = d; born = performance.now() - GROW_MS * .55; say(); };
  const land = (d: Dot, sound: boolean) => { const moved = d !== cur; cur = d; aim = {x: d.x, y: d.y}; if (moved) born = performance.now(); say(); around(); card(); ask(); const al = faceOf(d.id); if (sound && al && !(P.al === al && living())) hearNow("bo:" + d.id, {al, ctx: genreCtx(d.id)}); };
  const go = (ids: string[], mine: boolean) => { home = ids; taste = mine; plate = layout(home); cur = first(plate); pos = {x: 0, y: 0}; vel = {x: 0, y: 0}; sayFrom(); middle(); paintBack(); born = performance.now(); land(cur, false); };
  const middle = () => { hub.replaceChildren(genreDisc(home[0], 160)); };
  const spot = (e: PointerEvent) => { const r = disc.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const m = Math.hypot(x, y) || 1, k = Math.min(RIM - .02, Math.max(HOLE + .02, m)) / m; x *= k; y *= k; return {x, y}; };
  const drag = (e: PointerEvent) => { pos = aim = spot(e); vel = {x: 0, y: 0}; over(nearest(plate, pos.x, pos.y, 1)[0]); ask(); };
  disc.addEventListener("pointerdown", e => { if (held || e.button || (e.target as Element).closest(".bo-hub")) return; held = true; disc.setPointerCapture?.(e.pointerId); drag(e); });
  disc.addEventListener("pointermove", e => { if (held) drag(e); });
  /* le son part dans le geste : l'iPhone le refuse autrement (touchend, pas pointerup) */
  const drop = () => { if (!held) return; held = false; land(cur, true); };
  disc.addEventListener("pointerup", e => { if (e.pointerType !== "touch") drop(); }); disc.addEventListener("touchend", drop); disc.addEventListener("pointercancel", () => { if (held) { held = false; land(cur, false); } });
  disc.addEventListener("keydown", e => {
    const v = ({ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]} as Record<string, [number, number]>)[e.key]; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); land(cur, true); return; } if (!v) return; e.preventDefault(); e.stopPropagation();
    let to: Dot | null = null, best = Infinity; for (const d of plate.dots) { const x = d.x - cur.x, y = d.y - cur.y, a = x * v[0] + y * v[1], s = Math.abs(x * v[1] + y * v[0]); if (a > .012 && a + s * 2.4 < best) { best = a + s * 2.4; to = d; } } if (to) land(to, living());
  });

  /* ---------- le dessin : le disque une fois pour toutes, puis ce qui bouge ---------- */
  const font = getComputedStyle(document.body).fontFamily, px = (x: number) => R + x * R, hits = (b: number[], o: number[]) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]; let names: {s: string; x: number; y: number; b: number[]}[] = [];
  const paintBack = () => {
    const c = canvasFor(back); if (!c || !R) return; c.textAlign = "center"; c.textBaseline = "middle";
    /* le tour : une graduation par pays, le nom des plus grands */
    c.strokeStyle = "rgb(255 255 255 / .3)"; c.lineWidth = 1; for (const s of plate.sectors) { const a = s.from; c.beginPath(); c.moveTo(R + Math.sin(a) * R * (RIM + .02), R - Math.cos(a) * R * (RIM + .02)); c.lineTo(R + Math.sin(a) * R * (RIM + .045), R - Math.cos(a) * R * (RIM + .045)); c.stroke(); }
    const size = R < 130 ? 9.5 : 11; c.fillStyle = "rgb(255 255 255 / .86)"; c.font = `620 ${size}px ${font}`;
    for (const g of engraved(plate.sectors)) curve(c, g.cc ? landName(g.cc) : T(g.region!), g.at, R * (RIM + .083), g.w * .94);
    /* les genres */
    for (const d of plate.dots) { c.beginPath(); c.arc(px(d.x), px(d.y), 1.3 + d.pop * .024, 0, 7); c.fillStyle = d.color; c.globalAlpha = .55 + d.pop * .004; c.fill(); } c.globalAlpha = 1;
    /* quelques noms connus, là où il y a la place */
    c.font = `600 ${size}px ${font}`; names = []; for (const d of [...plate.dots].sort((a, b) => b.pop - a.pop).slice(0, 70)) {
      if (names.length >= (R < 130 ? 7 : 12)) break; const s = info(d.id)!.nom; if (s.length > 15) continue; const m = c.measureText(s).width, x = px(d.x), y = px(d.y) - 9, b = [x - m / 2 - 5, y - 8, x + m / 2 + 5, y + 8];
      if (![[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]]].some(([a, e]) => { const q = Math.hypot(a - R, e - R) / R; return q > RIM - .01 || q < HOLE + .03; }) && !names.some(o => hits(b, o.b))) names.push({s, x, y, b}); }
  };
  const ask = () => { if (!raf && !dead) raf = requestAnimationFrame(paint); };
  const paint = (now: number) => {
    raf = 0; const c = canvasFor(front); if (!c || !R) return; let left = Math.min(.12, (now - last) / 1000 || .016); last = now;
    if (calm()) { pos = {...aim}; } else if (!held) for (; left > 0; left -= .008) for (const k of ["x", "y"] as const) { const f = (aim[k] - pos[k]) * 210 - vel[k] * 26; vel[k] += f * .008; pos[k] += vel[k] * .008; }
    const moving = !held && (Math.hypot(aim.x - pos.x, aim.y - pos.y) > .0015 || Math.hypot(vel.x, vel.y) > .01), u = calm() ? 1 : Math.min(1, Math.max(0, (now - born) / GROW_MS)), steps = path(plate, cur.id), col = getComputedStyle(w).getPropertyValue("--cop").trim() || "#ff6b1f";
    for (const d of held ? nearest(plate, pos.x, pos.y, AROUND) : near.slice(0, AROUND)) { c.beginPath(); c.arc(px(d.x), px(d.y), 4.5 + d.pop * .02, 0, 7); c.lineWidth = 1.4; c.strokeStyle = "rgb(255 255 255 / .75)"; c.stroke(); }
    /* le trajet : du centre au point, en passant par les vrais intermédiaires */
    const via = steps.length > 1 ? steps.slice(1) : steps, pts = [{x: R, y: R}, ...via.map(d => ({x: px(d.x), y: px(d.y)}))];
    const seg: {x: number; y: number}[] = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]; for (let k = i ? 1 : 0; k <= 14; k++) { const t = k / 14, t2 = t * t, t3 = t2 * t, q = (a: number, b: number, d: number, e: number) => .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t2 + (3 * b - a - 3 * d + e) * t3); seg.push({x: q(p0.x, p1.x, p2.x, p3.x), y: q(p0.y, p1.y, p2.y, p3.y)}); } }
    const e = 1 - (1 - u) ** 3, m = Math.max(1, Math.round(e * (seg.length - 1))); c.lineJoin = c.lineCap = "round"; for (const [lw, st] of [[6, "rgb(8 8 10 / .7)"], [2.4, "#fff"]] as const) { c.beginPath(); c.moveTo(seg[0].x, seg[0].y); for (let i = 1; i <= m; i++) c.lineTo(seg[i].x, seg[i].y); c.lineWidth = lw; c.strokeStyle = st; c.stroke(); }
    c.font = `640 ${R < 130 ? 10 : 11.5}px ${font}`; c.textAlign = "center"; c.textBaseline = "middle";
    const write = (s: string, x: number, y: number, fill: string, lw: number) => { c.lineWidth = lw; c.strokeStyle = "rgb(8 8 10 / .9)"; c.strokeText(s, x, y); c.fillStyle = fill; c.fillText(s, x, y); }, taken: number[][] = [[px(pos.x) - 32, px(pos.y) - 32, px(pos.x) + 32, px(pos.y) + 32]];
    via.slice(0, -1).forEach((d, i) => { if ((i + 1) / via.length > e + .05) return; const x = px(d.x), y = px(d.y); c.beginPath(); c.arc(x, y, 4.2, 0, 7); c.fillStyle = "#fff"; c.fill(); const s = info(d.id)!.nom, m = c.measureText(s).width / 2;
      /* au-dessus, au-dessous, ou du côté du bord : jamais sous la pochette du milieu ni sur un autre nom */
      const out = x < R ? -1 : 1, spots = [[x, y - 12], [x, y + 13], [x + out * (m + 9), y], [x - out * (m + 9), y], [x + out * m * .8, y - 13], [x + out * m * .8, y + 14]].map(([X, Y]) => [Math.min(2 * R - m - 8, Math.max(m + 8, X)), Y]), free = ([X, Y]: number[]) => { const b = [X - m - 3, Y - 8, X + m + 3, Y + 8], nx = Math.max(b[0], Math.min(R, b[2])), ny = Math.max(b[1], Math.min(R, b[3])); return Math.hypot(nx - R, ny - R) > R * .245 && !taken.some(o => hits(b, o)); };
      const [X, Y] = spots.find(free) || [NaN]; if (isNaN(X)) return; taken.push([X - m - 4, Y - 9, X + m + 4, Y + 9]); write(s, X, Y, "#fff", 4); });
    c.font = `600 ${R < 130 ? 9.5 : 11}px ${font}`; for (const n of names) if (!taken.some(o => hits(n.b, o))) write(n.s, n.x, n.y, "rgb(255 255 255 / .78)", 3.5);
    /* là où l'on est */
    const x = px(pos.x), y = px(pos.y), r = held ? 27 : 19; c.beginPath(); c.arc(x, y, r, 0, 7); c.lineWidth = 6; c.strokeStyle = "rgb(8 8 10 / .55)"; c.stroke(); c.lineWidth = 3; c.strokeStyle = col; c.stroke(); c.beginPath(); c.arc(x, y, 4.4, 0, 7); c.fillStyle = col; c.fill();
    if (moving || u < 1) ask();
  };
  const fit = () => { const s = Math.floor(Math.min(box.clientWidth - 20, box.clientHeight, 880)); if (s < 60) return; disc.style.width = disc.style.height = s + "px"; if (R !== s / 2) { R = s / 2; paintBack(); } ask(); };
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(fit) : null; ro?.observe(box); sayFrom(); middle(); land(cur, false); fit(); h.focus({preventScroll: true});
}
/** un texte qui suit le bord du disque ; il se retourne dans la moitié du bas pour rester lisible, et se tait s'il n'a pas la place */
function curve(c: CanvasRenderingContext2D, s: string, at: number, r: number, room: number) {
  const L = [...s], W = L.map(x => c.measureText(x).width + .25), all = W.reduce((a, b) => a + b, 0); if (all > room * r) return; const under = Math.cos(at) < 0, k = under ? -1 : 1, R = c.canvas.clientWidth / 2; let a = at - k * all / 2 / r;
  c.save(); c.translate(R, R); L.forEach((x, i) => { a += k * W[i] / 2 / r; c.save(); c.rotate(a); c.translate(0, -r); if (under) c.rotate(Math.PI); c.fillText(x, 0, 0); c.restore(); a += k * W[i] / 2 / r; }); c.restore();
}
