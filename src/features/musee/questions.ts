/* LE BONUS : quelques questions, proposées seulement au bout du récit. */
import {el, btn, ICON} from "../../core/dom";
import {t as T, nb} from "../../i18n/i18n";
import {hashStr} from "../../core/util";
import {dayKey} from "../quiz/quiz";
import {calm} from "../racines/disc";
import {museeMem, roomMem, saveScore, shuffle} from "./musee";
import {art, find, type Shown} from "./cadre";
export interface Stage { body: HTMLElement; foot: HTMLElement; screen(cls: string, head: Node[], content: Node[], bottom: Node[]): void; glide(y: number): void; back: HTMLElement; home(): void }
export function quiz(s: Shown, st: Stage) {
  const list = s.g.quiz, res: boolean[] = [], seed = hashStr(dayKey() + s.g.id) + (roomMem(museeMem(), s.g.id).n || 0), {body, foot} = st;
  const bar = el("div", "mu-bar"), mid = el("div", "mu-tt"); list.forEach(() => bar.appendChild(el("i"))); const kick = el("span", "kick"); mid.append(kick, bar); const head = [st.back, mid];
  const ask = (i: number) => {
    const q = list[i], x = s.tx.quiz[q.id]; kick.textContent = T("Question {0} sur {1}", {0: i + 1, 1: list.length}); [...bar.children].forEach((b, j) => { b.className = j < i ? (res[j] ? "ok" : "ko") : j === i ? "on" : ""; });
    const out: Node[] = [], box = el("div", "mu-opts " + q.kind), wrap = el("div", "mu-text"); if (q.kind === "image") { const w = el("div", "mu-stage"), f = el("span", "mu-frame"); f.appendChild(art(s, find(s.g, q.pic), {mute: true, now: true})); w.appendChild(f); out.push(w); }
    wrap.append(el("h2", "", nb(x.ask)), box); wrap.classList.toggle("mu-bigq", q.kind !== "image"); out.push(wrap);
    const settle = (good: boolean) => {
      const from = box.getBoundingClientRect().top; res[i] = good; bar.children[i].className = good ? "ok" : "ko"; box.classList.add("shut"); box.querySelectorAll("button").forEach(b => { b.disabled = true; });
      const why = el("div", "mu-why " + (good ? "ok" : "ko")); why.setAttribute("role", "status"); why.append(el("b", "", good ? T("Exact") : T("Pas tout à fait")), el("p", "", nb(x.why))); wrap.appendChild(why);
      const more = btn("big cop", i + 1 < list.length ? T("Question suivante") : T("Terminer"), () => i + 1 < list.length ? ask(i + 1) : end()); foot.replaceChildren(more); foot.hidden = false; body.classList.add("told"); more.focus({preventScroll: true});
      /* l'explication arrive par le bas et pousse les réponses d'un seul mouvement */
      const up = from - box.getBoundingClientRect().top; if (up > 1 && !calm() && box.animate) box.animate([{transform: `translateY(${up}px)`}, {transform: "none"}], {duration: 340, easing: "cubic-bezier(.3,.9,.3,1)"});
      requestAnimationFrame(() => st.glide(body.scrollTop + why.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 16));
    };
    if (q.kind === "order") {
      const right = x.options!, picked: number[] = [], ok = btn("big cop", T("Valider"), () => { const good = picked.every((id, n) => id === n); [...box.children].sort((a, b) => +(a as HTMLElement).dataset.w! - +(b as HTMLElement).dataset.w!).forEach((b, n) => { b.classList.remove("sel"); b.classList.add(picked[n] === n ? "ok" : "ko"); b.querySelector("i")!.textContent = String(n + 1); box.appendChild(b); }); settle(good); }); ok.disabled = true;
      const paint = () => { box.querySelectorAll<HTMLElement>("button").forEach(b => { const n = picked.indexOf(+b.dataset.w!); b.classList.toggle("sel", n >= 0); b.setAttribute("aria-pressed", String(n >= 0)); b.querySelector("i")!.textContent = n >= 0 ? String(n + 1) : ""; }); ok.disabled = picked.length < right.length; };
      const ids = right.map((_, n) => n), mix = shuffle(ids, seed + i); (mix.every((id, n) => id === n) ? [...mix].reverse() : mix).forEach(id => { const b = btn("mu-opt", null, () => { const n = picked.indexOf(id); if (n >= 0) picked.splice(n, 1); else picked.push(id); paint(); }); b.dataset.w = String(id); b.append(el("i"), el("span", "", nb(right[id]))); box.appendChild(b); });
      st.screen("quiz", head, out, [ok]); body.classList.add("told"); paint(); return;
    }
    const vals = q.kind === "pick" ? [...q.pics] : x.options!, good = vals[0];
    shuffle(vals, seed + i * 7).forEach(v => {
      const b = btn("mu-opt", null, () => { b.classList.add(v === good ? "ok" : "ko"); if (v !== good) [...box.children].find(c => (c as HTMLElement).dataset.v === good)?.classList.add("ok"); settle(v === good); }); b.dataset.v = v;
      if (q.kind === "pick") { const t = s.tx.archives[v].title; b.append(art(s, find(s.g, v), {mute: true, small: true, now: true}), el("span", "mu-lb", nb(t))); b.setAttribute("aria-label", t); } else b.appendChild(el("span", "", nb(v))); box.appendChild(b);
    });
    st.screen("quiz", head, out, []);
  };
  const end = () => {
    const n = res.filter(Boolean).length, all = list.length, c = el("div", "mu-end"), sc = el("div", "mu-score"); saveScore(s.g.id, n); kick.textContent = T("Bonus"); sc.append(el("b", "", String(n)), el("span", "", "/ " + all));
    /* chaque question, avec sa bonne réponse : de quoi repartir en sachant */
    const sum = el("ol", "mu-ans"); list.forEach((q, j) => {
      const x = s.tx.quiz[q.id], li = el("li", res[j] ? "ok" : "ko"), ic = el("i"), t = el("div"); ic.innerHTML = res[j] ? ICON.check : ICON.x; ic.setAttribute("role", "img"); ic.setAttribute("aria-label", res[j] ? T("Exact") : T("Pas tout à fait"));
      t.append(el("b", "", nb(x.ask)), ...(q.kind === "order" ? x.options! : [q.kind === "pick" ? s.tx.archives[q.pics[0]].title : x.options![0]]).map((o, m) => el("span", "", (q.kind === "order" ? m + 1 + ". " : "") + nb(o)))); li.append(ic, t); sum.appendChild(li);
    });
    c.append(sc, el("h2", "", n === all ? T("Tu peux faire le guide.") : n * 2 >= all ? T("Belle visite.") : T("Le livre reste ouvert.")), sum, btn("big ghost", T("Refaire les questions"), () => quiz(s, st)));
    st.screen("fin", head, [c], [btn("big cop", T("Terminer"), st.home)]);
  };
  ask(0);
}
