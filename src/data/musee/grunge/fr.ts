/* GRUNGE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Il pleut, il n'y a pas de travail, et aucun groupe célèbre ne passe jamais par ici. Alors on joue pour les copains, dans des caves, avec des guitares sales. Personne à Seattle n'avait prévu la suite. Certains n'en sont pas revenus.",
  learn: ["Pourquoi la chemise à carreaux", "Combien a coûté le premier album de Nirvana", "Quel déodorant a donné son titre à un tube", "Comment le New York Times s'est fait piéger", "Ce que Pearl Jam a refusé de vendre"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    parking: {ask: "Où Kurt Cobain a-t-il découvert les Melvins ?", options: ["Sur le parking d'un supermarché", "À la télévision", "Dans un stade", "Chez le dentiste"], why: "Il l'a noté dans son journal comme une révélation.", proof: "Derrière un supermarché, sur un parking, un groupe branche ses amplis."},
    prix: {ask: "Combien a coûté l'enregistrement de Bleach ?", options: ["Environ 606 dollars", "Environ 6 000 dollars", "Environ 60 000 dollars", "Rien du tout"], why: "La somme est imprimée sur la pochette.", proof: "La facture du studio est imprimée au dos : 606 dollars et 17 cents."},
    surf: {ask: "Qu'a fait Eddie Vedder après avoir écouté la cassette ?", options: ["Il est parti surfer", "Il a dormi deux jours", "Il l'a jetée", "Il a appelé MTV"], why: "Il est revenu avec des paroles.", proof: "Il l'écoute, part surfer dans le brouillard, et revient avec des paroles."},
    deo: {ask: "Qu'est-ce que Teen Spirit ?", options: ["Une marque de déodorant", "Un roman", "Un club de Seattle", "Une guitare"], why: "Cobain l'ignorait quand il a écrit la chanson.", proof: "C'est la marque d'un déodorant pour adolescentes."},
    billet: {ask: "Quel groupe a attaqué le vendeur de billets ?", why: "Pearl Jam est allé témoigner devant le Congrès.", proof: "En 1994, il attaque Ticketmaster"},
    foo: {ask: "Pourquoi Dave Grohl a-t-il choisi un nom au pluriel ?", options: ["Pour que l'on croie à un groupe", "Parce qu'ils étaient dix", "Par erreur", "Pour imiter les Beatles"], why: "Il avait presque tout joué seul.", proof: "signée Foo Fighters pour que l'on croie à un groupe"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Deep Six", "Nevermind", "Premier disque des Foo Fighters", "Soundgarden se reforme"], why: "1986, 1991, 1995, 2010.", proof: "Soundgarden s'était reformé en 2010."}
  }
};
export default FR;
