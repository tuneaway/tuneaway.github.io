/* ITALIE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "L'Italie ne chante pas pour faire joli. Elle chante pour inaugurer un funiculaire, pour enterrer un poète, pour effrayer les spectateurs d'un film d'horreur et pour faire danser les robots. Avec les mains, toujours.",
  learn: ["Quelle chanson a été écrite pour un funiculaire", "Pourquoi Modugno a ouvert les bras", "Qui siffle vraiment dans les westerns", "Quelle chanson à succès ne veut rien dire du tout", "Comment un Italien a inventé la musique des clubs"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "L'Italie chante depuis toujours comme on parle à sa fenêtre. Tout l'immeuble entend, et tout l'immeuble donne son avis.",
    steps: [
      {ch: "naples", title: "La baie qui chante", pic: "caruso", p: "À Naples, on écrit une chanson pour vendre un funiculaire. Enrico Caruso est le premier roi du disque. Des millions d'émigrés emportent ces airs en Amérique, avec une photo et un peu de terre. Mussolini interdit les mots étrangers, et le jazz change de nom."},
      {ch: "sanremo", title: "Les bras ouverts", pic: "modugno", p: "Après la guerre naît le festival de Sanremo. En 1958, Domenico Modugno ouvre les bras et s'envole. À Naples, Renato Carosone fait rire et danser avec du jazz. Le parolier de Volare avait regardé un tableau de Chagall. Totò, l'acteur comique, écrit une chanson déchirante."},
      {ch: "cinema", title: "Le sifflement", pic: "morricone", p: "Ennio Morricone réinvente la musique de film avec un fouet et un sifflet. Mina et Adriano Celentano font danser le pays. En 1967, la mort de Luigi Tenco brise la fête. Celentano chante la rue de son enfance, recouverte de béton."},
      {ch: "cantautori", title: "Les poètes et les loups", pic: "dalla", p: "Fabrizio De André, Francesco Guccini et Lucio Dalla chantent les perdants et les villes. Lucio Battisti disparaît exprès. Dehors, le pays vit des années de bombes. Paolo Conte et Franco Battiato n'en font qu'à leur tête. On les appelle les cantautori, les auteurs qui chantent."},
      {ch: "disco", title: "Le cœur des machines", pic: "moroder", p: "Giorgio Moroder remplace l'orchestre par une machine. L'italo disco fait danser l'Europe avec des voix empruntées. Raffaella Carrà, Pino Daniele et Vasco Rossi remplissent les places. Une chanson nommée Gloria reste des mois au classement américain."},
      {ch: "aujourdhui", title: "Taisez-vous, et bravo", pic: "maneskin", p: "Les dialectes reviennent, Laura Pausini conquiert l'Amérique latine, et Morricone reçoit enfin son Oscar. En 2021, quatre jeunes Romains, Måneskin, gagnent l'Eurovision avec du rock. Un ténor aveugle, Andrea Bocelli, fait pleurer les mariages. Mahmood glisse un peu d'arabe à Sanremo. On chante toujours Volare debout, tous ensemble, jusqu'à la dernière note."}
    ],
    end: "Retiens une chose : une mélodie que l'on peut siffler en descendant l'escalier survivra à presque tout, même à un volcan."},
  quiz: {
    funiculaire: {ask: "Pourquoi Funiculì funiculà a-t-elle été écrite ?", options: ["Pour vanter un funiculaire", "Pour un mariage royal", "Pour une équipe de football", "Pour vendre des glaces"], why: "Les Napolitains avaient peur de monter sur le Vésuve.", proof: "Un journaliste et un compositeur écrivent une chanson pour les convaincre"},
    bras: {ask: "Qui a ouvert les bras et changé la chanson italienne ?", why: "Domenico Modugno, en chantant qu'il volait.", proof: "Au refrain, il ouvre les bras, comme s'il allait s'envoler."},
    siffle: {ask: "Qui siffle dans les westerns de Morricone ?", options: ["Alessandro Alessandroni", "Clint Eastwood", "Sergio Leone", "Adriano Celentano"], why: "Il joue aussi la guitare sur les mêmes disques.", proof: "Le sifflement est d'Alessandro Alessandroni"},
    sens: {ask: "Que raconte Prisencolinensinainciusol ?", options: ["Rien : l'anglais est inventé", "Une histoire de cow-boys", "Un voyage à New York", "Une recette de cuisine"], why: "Celentano voulait montrer que tout ce qui sonne américain plaît.", proof: "un morceau dans un anglais entièrement inventé"},
    futur: {ask: "Avec quoi Moroder fabrique-t-il I Feel Love ?", options: ["Une seule machine et une voix", "Un orchestre de cent musiciens", "Des casseroles", "Un orgue d'église"], why: "Et un battement réglé au millimètre.", proof: "Il enlève l'orchestre et met une seule machine"},
    lune: {ask: "Que veut dire Måneskin en danois ?", options: ["Clair de lune", "Peau de loup", "Silence", "Quatre amis"], why: "La bassiste est à moitié danoise.", proof: "Le nom veut dire clair de lune en danois."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Caruso enregistre à Milan", "Modugno chante Volare", "Goblin compose pour Argento", "Måneskin gagne l'Eurovision"], why: "Une voix, deux bras, une boîte à musique et du cuir.", proof: "En mai, l'Eurovision. Trente et un ans que l'Italie attendait."}
  }
};
export default FR;
