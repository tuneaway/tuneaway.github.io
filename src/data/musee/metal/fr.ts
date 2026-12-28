/* METAL en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On l'a accusé de rendre fou, sourd et sataniste. Ses fans sont pourtant connus pour ramasser celui qui tombe dans la foule. Pour comprendre le metal, il faut commencer par une presse à tôle, un vendredi, dans une ville grise.",
  learn: ["Quel accident a inventé le son du metal", "D'où vient l'uniforme de cuir et de clous", "Qui a popularisé le signe des cornes", "Pourquoi une chanson dure une seconde", "Comment Ozzy a dit adieu à sa ville"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le metal commence par un accident du travail. On a voulu en faire une musique de méchants. C'est surtout une musique de gens qui se serrent les coudes.",
    steps: [
      {ch: "birmingham", title: "Les deux doigts", pic: "sabbath", p: "À Birmingham, Tony Iommi perd le bout de deux doigts à l'usine et détend ses cordes. Le son devient lourd. Le vendredi 13 février 1970, le premier album de Black Sabbath fait peur à tout le monde. Led Zeppelin et Deep Purple apportent les grands riffs."},
      {ch: "cuir", title: "L'uniforme", pic: "lemmy", p: "Motörhead joue plus vite, Judas Priest enlève le blues et ajoute le cuir. AC/DC et Kiss remplissent les stades. Ronnie James Dio offre aux fans un signe de la main. On les voit de loin, et c'est le but. Lemmy branche sa basse comme une guitare, et règle tout au maximum."},
      {ch: "nwobhm", title: "La vague anglaise", pic: "dickinson", p: "En plein punk, des groupes de tout le pays relancent le genre. Iron Maiden devient le plus grand, avec Eddie sur ses pochettes. Un jeune Danois, Lars Ulrich, écoute tout. Il repart avec une idée."},
      {ch: "thrash", title: "Plus vite", pic: "metallica", p: "Metallica, Slayer, Megadeth et Anthrax accélèrent, sans l'aide des radios. Cliff Burton meurt en Suède en 1986. Au Brésil, Sepultura apprend l'anglais dans un dictionnaire."},
      {ch: "extreme", title: "Au bout du bruit", pic: "death", p: "L'album noir de Metallica touche le monde entier. En Floride naît le death metal, en Norvège le black metal, taché par des crimes. Pantera et Sepultura ouvrent d'autres routes. Chacun cherche sa limite, et la dépasse. Rien n'est interdit."},
      {ch: "masques", title: "Des masques et de la boue", pic: "slipknot", p: "Korn, Slipknot et System of a Down parlent à une autre génération. L'Europe a Rammstein, Nightwish, et deux grands rendez-vous, Wacken et le Hellfest. On hurle ce que l'on n'arrive pas à dire en famille."},
      {ch: "aujourdhui", title: "Retour à la maison", pic: "bloodywood", p: "Ozzy Osbourne dit adieu à Birmingham en juillet 2025. Gojira joue aux Jeux olympiques. De New Delhi à Tokyo, le metal parle toutes les langues."}
    ],
    end: "Retiens une chose : dans un concert de metal, quand quelqu'un tombe, tout le monde s'arrête pour le relever."},
  quiz: {
    doigt: {ask: "Pourquoi Tony Iommi a-t-il détendu ses cordes ?", options: ["Elles lui faisaient mal après son accident", "Pour imiter un tigre", "Sa guitare était cassée", "On le lui avait commandé"], why: "Il avait perdu le bout de deux doigts à l'usine.", proof: "Comme les cordes lui font mal, il les détend."},
    cornes: {ask: "De qui Dio tenait-il le signe des cornes ?", options: ["De sa grand-mère", "D'un prêtre", "D'un film", "D'un fan"], why: "C'était une protection contre le mauvais œil.", proof: "un signe appris de sa grand-mère italienne"},
    eddie: {ask: "Comment s'appelle la mascotte de ce groupe ?", options: ["Eddie", "Bruno", "Lucifer", "Derek"], why: "Il change de costume à chaque album.", proof: "Sur chaque pochette, un mort-vivant, Eddie"},
    car: {ask: "Où Dave Mustaine a-t-il imaginé Megadeth ?", options: ["Dans un car, après son renvoi", "En prison", "Au Sénat", "Dans une église"], why: "Il avait quatre jours de route pour ruminer.", proof: "Pendant le trajet, il imagine Megadeth."},
    seconde: {ask: "Combien de temps dure You Suffer ?", options: ["Un peu plus d'une seconde", "Une minute", "Dix minutes", "Une heure"], why: "C'est un record du monde.", proof: "dure un peu plus d'une seconde"},
    feu: {ask: "Quel groupe a un chanteur diplômé pour manier le feu ?", why: "Till Lindemann est aussi artificier.", proof: "a passé le diplôme d'artificier"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Premier album de Black Sabbath", "Master of Puppets", "L'album noir de Metallica", "Gojira aux Jeux olympiques"], why: "1970, 1986, 1991, 2024.", proof: "Ce sont les Français de Gojira"}
  }
};
export default FR;
