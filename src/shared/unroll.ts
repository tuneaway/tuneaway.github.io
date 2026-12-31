/* =====================================================================
   UNE LONGUE LISTE SE DÉROULE : ses lignes arrivent en descendant, un bon écran d'avance.
   Tout dessiner d'un coup bloquait l'appli de 4 à 12 s avec 1 000 disques sur un téléphone lent, et encore à chaque lettre tapée dans la recherche.
   Une recherche ou un tri se font donc sur les données, jamais sur les lignes : elles ne sont pas toutes là.
   ===================================================================== */
export interface Unroll<X> {
  /** dessine `items` dans `list`, qui défile dans `root`. `same` reconnaît la même liste redessinée (un disque retiré, un prix arrivé) : elle garde ce qui était déjà déroulé, donc sa place */
  draw(list: HTMLElement, root: HTMLElement, items: X[], row: (x: X) => Node, same?: string): void;
  /** la liste quitte l'écran : plus rien à guetter */
  end(): void;
}
/** `step` : combien de lignes à la fois, de quoi remplir l'écran et la suite */
export function unroll<X>(step = 40): Unroll<X> {
  let eye: IntersectionObserver | null = null, shown = 0, was = "";
  const end = () => { eye?.disconnect(); eye = null; };
  return {end, draw(list, root, items, row, same = "") {
    end(); let at = 0; const first = same === was ? Math.max(step, shown) : step; was = same; list.textContent = "";
    const grow = (n: number) => {
      const f = document.createDocumentFragment(); for (const to = Math.min(items.length, at + n); at < to; at++) f.appendChild(row(items[at]));
      list.appendChild(f); shown = at; eye?.disconnect(); if (at < items.length) eye?.observe(list.lastElementChild!);   // la dernière ligne, à chaque fois : encore à portée, la suite arrive
    };
    if (typeof IntersectionObserver !== "function") { grow(items.length); return; }
    const mine = eye = new IntersectionObserver(es => { if (eye === mine && es.some(x => x.isIntersecting)) grow(step); }, {root, rootMargin: "1200px 0px"}); grow(first);
  }};
}
