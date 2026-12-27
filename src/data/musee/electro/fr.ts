/* ÉLECTRO / SYNTHPOP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Un inventeur russe qui agite les mains dans le vide, une Anglaise qui découpe des bandes, des jeunes de Chicago avec une machine ratée : l'histoire de l'électro est pleine de gens à qui on a dit que ce n'était pas de la musique.",
  learn: ["Quel instrument se joue sans le toucher", "Comment Bach a fait vendre des synthétiseurs", "Pourquoi une machine ratée a créé un genre", "Ce qui relie Detroit et Berlin", "Comment les DJ sont passés de la cave au stade"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    air: {ask: "Comment joue-t-on de cet instrument ?", options: ["Sans le toucher", "En soufflant dedans", "Avec un archet", "En le secouant"], why: "Le corps du musicien agit sur l'électricité autour des antennes. C'est le thérémine.", proof: "sa main change le son d'un appareil sans le toucher"},
    bach: {ask: "Quel compositeur Wendy Carlos joue-t-elle au synthétiseur en 1968 ?", options: ["Bach", "Mozart", "Chopin", "Verdi"], why: "Un million de disques vendus, et le synthétiseur devient un instrument sérieux.", proof: "Wendy Carlos joue du Bach sur cette machine"},
    rate: {ask: "Que devait faire cette machine, à l'origine ?", options: ["Remplacer un bassiste", "Enregistrer des voix", "Accorder les pianos", "Compter les danseurs"], why: "Elle le faisait mal. À Chicago, on l'a utilisée de travers, et l'acid house est née.", proof: "La TB-303 devait remplacer un bassiste."},
    mur: {ask: "Pourquoi Berlin devient-elle une capitale de la techno après 1989 ?", options: ["Des centaines d'immeubles vides à l'est", "Une loi oblige à danser", "Kraftwerk y habite", "Les disques y sont gratuits"], why: "Le Mur tombé, on fait la fête dans des lieux sans propriétaire.", proof: "des centaines d'immeubles vides n'appartiennent à personne"},
    centrale: {ask: "Qu'était le Berghain avant d'être un club ?", options: ["Une centrale électrique", "Une église", "Un aéroport", "Une école"], why: "Des murs épais et des plafonds immenses : l'endroit rêvé pour du son très fort.", proof: "le Berghain ouvre dans une ancienne centrale électrique"},
    main: {ask: "Qui mixe avec une seule main valide ?", why: "Un accident à 13 ans ne l'a pas arrêté. Il a gagné un Grammy en 2022.", proof: "Black Coffee mixe avec une seule main valide"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Le thérémine", "Switched-On Bach", "Blue Monday", "Levels, d'Avicii"], why: "En moins d'un siècle, on passe du laboratoire au stade.", proof: "a 22 ans quand Levels fait le tour du monde"}
  }
};
export default FR;
