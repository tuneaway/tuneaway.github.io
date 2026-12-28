/* FADO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On éteint les lampes, on demande le silence, et une personne chante, les yeux fermés, ce qu'elle a perdu. Le fado est né chez les prostituées et les marins. Une dictature s'en est servie, une révolution l'a boudé. Il chante toujours.",
  learn: ["Qui était la première vedette du fado, morte à 26 ans", "Pourquoi on tousse au lieu d'applaudir à Coimbra", "Quand il a fallu une carte pour avoir le droit de chanter", "Comment une marchande de fruits a conquis Paris", "Quelle chanson a donné le signal d'une révolution"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le fado est une musique de port. Elle parle de ceux qui partent, de ceux qui restent, et de la petite douleur assez douce qui relie les deux.",
    steps: [
      {ch: "severa", title: "La fille de la taverne", pic: "ruelle", p: "Vers 1840, on chante dans les tavernes de Lisbonne le destin, la mer et l'amour. Maria Severa, morte à 26 ans, en devient la première légende. Un mot revient toujours : saudade. Personne ne lui demande un contrat."},
      {ch: "guitare", title: "Douze cordes et une cape noire", pic: "guitares", p: "La guitare portugaise répond à la voix. À Lisbonne, le fado appartient à tout le monde. À Coimbra, il appartient aux étudiants, qui chantent la nuit sous les fenêtres. On chante contre la montre : un disque dure trois minutes."},
      {ch: "dictature", title: "Une carte pour chanter", pic: "marceneiro", p: "Salazar gouverne et fait relire les chansons. Il faut une carte pour monter sur scène. Le fado se réfugie dans des maisons où Alfredo Marceneiro fait éteindre les lampes. On écoute sans parler, et l'on ne commande pas à boire pendant le chant."},
      {ch: "amalia", title: "La marchande de fruits", pic: "amalia", p: "Amália Rodrigues, née très pauvre, se place devant les guitaristes et fait connaître le fado au monde entier. Avec Alain Oulman, elle chante les grands poètes. Certains lui reprochent de quitter la tradition. Elle répond en chantant mieux."},
      {ch: "oeillets", title: "Des œillets dans les fusils", pic: "carmo", p: "Le 25 avril 1974, une chanson de José Afonso annonce la fin de la dictature. On reproche au fado d'avoir endormi le peuple. Carlos do Carmo le réconcilie avec la ville. Carlos Paredes fait parler la guitare toute seule."},
      {ch: "nouvelles", title: "Le deuil et la relève", pic: "mariza", p: "À la mort d'Amália, en 1999, le pays s'arrête trois jours. Mariza, Camané et Ana Moura prennent la suite, chacun avec sa façon de faire silence. Madredeus et le cinéma avaient préparé le terrain."},
      {ch: "aujourdhui", title: "Silence, on chante", pic: "carminho", p: "En 2011, le fado entre au patrimoine de l'humanité. Carminho, Gisela João et Sara Correia le portent. Les loyers montent, et les chansons en parlent."}
    ],
    end: "Retiens une chose : on peut chanter ce qui manque sans être malheureux. Les Portugais ont même un mot pour cela."},
  quiz: {
    mot: {ask: "Que veut dire saudade ?", options: ["Le manque de ce que l'on a aimé", "La colère", "La fête du village", "Le vent du large"], why: "Un mélange de tristesse et de douceur.", proof: "C'est le manque de quelqu'un ou de quelque chose que l'on a aimé"},
    guitare: {ask: "Combien de cordes a la guitare portugaise ?", options: ["Douze", "Six", "Quatre", "Dix-huit"], why: "Elles vont par paires.", proof: "Elle a un corps rond et douze cordes de métal, par paires."},
    carte: {ask: "Que fallait-il pour chanter sous la dictature ?", options: ["Une carte et des paroles autorisées", "Un diplôme de musique", "Un uniforme", "L'accord de l'église"], why: "La censure rayait ce qui la gênait.", proof: "Pour chanter le fado, il faut désormais une carte professionnelle."},
    fruits: {ask: "Que vendait la jeune Amália sur les quais ?", options: ["Des fruits", "Du poisson", "Des journaux", "Des fleurs"], why: "Les passants s'arrêtaient pour l'entendre.", proof: "vend des fruits sur les quais d'Alcântara"},
    signal: {ask: "Qu'est-ce qui a lancé la révolution de 1974 ?", options: ["Une chanson à la radio", "Un coup de canon", "Un match de football", "Un discours"], why: "C'était Grândola, Vila Morena, de José Afonso.", proof: "Une radio passe une chanson interdite."},
    mouraria: {ask: "Qui a grandi dans la taverne de ses parents, à la Mouraria ?", why: "Mariza y chantait debout sur une chaise.", proof: "Ses parents tiennent une taverne dans le quartier de la Severa."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Mort de Maria Severa", "Amália à l'Olympia", "La révolution des Œillets", "Le fado à l'UNESCO"], why: "1846, 1956, 1974, 2011.", proof: "l'UNESCO inscrit le fado au patrimoine de l'humanité"}
  }
};
export default FR;
