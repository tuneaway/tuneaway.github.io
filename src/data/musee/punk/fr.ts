/* PUNK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le punk a duré deux ans, disent les anciens. C'est faux : il recommence chaque fois que quelqu'un qui ne sait pas jouer monte quand même sur une scène. Suis-le depuis une usine de Detroit jusqu'à une bibliothèque de Los Angeles.",
  learn: ["Quel club devait passer de la country", "Combien a coûté le premier album des Ramones", "Pourquoi des épingles à nourrice", "Ce que Fugazi refusait de vendre plus de cinq dollars", "Comment trois femmes masquées ont fini en prison"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le punk n'a duré que quelques mois dans les journaux. Mais son idée, commencer sans attendre la permission, n'a jamais disparu.",
    steps: [
      {ch: "avant", title: "Trop tôt", pic: "iggy", p: "À Detroit, Iggy Pop et les Stooges jouent comme des machines, sans aucun succès. À New York, le Velvet Underground et les New York Dolls préparent le terrain. Le rock des stades, lui, s'éloigne des gens. Personne ne les écoute, ou presque."},
      {ch: "newyork", title: "Un bar et des poètes", pic: "ramones", p: "Au CBGB, un club qui devait passer de la country, les Ramones jouent des chansons de deux minutes. Patti Smith y apporte la poésie, Richard Hell les vêtements troués. Rien ne se ressemble, et c'est le but."},
      {ch: "londres", title: "L'année des épingles", pic: "rotten", p: "Les Sex Pistols font scandale à la télévision et se moquent du jubilé de la reine. Les Buzzcocks prouvent que l'on peut sortir son disque soi-même. Poly Styrene et Siouxsie prennent le micro. En quelques mois, chaque ville du pays a ses groupes, ses épingles et son journal photocopié."},
      {ch: "eclats", title: "Après la colère", pic: "slits", p: "The Clash ouvre le punk au reggae, les Slits se moquent des clichés, Rock Against Racism réunit Londres. Chacun invente sa suite, en Irlande du Nord comme en Californie. Aucune règle ne tient longtemps."},
      {ch: "hardcore", title: "Tout faire soi-même", pic: "minor", p: "Bad Brains, Black Flag et Minor Threat jouent plus vite que tous les autres. Labels, salles et fanzines se fabriquent à la main. Bérurier Noir fait chanter la France. Fugazi garde ses concerts à cinq dollars."},
      {ch: "radio", title: "Vendu, disent-ils", pic: "offspring", p: "En 1994, Green Day et Offspring vendent des millions de disques. Les riot grrrls réclament la place devant la scène, et la prennent. Bad Religion, Rancid et blink-182 suivent, chacun à sa manière."},
      {ch: "aujourdhui", title: "Recommencer", pic: "amyl", p: "Pussy Riot paie très cher une chanson de quarante secondes. Les Linda Lindas, Amyl and the Sniffers et Idles montrent que rien n'est fini. Il y a toujours une cave quelque part."}
    ],
    end: "Retiens une chose : trois accords, une phrase qui te tient à cœur, et des amis. Le reste s'apprend en route."},
  quiz: {
    country: {ask: "Quelle musique le CBGB devait-il passer ?", options: ["De la country", "De l'opéra", "Du disco", "De la techno"], why: "Les initiales du club commencent par country et bluegrass.", proof: "Hilly Kristal voulait un club de country, de bluegrass et de blues."},
    blouson: {ask: "Combien a coûté leur premier album ?", options: ["6 400 dollars", "64 000 dollars", "640 000 dollars", "64 dollars"], why: "Il a été enregistré en une semaine.", proof: "coûte 6 400 dollars"},
    reine: {ask: "Où les Sex Pistols ont-ils joué en juin 1977 ?", options: ["Sur un bateau", "Dans un palais", "Dans un train", "Sur un toit"], why: "C'était pour le jubilé de la reine.", proof: "la jouent sur un bateau, devant le Parlement"},
    clown: {ask: "Quel groupe avait un chanteur candidat à la mairie ?", why: "C'était Jello Biafra, avec un programme de farces et d'idées sérieuses.", proof: "se présente à la mairie de San Francisco en 1979"},
    cinq: {ask: "Combien coûtait l'entrée d'un concert de Fugazi ?", options: ["Cinq dollars", "Cinquante dollars", "Rien", "Cent dollars"], why: "Le groupe tenait à ce que tout le monde puisse venir.", proof: "fait payer l'entrée cinq dollars"},
    livre: {ask: "Où les Linda Lindas se sont-elles fait connaître ?", options: ["Dans une bibliothèque", "Dans un stade", "Dans une église", "À la télévision"], why: "Leur vidéo a été vue des millions de fois.", proof: "jouent dans une bibliothèque publique"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Premier album des Stooges", "God Save the Queen", "Dookie", "Pussy Riot dans la cathédrale"], why: "1969, 1977, 1994, 2012.", proof: "Trois d'entre elles sont arrêtées et jugées."}
  }
};
export default FR;
