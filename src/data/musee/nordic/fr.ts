/* POP NORDIQUE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Il fait nuit à quinze heures, la neige assourdit tout, et l'école de musique du quartier est presque gratuite. Donne de l'ennui et un clavier à des enfants suédois : trente ans plus tard, ils ont écrit la moitié de ta playlist.",
  learn: ["Pourquoi les Spotnicks jouaient en scaphandre", "Quel jour tout un pays a changé de côté de la route", "Quel autoradio en panne a lancé Ace of Base", "Qui se cache derrière cinquante tubes américains", "Pourquoi des avatars chantent à Londres chaque soir"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Prends une école de musique gratuite, un hiver très long et un peu de chagrin. Mélange, ajoute un rythme joyeux, et tu obtiens la moitié des refrains que tu connais.",
    steps: [
      {ch: "folkpark", title: "Danser quand il fait clair", pic: "taube", p: "Les ouvriers suédois achètent des parcs pour se réunir, puis pour danser. Evert Taube chante la mer. Alice Babs choque les pasteurs avec du swing. La vieille nyckelharpa vibre toute seule. Les communes ouvrent des écoles de musique presque gratuites."},
      {ch: "twist", title: "Changer de côté", pic: "hep", p: "The Spotnicks jouent en scaphandre. En 1967, le pays passe à droite en une nuit. Benny, Björn, Agnetha et Frida se croisent, sans se douter de rien. Un ancien instituteur, Stikkan, devine que ces quatre-là valent de l'or. Personne ne les connaît encore à l'étranger."},
      {ch: "abba", title: "Le refrain parfait", pic: "abba", p: "En 1974, ABBA gagne l'Eurovision en satin bleu. Des chansons tristes font danser le monde entier. Les couples se séparent, et chantent leur séparation. On travaille dans une cabane au bord de l'eau, puis dans un vieux cinéma transformé en studio. Fin 1982, le groupe s'arrête sans prévenir personne. La pause durera quarante ans."},
      {ch: "cheiron", title: "L'usine à tubes", pic: "roxette", p: "Une cassette voyage dans une valise, une autre se coince dans un autoradio. Denniz Pop et Max Martin inventent, dans un sous-sol, la pop américaine des années 1990. Marie Fredriksson chante, et l'Amérique téléphone à la radio. Baby One More Time était prévu pour un autre groupe."},
      {ch: "indie", title: "Des masques et des pirates", pic: "robyn", p: "The Knife cache ses visages, Robyn danse en pleurant. Des Suédois piratent la musique du monde, puis un autre Suédois invente Spotify. The Hives se déclarent meilleur groupe du monde. Un sifflement provisoire devient célèbre."},
      {ch: "aujourdhui", title: "Les absents", pic: "voyage", p: "Avicii mêle la guitare et la techno, puis s'épuise. Ludwig Göransson gagne des Oscars. À Londres, quatre silhouettes chantent à la place d'ABBA. Yung Lean invente un rap brumeux, Seinabo Sey et Icona Pop remplissent les festivals."}
    ],
    end: "Retiens une chose : quand un refrain te rend très heureux, écoute bien les paroles. Quelqu'un y pleure peut-être."},
  quiz: {
    espace: {ask: "En quoi les Spotnicks étaient-ils habillés ?", options: ["En cosmonautes", "En marins", "En Vikings", "En policiers"], why: "L'année où Gagarine est allé dans l'espace.", proof: "le groupe joue en combinaison spatiale"},
    cote: {ask: "Que s'est-il passé ce jour-là, dans cette rue ?", options: ["Toute la Suède change de côté de la route", "ABBA donne un concert gratuit", "La reine se marie", "Il n'y a plus d'essence"], why: "Le 3 septembre 1967, à cinq heures du matin.", proof: "le pays entier passe de la gauche à la droite de la route"},
    impot: {ask: "Pourquoi les costumes d'ABBA étaient-ils si voyants ?", options: ["Pour être déduits des impôts", "Pour être vus de l'espace", "Par superstition", "C'était l'uniforme de l'Eurovision"], why: "Il fallait prouver que l'on ne pouvait pas les porter dans la rue.", proof: "on ne peut déduire de ses impôts que les vêtements que l'on ne porterait jamais dans la rue"},
    radio: {ask: "Comment Denniz Pop découvre-t-il Ace of Base ?", options: ["Leur cassette reste coincée dans sa voiture", "À l'Eurovision", "Par une petite annonce", "Il était leur voisin"], why: "Il ne l'aimait pas. Il n'a pas eu le choix.", proof: "L'autoradio est cassé et refuse de rendre une cassette de démo qu'il n'aime pas."},
    max: {ask: "Qui a écrit une trentaine de numéros un américains ?", why: "Max Martin, ancien chanteur de hard rock.", proof: "Il a aujourd'hui une trentaine de numéros un américains."},
    siffle: {ask: "Pourquoi siffle-t-on dans la chanson de Peter Bjorn and John ?", options: ["Faute d'avoir trouvé un solo", "Pour appeler un chien", "Un pari perdu", "Le micro était cassé"], why: "C'était provisoire. Cela l'est toujours.", proof: "Ils ont sifflé en attendant."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les Spotnicks jouent en scaphandre", "ABBA gagne l'Eurovision", "The Sign conquiert l'Amérique", "Des avatars chantent à Londres"], why: "Toujours le même refrain, avec d'autres machines.", proof: "Depuis mai 2022, leurs doubles numériques chantent à Londres"}
  }
};
export default FR;
