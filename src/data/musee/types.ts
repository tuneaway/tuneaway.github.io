/* =====================================================================
   MUSÉE : la forme d'un genre. L'écran (features/musee) ne connaît que ces types : ajouter un genre ne touche jamais à l'interface.
   Un genre = un dossier :
     archives.ts   écrit par tools/musee/images.mjs (images vérifiées sur Wikimedia Commons), jamais à la main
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
export interface Listen { apple: string; title: string; artist: string; year: number }
export interface Chapter {
  id: string; from: number; /** absent = jusqu'à aujourd'hui */ to?: number;
  /** à écouter dans le chapitre : un ou deux extraits */ listen?: Listen[];
  /** la voix enregistrée du chapitre (MP3), si elle existe un jour ; sinon la voix du téléphone lit le texte */
  audioSrc?: Partial<Record<Lang, string>>;
}

/** Le récit, bloc par bloc. pic = l'archive montrée à partir de là (dans le livre comme dans l'audioguide). */
export type Block =
  | {h: string}
  | {p: string; pic?: string}
  | {who: string; role: string; p: string; pic?: string}
  | {note: string; p: string; pic?: string};
export interface ChapterText {
  /** « Années 1920 » : le repère court, partout dans le fil d'Ariane */ when: string;
  place: string; title: string;
  /** « Où sommes-nous ? » : une phrase */ here: string;
  story: Block[];
  /** « Ce qu'il faut retenir » : ce qui s'est passé, ce que ça change pour la suite */ keep: [string, string];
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
  archives: Record<string, {title: string; place: string; text: string}>;
  quiz: Record<string, QuestionText>;
  /** mots que la voix dirait mal : écrit → à dire */ say?: Record<string, string>;
}
export interface Genre {
  id: string;
  /** dessin du cartel de secours (features/musee/motif.ts) */ motif: "eventail" | "ondes" | "grille";
  chapters: Chapter[]; archives: Archive[]; quiz: Question[];
  text: Partial<Record<Lang, () => Promise<{default: GenreText}>>> & {fr: () => Promise<{default: GenreText}>};
}
/** la carte du hall : légère, le genre entier n'est chargé qu'en entrant */
export interface Card {
  id: string; /** textes français, traduits dans i18n/dict/musee.ts */ name: string; promise: string;
  from: number; chapters: number; archives: number; /** durée du parcours lu ou écouté */ minutes: number; cover: Picture;
  load: () => Promise<Genre>;
}
