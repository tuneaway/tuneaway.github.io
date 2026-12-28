/* SAMBA en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On croit connaître la samba : des plumes, des paillettes, une fois par an. Le reste de l'année, elle se joue autour d'une table, avec des bières et des plaintes. Voici comment la musique des plus pauvres est devenue celle de tout un pays.",
  learn: ["Chez qui la première samba est née", "Pourquoi une école de samba s'appelle une école", "Qui a mis des fruits sur sa tête", "Comment un laveur de voitures est devenu un trésor national", "Ce qui s'est passé quand on a interdit une statue du Christ"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On l'a interdite, puis on en a fait l'image du pays. Entre les deux, la samba n'a jamais cessé de se réunir en cercle, chez quelqu'un.",
    steps: [
      {ch: "ciata", title: "La cour de Tia Ciata", pic: "ciata", p: "Des anciens esclaves de Bahia s'installent à Rio. Chez Tia Ciata, cuisinière et prêtresse, on joue loin de la police. En 1917, Pelo Telefone devient le premier succès. Au salon, on danse poliment. Au fond de la cour, on frappe dans ses mains."},
      {ch: "estacio", title: "Une école sans professeur", pic: "pastorinhas", p: "En 1928, des jeunes de l'Estácio inventent un gros tambour et la première école de samba. Mangueira gagne le premier concours. Noel Rosa écrit la ville en deux cents chansons. Paulo da Portela exige la cravate, pour qu'on respecte ses musiciens."},
      {ch: "radio", title: "Une musique d'État", pic: "carmen", p: "Vargas veut une samba bien coiffée. Ary Barroso écrit Aquarela do Brasil. Carmen Miranda part à Hollywood, qui l'enferme sous un panier de fruits. À Bahia, Dorival Caymmi chante la mer, sans se presser."},
      {ch: "zicartola", title: "Les maîtres retrouvés", pic: "cartola", p: "Un journaliste reconnaît Cartola, laveur de voitures. Son restaurant réunit vieux sambistes et étudiants. Clementina de Jesus enregistre enfin les chants des esclaves. Nelson Cavaquinho joue avec deux doigts et chante la mort en souriant."},
      {ch: "voix", title: "Les femmes vendent", pic: "elza", p: "Clara Nunes dépasse les cent mille disques. Elza Soares, venue de la planète Faim, tient tête à tous. Dona Ivone Lara signe la samba d'une grande école. Dehors, les militaires gouvernent. Martinho da Vila chante des choses toutes simples."},
      {ch: "pagode", title: "Sous le tamarinier", pic: "beth", p: "Au Cacique de Ramos, on invente trois instruments et une façon de jouer assis. Sur l'avenue, Joãosinho Trinta fait défiler le luxe, puis des mendiants. En 1984, l'avenue reçoit ses gradins de béton, et la télévision s'installe."},
      {ch: "aujourdhui", title: "L'histoire défile", pic: "portela", p: "Le lundi, on chante au pied de la Pedra do Sal. En 2019, Mangueira gagne en racontant ceux que l'on avait oubliés. À Tokyo aussi, on défile."}
    ],
    end: "Retiens une chose : une école de samba n'a pas de professeur. Mais si tu l'écoutes bien, elle te fera un cours d'histoire."},
  quiz: {
    cour: {ask: "Pourquoi la police laissait-elle Tia Ciata tranquille ?", options: ["Elle aurait guéri un président", "Elle payait une amende", "Elle était policière", "Elle habitait hors de la ville"], why: "La tradition parle d'une blessure à la jambe.", proof: "La tradition raconte qu'elle a guéri la jambe d'un président."},
    ecole: {ask: "Pourquoi dit-on école de samba ?", options: ["Il y avait une école juste à côté", "On y passait un examen", "Le chef était instituteur", "C'est une erreur de traduction"], why: "Les musiciens de l'Estácio se disaient professeurs, eux aussi.", proof: "Comme il y a une école normale juste à côté, ils se disent professeurs, eux aussi."},
    fruits: {ask: "Quel métier Carmen Miranda a-t-elle appris ?", options: ["Chapelière", "Cuisinière", "Infirmière", "Danseuse"], why: "Elle dessinait elle-même ses turbans.", proof: "Apprentie chapelière, elle devient la voix la mieux payée du pays."},
    laveur: {ask: "Que faisait Cartola quand on l'a retrouvé ?", options: ["Il lavait des voitures", "Il vendait des journaux", "Il conduisait un tramway", "Il dirigeait une école"], why: "Beaucoup le croyaient mort.", proof: "Un journaliste entre dans un café et reconnaît le laveur de voitures."},
    planete: {ask: "Qui venait de la planète Faim ?", why: "C'était sa réponse à une moquerie d'Ary Barroso.", proof: "De la planète Faim, avait-elle répondu."},
    christ: {ask: "Qu'a fait l'école quand son Christ a été interdit ?", options: ["Elle l'a couvert de plastique noir", "Elle l'a brûlé", "Elle a renoncé au défilé", "Elle l'a peint en rose"], why: "C'est l'une des images les plus célèbres du carnaval.", proof: "L'école le sort quand même, couvert de plastique noir"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Pelo Telefone", "Deixa Falar", "Le Zicartola", "Le Sambodrome"], why: "1917, 1928, 1963, 1984.", proof: "on joue au pied de la Pedra do Sal, là où tout a commencé"}
  }
};
export default FR;
