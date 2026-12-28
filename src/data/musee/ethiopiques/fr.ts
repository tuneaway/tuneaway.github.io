/* ÉTHIOPIQUES en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tu n'as jamais entendu cette gamme, et pourtant elle te rend triste tout de suite. En Éthiopie, on a pris les cuivres de l'armée, les guitares de la soul, et on les a fait tourner autour de mélodies vieilles de plusieurs siècles. L'âge d'or a duré cinq ans.",
  learn: ["Pourquoi l'empereur a adopté quarante enfants", "Comment un étudiant ingénieur a inventé un jazz", "Qui a osé désobéir au monopole des disques", "Ce que fait un couvre-feu à une nuit de fête", "Comment un chauffeur de taxi a retrouvé la scène"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Quarante orphelins, une fanfare de l'armée, un disquaire désobéissant et un chauffeur de taxi. Il a fallu tout ce monde pour que tu entendes une gamme de cinq notes.",
    steps: [
      {ch: "empire", title: "Les quarante enfants", pic: "enfants", p: "Un prince éthiopien ramène de Jérusalem une fanfare d'orphelins arméniens. Bien avant eux, les azmaris chantaient déjà la cire et l'or, ce que l'on dit et ce que l'on veut dire. Une légende raconte que Yared apprit ses chants auprès de trois oiseaux."},
      {ch: "swinging", title: "En uniforme", pic: "getatchew", p: "Après la guerre, seuls la police, l'armée et la Garde ont un orchestre. Getatchew Mekurya imite un cri de guerre au saxophone. La radio d'une base américaine fait le reste. Tilahun Gessesse devient la Voix, et Bezunesh Bekele lui répond. Le soir, on danse dans les grands hôtels."},
      {ch: "azmari", title: "Swinging Addis", pic: "mulatu", p: "Mulatu Astatke mélange les cinq notes et le jazz. Amha Eshèté fabrique des disques malgré l'interdiction. Un cireur de chaussures, Mahmoud Ahmed, monte sur scène à la place d'un absent. Duke Ellington passe par la ville et joue un air du pays."},
      {ch: "derg", title: "Le couvre-feu", pic: "mengistu", p: "En 1974, l'empereur est renversé. Seize ans sans nuit tuent les clubs. Dans un hôtel fermé à clé, le Walias Band joue jusqu'à six heures. Beaucoup partent en Amérique. Les cassettes, elles, continuent d'entrer. Aster Aweke devient célèbre depuis l'autre rive."},
      {ch: "collection", title: "Les bandes retrouvées", pic: "emahoy", p: "Francis Falceto cherche les vieux enregistrements et publie Éthiopiques. Une religieuse au piano, puis un film de Jim Jarmusch, ouvrent la porte au monde entier. Un groupe de punk hollandais adopte le vieux saxophoniste. Ces disques, on les croyait perdus dans des arrière-boutiques."},
      {ch: "aujourdhui", title: "La deuxième vie", pic: "girma", p: "Hailu Mergia laisse son taxi et remonte sur scène. Nas emprunte un air de Mulatu. À Addis, on rase un quartier de musiciens, et de nouveaux chanteurs arrivent. Emahoy s'éteint à 99 ans, avec son piano et sa petite chambre."}
    ],
    end: "Retiens une chose : un disque rayé au fond d'une boutique n'est pas mort. Il attend quelqu'un de têtu."},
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
