/* QUELLE VERSION A-T-ON SOUS LES YEUX ? Le vrai site n'affiche rien ; /next/ et l'atelier (VF) portent une étiquette à côté de la marque, qui ramène au vrai site.
   (31/12 : trois adresses se ressemblent trait pour trait, on ne savait plus laquelle on essayait.) */
import {link} from "../core/dom";
import {t as T} from "../i18n/i18n";
export const MAIN = "https://tuneaway.github.io";
/** vraie sur une version d'essai ; __VF est posé par isolate.js */
export const isTrial = (path = location.pathname, vf = !!(globalThis as {__VF?: boolean}).__VF) => vf || /\/next\//.test(path);
export function trialTag(): HTMLElement | null { if (!isTrial()) return null; const a = link("trial", T("Essai"), MAIN); a.removeAttribute("target"); return a; }
