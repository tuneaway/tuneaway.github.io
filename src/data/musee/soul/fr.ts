/* SOUL / R&B en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "La soul commence le dimanche matin, à l'église, et finit le samedi soir, sur une piste de danse. Entre les deux, elle accompagne la lutte des Noirs américains pour leurs droits. Voici l'histoire d'une musique qui parle d'amour et de respect avec la même force.",
  learn: ["Pourquoi chanter une chanson d'amour comme une prière a choqué", "Comment une maison de Detroit est devenue une usine à tubes", "Ce qui sépare le son de Detroit de celui de Memphis", "Comment Marvin Gaye a tenu tête à son patron", "Ce que les voix d'aujourd'hui doivent à l'église"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    scandale: {ask: "Pourquoi I Got a Woman, de Ray Charles, choque-t-elle des croyants ?", options: ["Elle met l'élan du gospel dans une chanson d'amour", "Elle est chantée trop fort", "Elle se moque d'un pasteur", "Elle est jouée sans piano"], why: "Prendre la musique de Dieu pour parler d'une femme, cela ne se faisait pas. C'est pourtant là que naît la soul.", proof: "il prend l'élan du gospel et le met au service d'une femme"},
    usine: {ask: "D'où vient l'idée de travail de Motown ?", options: ["D'une usine de voitures", "D'une église", "D'un cirque", "D'une école de jazz"], why: "Berry Gordy avait travaillé à la chaîne. Il a appliqué la méthode aux chansons.", proof: "Son idée vient de l'usine : une chanson entre par une porte, et elle en ressort terminée."},
    respect: {ask: "Que change Aretha Franklin dans Respect ?", options: ["C'est une femme qui exige le respect", "Elle la chante en français", "Elle enlève la batterie", "Elle la ralentit"], why: "La chanson d'Otis Redding parlait d'un homme. En la retournant, Aretha en fait un hymne.", proof: "Cette fois, c'est une femme qui exige"},
    patron: {ask: "Qui a refusé d'enregistrer autre chose tant que What's Going On n'était pas sortie ?", why: "Marvin Gaye a gagné, et les artistes de Motown ont eu plus de liberté après lui.", proof: "Le chanteur refuse d'enregistrer autre chose tant qu'elle n'est pas sortie."},
    thriller: {ask: "Quel est l'album le plus vendu de l'histoire ?", options: ["Thriller", "Purple Rain", "Private Dancer", "Whitney Houston"], why: "Ses clips ont aussi obligé MTV à ouvrir la porte aux artistes noirs.", proof: "L'album devient le plus vendu de l'histoire."},
    retard: {ask: "Comment jouent les musiciens sur Voodoo, de D'Angelo ?", options: ["Un peu en retard, exprès", "Le plus vite possible", "Sans aucune batterie", "Les yeux bandés"], why: "Ce léger décalage rend la musique vivante. Des centaines d'artistes l'ont copié depuis.", proof: "Ils jouent exprès un peu en retard, comme si l'orchestre titubait."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["I Got a Woman", "Respect, par Aretha Franklin", "What's Going On", "Lemonade, de Beyoncé"], why: "De 1954 à 2016, chaque disque ouvre une porte au suivant.", proof: "En 2016, Beyoncé sort Lemonade sans prévenir"}
  }
};
export default FR;
