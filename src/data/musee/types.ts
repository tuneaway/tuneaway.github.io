/* =====================================================================
   MUSÉE : la forme d'un genre. L'écran (features/musee) ne connaît que ces types : ajouter un genre ne touche jamais à l'interface.
   Un genre = un dossier :
     archives.ts   écrit par tools/musee/images.mjs (images vérifiées sur Wikimedia Commons), jamais à la main
     musique.ts    écrit par tools/musee/musique.mjs (musique libre d'ambiance, par chapitre), jamais à la main
     genre.ts      l'ossature : chapitres, extraits, questions
     fr.ts         le récit, les cartels, les questions (une langue = un fichier ; sans fichier, le français s'affiche)
   puis une carte dans index.ts. Marche à suivre : CLAUDE.md, « Musée ».
   ===================================================================== */
import type {Lang} from "../../i18n/i18n";

/** année affichée ; circa = « vers » */
export interface When { y: number; to?: number; circa?: boolean }
/** « placeholder » : pas d'image sûre → l'écran dessine un cartel à la place (jamais d'adresse inventée). small = la même en 500 px, pour la galerie */
export type Picture =
  | {status: "ok"; src: string; small?: string; w: number; h: number; page: string; author: string | null; licence: string}
  | {status: "placeholder"};
/** les thèmes de la promenade libre, les mêmes pour tous les genres */
export type Theme = "portrait" | "scene" | "lieu" | "objet";
/** une archive : ch = le chapitre (donc l'époque) auquel elle appartient */
export interface Archive { id: string; ch: string; theme: Theme; when: When; pic: Picture }

/** un extrait de 30 s : numéro du morceau chez Apple (le lien est redemandé à chaque fois) */
export interface Listen { apple: string; title: string; artist: string; /** absente quand elle n'est pas sûre (histoires courtes) */ year?: number; /** enregistré hors des années du chapitre : aucun extrait d'époque chez Apple */ late?: true }
/** Musique d'ambiance : un enregistrement libre, écrit par tools/musee/musique.mjs. year = un vrai enregistrement de l'époque (rouleau de piano compris ; to = entre deux années, si la date exacte n'est pas connue) ; wrote = une partition de l'époque, jouée depuis ; ni l'un ni l'autre = un morceau libre récent dans le même style. L'écran dit toujours lequel.
    lufs = son volume mesuré, pour que tous s'entendent pareil */
export interface Tune { src: string; title: string; by: string; year?: number; to?: number; wrote?: number; page: string; licence: string; lufs: number }
export interface Chapter {
  id: string; from: number; /** absent = jusqu'à aujourd'hui */ to?: number;
  /** à écouter dans le chapitre : un ou deux extraits ; trois, qui s'enchaînent, avec la norme 2 */ listen?: Listen[];
}

/** Le récit, bloc par bloc. pic = l'archive montrée à partir de là. */
export type Block =
  | {h: string}
  | {p: string; pic?: string}
  | {who: string; role: string; p: string; pic?: string}
  | {note: string; p: string; pic?: string}
  /** avant / après : deux archives du même endroit, côte à côte ; p = la légende commune */
  | {pair: [string, string]; p: string};
export interface ChapterText {
  /** « Années 1920 » : le repère court, partout dans le fil d'Ariane */ when: string;
  place: string; title: string;
  /** « Où sommes-nous ? » : une phrase */ here: string;
  /** norme 2 : la grande image qui ouvre le chapitre (une archive de ce chapitre) */ open?: string;
  story: Block[];
  /** « Ce qu'il faut retenir » : ce qui s'est passé, ce que ça change pour la suite */ keep: [string, string];
  /** norme 2 : « Comment on passe à la suite », le pont vers le chapitre suivant (absent au dernier) */ next?: string;
}

/** Questions. about = le chapitre qui donne la réponse ; proof (dans les textes) = le passage exact de ce chapitre : on n'interroge que sur ce qui a été raconté.
    choice, image : la 1re réponse est la bonne (l'écran mélange) · pick : la 1re archive est la bonne · order : la liste est dans le bon ordre */
export type Question =
  | {id: string; about: string; kind: "choice" | "order"}
  | {id: string; about: string; kind: "image"; pic: string}
  | {id: string; about: string; kind: "pick"; pics: [string, ...string[]]};
export interface QuestionText { ask: string; options?: string[]; /** vraie que la réponse soit bonne ou non */ why: string; proof: string }

export interface GenreText {
  /** la mise en contexte, avant de choisir comment visiter */ intro: string;
  /** « Ce que tu vas comprendre » */ learn: string[];
  chapters: Record<string, ChapterText>;
  /** norme 2 : toute l'histoire en résumé, proposée après le dernier chapitre : une étape par chapitre (pic = une archive de ce chapitre), et l'idée à garder */
  recap?: {lead: string; steps: {ch: string; title: string; pic: string; p: string}[]; end: string};
  archives: Record<string, {title: string; place: string; text: string}>;
  quiz: Record<string, QuestionText>;
}
export interface Genre {
  id: string;
  /** la norme du parcours. 2 (28/12/2026, essai sur la J-pop) : 450 à 650 mots par chapitre, grande image d'ouverture, pont vers la suite, trois extraits et trois musiques qui s'enchaînent, toutes les archives dans le récit, questions à quatre réponses. Absente = l'ancienne. */ std?: 2;
  /** dessin du cartel de secours (features/musee/motif.ts) */ motif: "eventail" | "ondes" | "grille";
  chapters: Chapter[]; archives: Archive[]; quiz: Question[];
  /** musique d'ambiance, par chapitre */ music?: Record<string, Tune[]>;
  text: Partial<Record<Lang, () => Promise<{default: GenreText}>>> & {fr: () => Promise<{default: GenreText}>};
}
/** Une histoire courte (« En bref ») : trois parties et une à trois images, pour un genre qui n'a pas de grand parcours. Le nom vient de l'Atlas (id). Écrites par tools/musee/courts.mjs, en français seulement. */
export interface Brief { id: string; zone: Zone; place: string; when: string; title: string; /** petite image, pour la liste */ small: string | null }
export interface BriefText { /** les trois parties : titre, premier paragraphe (`story`), suite (`more`) */ heads: string[]; story: string[]; more: string[]; /** deux ou trois repères : [quand, quoi] */ dates: [string, string][]; /** trois extraits qui s'enchaînent */ listen: Listen[]; keep: string; /** l'article (Wikipédia en anglais) qui sert de source */ wiki: string; pics: {text: string; pic: Picture}[] }
/** le coin du monde, pour trier le hall : Amériques, Europe, Afrique, Asie et Océanie */
export type Zone = "A" | "E" | "F" | "S";
/** début et fin d'un chapitre ; une seule année = jusqu'à aujourd'hui */
export type Span = [number, number?];
/** la carte du hall : légère, le genre entier n'est chargé qu'en entrant */
export interface Card {
  id: string; /** textes français, traduits dans i18n/dict/musee.ts */ name: string; promise: string;
  from: number; chapters: number; archives: number; /** durée du parcours lu ou écouté */ minutes: number; cover: Picture;
  zone: Zone; /** l'époque de chaque chapitre, dans l'ordre */ spans: Span[];
  /** son bac, si ce n'est pas le même identifiant ; null = ce genre n'a pas de bac, pas de bouton */ bac?: string | null;
  load: () => Promise<Genre>;
}
