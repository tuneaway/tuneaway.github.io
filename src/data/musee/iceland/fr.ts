/* ISLANDE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Moins de quatre cent mille habitants, plus de volcans que de cinémas, et cette impression que chacun a un groupe, ou un cousin dans un groupe. Longtemps, il n'y a eu ici ni orgue ni violon. Seulement des voix, du vent et de très longues histoires.",
  learn: ["Comment chanter pendant six mois de nuit", "Pourquoi il n'y avait pas de télévision le jeudi", "Quel groupe est né le même jour qu'un bébé", "Dans quelle langue chante Sigur Rós", "Qui a écrit la musique du Joker"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Pendant mille ans, on a chanté ici sans instrument, à la lampe, pour que l'hiver passe. Quand les guitares sont enfin arrivées, les histoires étaient déjà prêtes.",
    steps: [
      {ch: "sagas", title: "La longue veillée", pic: "snorri", p: "Les Islandais écrivent leurs dieux sur des peaux de veau. Dans les fermes, on chante des rímur sans accompagnement. Jón Leifs enregistre les anciens et rêve d'une musique de volcan. Le langspil n'a qu'une corde ou deux. L'Église n'aime pas la danse."},
      {ch: "base", title: "La radio des soldats", pic: "heimaey", p: "Une base américaine diffuse du rock à Keflavík. Hljómar devient le groupe du pays. La télévision s'arrête le jeudi. En 1973, on arrose un volcan pour sauver un port. Le chanteur Megas moque les héros des sagas. En 1977, une petite Björk sort son premier disque."},
      {ch: "punk", title: "Du mauvais goût", pic: "sugarcubes", p: "En 1980, une femme devient présidente. Bubbi Morthens chante l'usine. Des punks fondent un groupe pour rire, The Sugarcubes. Reagan et Gorbatchev se rencontrent à Reykjavík, et une carte postale de ce jour-là paie leur premier disque. La plaisanterie fait le tour du monde. Les poètes, les punks et les pêcheurs se retrouvent dans la même librairie."},
      {ch: "bjork", title: "Paysages d'urgence", pic: "bjork", p: "Björk mêle violons et machines. Sigur Rós invente une langue et joue de la guitare à l'archet. Un hangar d'avions devient un festival. À Cannes, elle reçoit un prix et jure d'arrêter le cinéma."},
      {ch: "brume", title: "À la maison", pic: "sigur", p: "Sigur Rós joue gratuitement tout autour de l'île. Ólafur Arnalds quitte sa batterie pour le piano. Les banques tombent, un volcan arrête les avions. Jóhann Jóhannsson compose un adieu pour un ordinateur. Emilíana Torrini est première en Allemagne."},
      {ch: "aujourdhui", title: "Des cordes pour le Joker", pic: "hildur", p: "Hildur Guðnadóttir gagne un Oscar avec son violoncelle. Hatari dérange l'Eurovision, Daði la fait danser. Laufey ramène les adolescents vers le jazz. Of Monsters and Men crient en chœur, Víkingur Ólafsson joue Bach. À Noël, on offre toujours des livres."}
    ],
    end: "Retiens une chose : dans un très petit pays, on ne peut pas attendre qu'un autre le fasse. Alors on le fait."},
  quiz: {
    veillee: {ask: "Qu'est-ce que les rímur ?", options: ["De longs poèmes chantés sans accompagnement", "Des danses de mariage", "Des prières en latin", "Des tambours de guerre"], why: "On les chantait pendant les veillées, en travaillant la laine.", proof: "de longs poèmes sur quelques notes, sans accompagnement"},
    jeudi: {ask: "Que se passait-il le jeudi en Islande ?", options: ["Pas de télévision", "Pas d'école", "Pas de poisson", "Pas de voitures"], why: "Pour que les gens se voient. Et rien en juillet non plus.", proof: "Elle s'arrête le jeudi, pour que les gens se voient"},
    carte: {ask: "Qu'est-ce qui a payé le premier disque des Sugarcubes ?", options: ["Une carte postale du sommet Reagan-Gorbatchev", "Un prix de la loterie", "La vente d'un bateau", "Une subvention américaine"], why: "Une carte postale imprimée pour rire.", proof: "Elle se vend si bien qu'elle finance le premier disque."},
    mots: {ask: "Que chante souvent Jónsi, de Sigur Rós ?", options: ["Des mots inventés", "Des recettes", "Des poèmes anglais", "Des noms de volcans"], why: "Le vonlenska, une langue d'espoir sans dictionnaire.", proof: "Souvent, il invente les mots : le vonlenska"},
    conserverie: {ask: "Que s'est-il passé dans cette usine en 2006 ?", options: ["Un concert gratuit de Sigur Rós", "Le tournage du Joker", "Une éruption", "La naissance de Björk"], why: "Dans une ancienne conserverie de harengs, au bout d'une piste.", proof: "une conserverie de harengs abandonnée depuis cinquante ans"},
    joker: {ask: "Qui a composé la musique du Joker ?", why: "Hildur Guðnadóttir, au violoncelle.", proof: "Joker lui vaut l'Oscar"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Snorri écrit sur les dieux", "The Sugarcubes sortent Birthday", "Sigur Rós joue gratuitement dans toute l'île", "Daði Freyr devait gagner l'Eurovision"], why: "Huit siècles de veillées.", proof: "allait gagner en 2020. L'Eurovision est annulée."}
  }
};
export default FR;
