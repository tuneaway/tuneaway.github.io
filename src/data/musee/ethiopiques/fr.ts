/* ÉTHIOPIQUES en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tu n'as jamais entendu cette gamme, et pourtant elle te rend triste tout de suite. En Éthiopie, on a pris les cuivres de l'armée, les guitares de la soul, et on les a fait tourner autour de mélodies vieilles de plusieurs siècles. L'âge d'or a duré cinq ans.",
  learn: ["Pourquoi l'empereur a adopté quarante enfants", "Comment un étudiant ingénieur a inventé un jazz", "Qui a osé désobéir au monopole des disques", "Ce que fait un couvre-feu à une nuit de fête", "Comment un chauffeur de taxi a retrouvé la scène"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    orphelins: {ask: "D'où viennent ces jeunes musiciens ?", options: ["Ce sont des orphelins arméniens", "Du Caire", "De Paris", "D'une école de l'empereur"], why: "Le futur empereur les a rencontrés à Jérusalem et les a tous adoptés.", proof: "quarante jeunes Arméniens rescapés du génocide"},
    cri: {ask: "Qu'imite le saxophone de Getatchew Mekurya ?", options: ["Le cri des guerriers avant la bataille", "Le chant du coq", "Un train", "La pluie"], why: "Il transforme un vieux cri de guerre en solo de saxophone.", proof: "il imite ce cri avec son saxophone"},
    ingenieur: {ask: "Qui devait devenir ingénieur au pays de Galles ?", why: "Mulatu Astatke en est revenu avec un vibraphone et une idée.", proof: "Sa famille l'envoie au pays de Galles pour qu'il devienne ingénieur."},
    nuit: {ask: "Comment le Walias Band jouait-il malgré le couvre-feu ?", options: ["En fermant les portes jusqu'à 6 heures", "En jouant dans un tunnel", "En jouant sans son", "En payant les soldats"], why: "Le public restait à l'intérieur toute la nuit. Personne ne pouvait sortir, donc personne n'était pressé.", proof: "On ferme les portes, et l'orchestre joue jusqu'à 6 heures"},
    film: {ask: "Quel film a fait connaître Mulatu Astatke au grand public ?", options: ["Broken Flowers", "Star Wars", "Le Grand Bleu", "Amélie Poulain"], why: "Jim Jarmusch y a mis plusieurs de ses morceaux, pendant les longs trajets en voiture.", proof: "en met partout dans son film Broken Flowers"},
    taxi: {ask: "Que gardait Hailu Mergia dans le coffre de son taxi ?", options: ["Un clavier à piles", "Un masinqo", "Des cassettes de Nas", "Un costume de scène"], why: "Il jouait à l'arrière entre deux clients. Puis on l'a rappelé.", proof: "Dans le coffre, il y a un clavier à piles."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les quarante enfants arrivent à Addis", "Amha Eshèté presse ses premiers disques", "Le couvre-feu tombe sur la ville", "Hailu Mergia ressort son disque de 1985"], why: "Cinq ans d'âge d'or, et une très longue patience.", proof: "En 2013, le disque ressort."}
  }
};
export default FR;
