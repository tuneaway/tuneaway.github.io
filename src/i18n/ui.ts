/* Dictionnaire de l'interface : texte français → [English, Español, Deutsch, Italiano, 日本語].
   Chargé seulement quand la langue n'est pas le français (fichier à part, téléchargé à la demande).
   Un fichier par grand écran dans dict/. Complétude vérifiée par tests/i18n.test.ts. */
import type {Dict} from "./i18n";
import {GENERAL} from "./dict/general";
import {PLATINE} from "./dict/platine";
import {COMMUNITY} from "./dict/community";
import {COLLECTION} from "./dict/collection";
import {SHOP} from "./dict/shop"; import {ONBOARDING} from "./dict/onboarding";
import {ACCOUNT} from "./dict/account";
import {PUBLIC} from "./dict/public";
import {LEGAL} from "./dict/legal";
import {DISCOGS} from "./dict/discogs";
import {QUIZ} from "./dict/quiz";
import {LOGO} from "./dict/logo";
import {MUSEE} from "./dict/musee";
import {RECAP} from "./dict/recap";
import {RADIO} from "./dict/radio";
import {TASTES} from "./dict/tastes";
import {QUESTIONS} from "./dict/questions";
import {MELANGE} from "./dict/melange";
import {TEMPS} from "./dict/temps";
import {ETAGERE} from "./dict/etagere";
import {SORTIES} from "./dict/sorties";
import {SEARCH} from "./dict/search";
import {SETTINGS} from "./dict/settings";
import {PASSPORT} from "./dict/passport";
export const PARTS: Record<string, Dict> = {GENERAL, PLATINE, COMMUNITY, COLLECTION, SHOP, ONBOARDING, ACCOUNT, PUBLIC, DISCOGS, LEGAL, QUIZ, RECAP, RADIO, TASTES, QUESTIONS, LOGO, MUSEE, MELANGE, TEMPS, ETAGERE, SORTIES, SEARCH, SETTINGS, PASSPORT};
export const UI: Dict = Object.assign({}, GENERAL, PLATINE, COMMUNITY, COLLECTION, SHOP, ONBOARDING, ACCOUNT, PUBLIC, DISCOGS, LEGAL, QUIZ, RECAP, RADIO, TASTES, QUESTIONS, LOGO, MUSEE, MELANGE, TEMPS, ETAGERE, SORTIES, SEARCH, SETTINGS, PASSPORT);
