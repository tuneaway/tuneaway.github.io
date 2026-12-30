/* =====================================================================
   LA PONCTUATION N'EST JAMAIS SEULE AU BORD D'UNE LIGNE : l'espace devant : ; ? ! » et celui après « deviennent insécables,
   et « veux-tu » ne se coupe pas à son trait d'union. Pour tout texte qui arrive à l'écran (appelé par l'observateur de fit.ts) :
   seul l'affichage change, jamais les données.
   ===================================================================== */
const LOOSE = / (?=[»:;?!](?:[\s.,)»…]|$))/g;   /* pas de « lookbehind » : les iPhone d'avant iOS 16.4 ne le lisent pas */
const PAIR = /-(?=(?:t-)?(?:je|tu|il|elle|on|nous|vous|ils|elles|toi|moi)(?![\wà-ÿ-]))/g;
const SKIP = /^(SCRIPT|STYLE|TEXTAREA)$/;

export const tidyText = (s: string) => s.replace(/« /g, "«\u00a0").replace(LOOSE, "\u00a0").replace(PAIR, "-\u2060");

/** un élément (ou un texte) qui vient d'être ajouté à la page */
export function tidy(n: Node) {
  if (n.nodeType === 3) { const t = n as Text; if (!t.parentElement || SKIP.test(t.parentElement.tagName)) return; const s = tidyText(t.data); if (s !== t.data) t.data = s; return; }
  if (n.nodeType !== 1 || SKIP.test((n as Element).tagName)) return;
  n.childNodes.forEach(tidy);
}
