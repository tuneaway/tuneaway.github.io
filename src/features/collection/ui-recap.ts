/* « TON ANNÉE » : la porte du bilan, dans le Passeport. Le bilan lui-même (ui-year.ts) se charge quand on l'ouvre. */
import "./recap.css";
import {el, btn, late} from "../../core/dom";
import {log} from "../../core/store";
import {wake} from "../../shared/clip";
import {t as T, tn} from "../../i18n/i18n";
import {recapYears, RECAP_MIN} from "./recap";

/** carte d'entrée, dans le Passeport */
export function recapCard() {
  const years = recapYears(log()), now = new Date().getFullYear(), y = years.find(v => v.n >= RECAP_MIN), n = years.find(v => v.y === now)?.n || 0;
  const b = btn("rc-card", null, () => { if (!y) return; wake(); late(import("./ui-year"), m => m.openYear(y.y)); }), d = el("div"); d.append(el("span", "kick", T("Ton année")), el("b", "", String(y ? y.y : now)));
  d.appendChild(el("span", "", y ? tn(y.n, "{n} disque, un tour du monde", "{n} disques, un tour du monde") : tn(RECAP_MIN - n, "Encore {n} disque à écouter pour l'ouvrir", "Encore {n} disques à écouter pour l'ouvrir")));
  b.append(d, el("i", "", y ? "→" : n + "/" + RECAP_MIN)); b.disabled = !y; return b;
}
