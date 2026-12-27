/* =====================================================================
   MUSÉE : la forme d'une salle. Une salle = salle.ts (images, années, bonnes réponses) + un fichier de textes par langue.
   L'écran (features/musee) ne connaît que ces types : ajouter un genre ne touche jamais à l'interface.
   Marche à suivre : CLAUDE.md, « Musée ».
   ===================================================================== */
import type {Lang} from "../../i18n/i18n";

/** année affichée ; circa = « vers » */
export interface When { y: number; to?: number; circa?: boolean }
/** Image d'archive. Écrite par tools/musee/images.mjs d'après Wikimedia Commons, jamais à la main.
    « placeholder » : pas d'image sûre → l'écran dessine un cartel à la place (jamais d'adresse inventée). */
export type Picture =
  | {status: "ok"; src: string; w: number; h: number; page: string; author: string | null; date: When; licence: string}
  | {status: "placeholder"};

/** un point à toucher sur l'image (en % de l'image) ; son texte : spots[id] */
export interface Spot { id: string; x: number; y: number }
/** un extrait de 30 s : numéro du morceau chez Apple (le lien est redemandé à chaque fois) */
export interface Listen { apple: string; title: string; artist: string; year: number }
/** une œuvre. Le geste vient des données : back (retourner le cadre) dans les textes, spots (toucher l'image) ici */
export interface Work { id: string; era: string; when: When; pic: Picture; spots?: Spot[]; listen?: Listen }

/** Questions. about = l'œuvre qui donne la réponse : on n'interroge que sur ce qui a été raconté.
    choice : la 1re réponse du fichier de textes est la bonne (l'écran mélange) · image : pareil, devant une archive sans légende
    pick : quelle image ? la 1re œuvre de la liste est la bonne · order : la liste est dans le bon ordre */
export type Question =
  | {id: string; about: string; kind: "choice"}
  | {id: string; about: string; kind: "image"}
  | {id: string; about: string; kind: "pick"; works: [string, ...string[]]}
  | {id: string; about: string; kind: "order"; works: [string, ...string[]]};

export interface WorkText {
  place: string; title: string;
  /** 30 à 60 mots */ story: string;
  /** phrase courte, pour le cartel dessiné quand l'image manque (la nôtre, pas une citation) */ line: string;
  /** au dos du cadre : l'anecdote */ back?: string;
  spots?: Record<string, string>;
  /** l'événement en quelques mots (question « remets dans l'ordre ») */ event?: string;
}
export interface QuestionText { ask: string; /** choice, image */ options?: string[]; /** l'explication, vraie que la réponse soit bonne ou non */ why: string }
export interface RoomText { name: string; title: string; eras: Record<string, string>; works: Record<string, WorkText>; quiz: Record<string, QuestionText> }

export interface Room {
  id: string;
  /** dessin du cartel de secours (features/musee/motif.ts) */ motif: "eventail" | "ondes" | "grille";
  eras: string[]; works: Work[];
  /** les 5 premières = le premier passage ; les autres tournent ensuite et servent à « l'œuvre du jour » */ quiz: Question[];
  text: Record<Lang, () => Promise<{default: RoomText}>>;
}
