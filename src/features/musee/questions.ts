/* LE BONUS : quelques questions, proposées seulement au bout du récit. */
import {el, btn} from "../../core/dom";
import {t as T, nb} from "../../i18n/i18n";
import {hashStr} from "../../core/util";
import {dayKey} from "../quiz/quiz";
import {museeMem, roomMem, saveScore, shuffle} from "./musee";
import {art, find, type Shown} from "./cadre";
export interface Stage { body: HTMLElement; foot: HTMLElement; screen(cls: string, head: Node[], content: Node[], bottom: Node[]): void; glide(y: number): void; back: HTMLElement; home(): void }
export function quiz(s: Shown, st: Stage) {
  const list = s.g.quiz, res: boolean[] = [], seed = hashStr(dayKey() + s.g.id) + (roomMem(museeMem(), s.g.id).n || 0), {body, foot} = st;
  const bar = el("div", "mu-bar"), mid = el("div", "mu-tt"); list.forEach(() => bar.appendChild(el("i"))); mid.append(el("span", "kick", T("Bonus")), bar); const head = [st.back, mid];
  const ask = (i: number) => {
    const q = list[i], x = s.tx.quiz[q.id]; [...bar.children].forEach((b, j) => { b.className = j < i ? (res[j] ? "ok" : "ko") : j === i ? "on" : ""; });
    const out: Node[] = [], box = el("div", "mu-opts " + q.kind), wrap = el("div", "mu-text"); if (q.kind === "image") { const w = el("div", "mu-stage"), f = el("span", "mu-frame"); f.appendChild(art(s, find(s.g, q.pic), {mute: true, now: true})); w.appendChild(f); out.push(w); }
    wrap.append(el("span", "kick", T("Question {0} sur {1}", {0: i + 1, 1: list.length})), el("h2", "", nb(x.ask)), box); out.push(wrap);
    const settle = (good: boolean) => {
      res[i] = good; bar.children[i].className = good ? "ok" : "ko"; box.classList.add("shut"); box.querySelectorAll("button").forEach(b => { b.disabled = true; });
      const why = el("div", "mu-why " + (good ? "ok" : "ko")); why.setAttribute("role", "status"); why.append(el("b", "", good ? T("Exact") : T("Pas tout à fait")), el("p", "", nb(x.why))); wrap.appendChild(why);
      const more = btn("big cop", i + 1 < list.length ? T("Question suivante") : T("Terminer"), () => i + 1 < list.length ? ask(i + 1) : end()); foot.replaceChildren(more); foot.hidden = false; more.focus({preventScroll: true});
      requestAnimationFrame(() => st.glide(body.scrollTop + why.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom + 16));
    };
    if (q.kind === "order") {
      const right = x.options!, picked: number[] = [], ok = btn("big cop", T("Valider"), () => { const good = picked.every((id, n) => id === n); [...box.children].sort((a, b) => +(a as HTMLElement).dataset.w! - +(b as HTMLElement).dataset.w!).forEach((b, n) => { b.classList.remove("sel"); b.classList.add(picked[n] === n ? "ok" : "ko"); b.querySelector("i")!.textContent = String(n + 1); box.appendChild(b); }); settle(good); }); ok.disabled = true;
      const paint = () => { box.querySelectorAll<HTMLElement>("button").forEach(b => { const n = picked.indexOf(+b.dataset.w!); b.classList.toggle("sel", n >= 0); b.setAttribute("aria-pressed", String(n >= 0)); b.querySelector("i")!.textContent = n >= 0 ? String(n + 1) : ""; }); ok.disabled = picked.length < right.length; };
      const ids = right.map((_, n) => n), mix = shuffle(ids, seed + i); (mix.every((id, n) => id === n) ? [...mix].reverse() : mix).forEach(id => { const b = btn("mu-opt", null, () => { const n = picked.indexOf(id); if (n >= 0) picked.splice(n, 1); else picked.push(id); paint(); }); b.dataset.w = String(id); b.append(el("i"), el("span", "", nb(right[id]))); box.appendChild(b); });
      st.screen("quiz", head, out, [ok]); paint(); return;
    }
    const vals = q.kind === "pick" ? [...q.pics] : x.options!, good = vals[0];
    shuffle(vals, seed + i * 7).forEach(v => {
      const b = btn("mu-opt", null, () => { b.classList.add(v === good ? "ok" : "ko"); if (v !== good) [...box.children].find(c => (c as HTMLElement).dataset.v === good)?.classList.add("ok"); settle(v === good); }); b.dataset.v = v;
      if (q.kind === "pick") { const t = s.tx.archives[v].title; b.append(art(s, find(s.g, v), {mute: true, small: true, now: true}), el("span", "mu-lb", nb(t))); b.setAttribute("aria-label", t); } else b.appendChild(el("span", "", nb(v))); box.appendChild(b);
    });
    st.screen("quiz", head, out, []);
  };
  const end = () => {
    const n = res.filter(Boolean).length, all = list.length, c = el("div", "mu-end"), sc = el("div", "mu-score"); saveScore(s.g.id, n); sc.append(el("b", "", String(n)), el("span", "", "/ " + all));
    c.append(sc, el("h2", "", n === all ? T("Tu peux faire le guide.") : n * 2 >= all ? T("Belle visite.") : T("Le livre reste ouvert.")), btn("big ghost", T("Refaire les questions"), () => quiz(s, st)));
    st.screen("fin", head, [c], [btn("big cop", T("Terminer"), st.home)]);
  };
  ask(0);
}
