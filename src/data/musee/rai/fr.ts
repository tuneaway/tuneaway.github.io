/* RAÏ en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Raï, en arabe, veut dire avis, opinion. Pendant un siècle, des gens que l'on faisait taire ont chanté le leur : le vin, le désir, l'exil, l'ennui. Certains l'ont payé de leur vie. Tout a commencé dans un port d'Algérie.",
  learn: ["Pourquoi une chanteuse s'appelait Remettez", "Qui a remplacé la flûte par la trompette", "Comment une cassette voyage sans la radio", "Ce que des hommes armés reprochaient à des chansons d'amour", "Comment une petite boutique est revenue sur tous les téléphones"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Raï veut dire mon avis. Des femmes que l'on méprisait ont commencé par le donner tout haut, et un pays entier a fini par faire de même.",
    steps: [
      {ch: "oran", title: "Les femmes de la nuit", pic: "derbouka", p: "Autour d'Oran, les cheikhates chantent ce que l'on ne doit pas dire. Cheikha Rimitti, orpheline et ouvrière, met la faim, l'alcool et le désir en chansons. On lance ya raï quand les mots manquent."},
      {ch: "wahrani", title: "La déchirure", pic: "independance", p: "En 1954, une chanson de Rimitti fait scandale et la guerre commence. Ahmed Wahby chante Oran avec des violons. Bellemou remplace la flûte par une trompette. Le nouvel État préfère une musique plus sage. La radio oublie Rimitti, mais pas les mariages."},
      {ch: "cheb", title: "Les cassettes", pic: "khaled80", p: "Khaled et Chaba Fadela se disent cheb, jeune. Les radios les refusent, les taxis les adoptent. À Tlemcen, Rachid Baba Ahmed invente le son moderne du raï. On enregistre un album en un après-midi. Un couple chante enfin l'amour à deux voix."},
      {ch: "bobigny", title: "Sortir au grand jour", pic: "mami", p: "En 1985 et 1986, Oran et Bobigny font monter le raï sur scène. En 1992, Didi fait danser le monde entier, en arabe. Hasni et Zahouania scandalisent les familles et vendent partout. On vient en famille, avec des drapeaux."},
      {ch: "nuit", title: "Le rossignol", pic: "chars", p: "La guerre civile vise aussi les artistes. Cheb Hasni est tué à 26 ans, Rachid Baba Ahmed quelques mois plus tard. À Paris, Khaled chante Aïcha. Dans les garages, on danse à voix basse."},
      {ch: "soleils", title: "Un soir à Bercy", pic: "bercy", p: "En 1998, Khaled, Taha et Faudel remplissent Bercy. Sting invite Cheb Mami. Rimitti remet les chebs à leur place, puis s'en va. Rachid Taha reprend Charles Trenet et les Clash en arabe."},
      {ch: "aujourdhui", title: "L'avis de tout un pays", pic: "vitrine", p: "En 2019, la foule chante la liberté. DJ Snake rend célèbre une vieille boutique d'Oran. En 2022, le raï entre au patrimoine de l'humanité. Sofiane Saidi et Acid Arab gardent les vieux claviers allumés. La fête continue, des deux côtés de la mer."}
    ],
    end: "Retiens une chose : une chanson que l'on écoute en cachette travaille plus longtemps que les autres."},
  quiz: {
    mot: {ask: "Que veut dire le mot raï ?", options: ["Avis, opinion", "Soleil", "Danse", "Rivière"], why: "Les chanteuses criaient ya raï entre deux couplets.", proof: "Mon avis, mon choix, mon malheur."},
    remettez: {ask: "D'où vient le nom de Cheikha Rimitti ?", options: ["D'une tournée au bar", "De son village", "De son mari", "D'une chanson d'amour"], why: "Elle répétait en français : remettez !", proof: "elle veut offrir une tournée et répète en français : remettez, remettez !"},
    trompette: {ask: "Que joue Bellemou à la trompette ?", options: ["Ce que jouait la flûte de roseau", "Du jazz américain", "L'hymne national", "Des airs d'opéra"], why: "Il a fait entrer le raï en ville.", proof: "jouer à la trompette ce que jouait la flûte de roseau"},
    studio: {ask: "Pourquoi le raï passait-il par ces objets ?", options: ["La radio ne le diffusait pas", "Ils étaient gratuits", "Les disques étaient interdits", "Pour les envoyer en Amérique"], why: "Taxis et marchés faisaient le reste.", proof: "Ni la radio ni la télévision ne passent cette musique. Les cassettes s'en chargent."},
    aicha: {ask: "Qui a écrit Aïcha pour Khaled ?", options: ["Jean-Jacques Goldman", "Sting", "Rachid Taha", "Charles Trenet"], why: "Khaled la lui a demandée sur un plateau de télévision.", proof: "Khaled demande une chanson à Jean-Jacques Goldman"},
    bercy: {ask: "Qui a chanté Douce France en arabe et en guitares ?", why: "C'était avec son groupe Carte de séjour.", proof: "reprend Douce France, de Charles Trenet, en arabe et en guitares"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Charrag Gatta", "Le festival de Bobigny", "Le concert de Bercy", "Le raï à l'UNESCO"], why: "1954, 1986, 1998, 2022.", proof: "En décembre 2022, l'UNESCO inscrit le raï"}
  }
};
export default FR;
