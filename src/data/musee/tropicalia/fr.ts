/* TROPICÁLIA & SAMBA-FUNK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Au Brésil, en 1967, il fallait choisir son camp : la guitare en bois des vrais Brésiliens, ou la guitare électrique des étrangers. Quelques jeunes ont répondu qu'ils prenaient tout. Cela leur a coûté la prison, et cela a changé la musique du pays.",
  learn: ["Pourquoi des Brésiliens ont défilé contre la guitare électrique", "Ce que manger son ennemi vient faire là-dedans", "Pourquoi deux chanteurs ont été arrêtés après Noël", "Qui a fait chanter les robots et les crabes", "Comment un prisonnier est devenu ministre"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    guitare: {ask: "Contre quoi des musiciens ont-ils défilé à São Paulo, en 1967 ?", options: ["La guitare électrique", "Le prix du café", "La samba", "Le football"], why: "Pour eux, elle représentait l'invasion américaine. Les tropicalistes ont pris la guitare quand même.", proof: "Elles protestent contre la guitare électrique."},
    cymbale: {ask: "Avec quoi ce groupe a-t-il imité une cymbale ?", options: ["Une bombe d'insecticide", "Un couvercle", "Un vélo", "Une machine à écrire"], why: "Faute de matériel, ils bricolaient tout. Même leurs guitares.", proof: "Ils ont utilisé une bombe d'insecticide pour imiter un son de cymbale."},
    terre: {ask: "Qu'est-ce qui inspire à Caetano la chanson Terra, en prison ?", options: ["Une photo de la Terre vue de l'espace", "Un jardin", "Un tremblement de terre", "Une carte au mur"], why: "Il découvre dans un magazine les premières images prises depuis l'espace.", proof: "Caetano voit dans un magazine les premières photos de la Terre prises depuis l'espace"},
    secte: {ask: "Qui a enregistré deux disques pour une secte aux soucoupes volantes ?", why: "Tim Maia a ensuite voulu les faire oublier. Raté : on se les arrache.", proof: "il entre dans une secte qui attend des soucoupes volantes"},
    barbele: {ask: "Pourquoi David Byrne achète-t-il un disque de Tom Zé ?", options: ["À cause de la pochette", "On le lui a conseillé", "Il passait à la radio", "Il était gratuit"], why: "Un fil barbelé sur la pochette. Et une deuxième carrière pour Tom Zé.", proof: "Il achète Estudando o Samba, à cause de la pochette, un fil barbelé."},
    crabe: {ask: "Quel animal est l'emblème de Chico Science ?", options: ["Le crabe", "Le perroquet", "Le jaguar", "Le serpent"], why: "Il vit dans la boue de la mangrove, au bord de Recife.", proof: "Son manifeste parle de crabes avec un cerveau."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Gil et Caetano sont arrêtés", "África Brasil, de Jorge Ben", "Da Lama ao Caos, de Chico Science", "Gil devient ministre"], why: "De la prison au ministère, trente-quatre ans.", proof: "Trente-quatre ans après sa cellule, Gilberto Gil, avec ses dreadlocks et son costume, devient ministre"}
  }
};
export default FR;
