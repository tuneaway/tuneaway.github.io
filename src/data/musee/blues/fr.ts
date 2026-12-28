/* BLUES en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le blues naît dans le sud des États-Unis, chez des gens qui ont tout perdu sauf leur voix. Trois accords, une guitare, une plainte qui fait du bien. Voici comment cette petite musique de campagne a donné naissance au rock, à la soul et à bien d'autres.",
  learn: ["Pourquoi le blues tient en douze mesures", "Ce qu'il y a de vrai dans l'histoire du diable au carrefour", "Comment l'électricité a tout changé à Chicago", "Pourquoi des Anglais ont dû le rappeler à l'Amérique", "Où il se joue encore aujourd'hui"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le blues est né chez des gens qui n'avaient presque rien. Avec trois accords, il a donné sa forme à une grande partie de la musique d'aujourd'hui.",
    steps: [
      {ch: "racines", title: "Un couteau sur des cordes", pic: "handy", p: "En 1903, W. C. Handy entend un inconnu faire glisser un couteau sur sa guitare. Le blues vient des champs et des églises. En 1920, Mamie Smith en grave le premier grand succès, et les maisons de disques découvrent un public oublié."},
      {ch: "carrefour", title: "Le samedi soir", pic: "johnson", p: "La crise ruine les studios, mais on joue encore dans les juke joints. Robert Johnson enregistre vingt-neuf chansons en deux fois et meurt inconnu. John et Alan Lomax sauvent des voix, comme celle de Lead Belly, avec une machine dans leur voiture. On inventera plus tard une histoire de diable, à minuit."},
      {ch: "chicago", title: "Le blues se branche", pic: "muddy", p: "Des millions de familles partent vers le Nord. Muddy Waters quitte sa plantation pour Chicago, achète une guitare électrique et s'entoure d'un vrai groupe. Le modèle du rock est prêt."},
      {ch: "europe", title: "Sauvé par des Anglais", pic: "stones", p: "Aux États-Unis, le blues passe de mode. En Angleterre, de futurs Rolling Stones l'apprennent par cœur. Des passionnés retrouvent des chanteurs disparus, comme Mississippi John Hurt, et leur offrent une seconde carrière."},
      {ch: "rois", title: "Trois King", pic: "bbking", p: "B.B., Albert et Freddie King montrent qu'une seule note bien placée peut suffire. Les groupes de rock deviennent riches avec leurs idées. Le blues, lui, retourne dans les bars."},
      {ch: "renouveau", title: "La flamme rallumée", pic: "srv", p: "Au début des années 1980, Stevie Ray Vaughan ramène les jeunes au blues. Bonnie Raitt, John Lee Hooker et Buddy Guy sont enfin récompensés. Le coffret de Robert Johnson dépasse le million d'exemplaires."},
      {ch: "aujourdhui", title: "Retour à Clarksdale", pic: "kingfish", p: "Les Black Keys commencent dans une cave, Gary Clark Jr. joue à la Maison-Blanche, et Kingfish grandit dans la ville de Muddy Waters. En 2025, le film Sinners fait entendre le blues à des millions de spectateurs."}
    ],
    end: "Retiens une chose : le blues ne chante pas la tristesse pour rendre triste. Il la chante à plusieurs, pour qu'elle pèse moins lourd."},
  quiz: {
    mesures: {ask: "Comment est construit un couplet de blues ?", options: ["Une phrase, la même, puis une réponse", "Quatre phrases différentes", "Un seul mot répété", "Un dialogue entre deux chanteurs"], why: "Douze mesures et trois accords suffisent. Cette forme sert encore tous les jours.", proof: "On chante une phrase, on la répète, puis on y répond."},
    diable: {ask: "Combien de chansons Robert Johnson a-t-il laissées ?", options: ["Vingt-neuf", "Deux", "Une centaine", "Trois cents"], why: "Deux passages en studio, et c'est tout. Elles ont pourtant marqué tous les guitaristes de rock.", proof: "Il laisse vingt-neuf chansons."},
    ampli: {ask: "Pourquoi Muddy Waters passe-t-il à la guitare électrique ?", options: ["Pour qu'on l'entende dans les clubs", "Pour jouer du jazz", "Parce qu'elle coûte moins cher", "Pour imiter Elvis Presley"], why: "À Chicago, tout est plus bruyant qu'à la campagne. L'électricité change le son du blues pour toujours.", proof: "personne ne pouvait entendre une guitare sans ampli"},
    avalon: {ask: "Qui a été retrouvé grâce au nom de son village dans une de ses chansons ?", why: "Avalon, dans le Mississippi : il suffisait de regarder une carte.", proof: "Dans une chanson, il cite son village, Avalon."},
    gaucher: {ask: "Comment Albert King, gaucher, a-t-il appris la guitare ?", options: ["En la retournant", "Avec un couteau", "En jouant du piano", "Dans une école de Memphis"], why: "Les cordes sont à l'envers, et son jeu ne ressemble à aucun autre.", proof: "Gaucher, il a appris seul en retournant la guitare."},
    bowie: {ask: "Sur quelle chanson de David Bowie entend-on Stevie Ray Vaughan ?", options: ["Let's Dance", "Heroes", "Space Oddity", "Starman"], why: "Bowie l'avait entendu un an plus tôt, au festival de Montreux.", proof: "À la radio, David Bowie chante Let's Dance."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["W. C. Handy à la gare de Tutwiler", "Crazy Blues", "Muddy Waters achète une guitare électrique", "Kingfish reçoit un Grammy"], why: "De 1903 à 2022 : un quai de gare, un disque, une prise de courant, un prix.", proof: "En 2022, il reçoit un Grammy"}
  }
};
export default FR;
