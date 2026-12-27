/* SHIBUYA-KEI en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Imagine un quartier où, dans un rayon de cinq cents mètres, tu peux acheter tous les disques jamais sortis. Des jeunes gens y ont passé leur vie. Puis ils ont fait de la musique comme on fait un collage, avec des ciseaux très fins.",
  learn: ["Pourquoi un quartier entier a donné son nom à une musique", "Qui a rendu fous les vendeurs d'HMV", "Comment un singe est devenu un nom d'artiste", "Pourquoi on y entend du Gainsbourg et du Bacharach", "Ce que les Jeux de 2021 ont réveillé"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    chien: {ask: "Pourquoi ce chien est-il célèbre ?", options: ["Il a attendu son maître devant la gare", "Il chantait", "Il gardait un magasin", "Il a joué dans un film de Kurosawa"], why: "Près de dix ans d'attente. Sa statue sert toujours de rendez-vous.", proof: "Il a attendu son maître mort devant la gare, pendant près de dix ans."},
    kei: {ask: "Que veut dire kei ?", options: ["Le style, le système", "La rue", "Le disque", "La jeunesse"], why: "Ce n'est pas un rythme, c'est une façon de choisir.", proof: "Kei veut dire système, ou style."},
    etagere: {ask: "D'où vient le nom de Shibuya-kei ?", options: ["Du rayon d'un magasin de disques", "D'une chanson", "D'un club", "D'une ligne de train"], why: "Hiroshi Ota rangeait la pop japonaise avec les disques importés. Des journalistes ont fait le reste.", proof: "Le nom est né d'une étagère."},
    singe: {ask: "Où Keigo Oyamada a-t-il pris le nom de Cornelius ?", options: ["Dans La Planète des singes", "Dans un roman anglais", "Chez un disquaire", "Dans la Bible"], why: "La marque A Bathing Ape vient du même film.", proof: "choisit un nom de scène en regardant La Planète des singes"},
    mains: {ask: "Sur quelle image joue-t-on d'un instrument sans le toucher ?", why: "Le théremine, prêté au public par Cornelius.", proof: "Il répond avec un théremine, qu'il fait jouer à un spectateur."},
    perfume: {ask: "Qui a produit le trio Perfume ?", options: ["Yasutaka Nakata", "Burt Bacharach", "Kenji Ozawa", "Nigo"], why: "Il avait commencé en imitant Pizzicato Five.", proof: "En 2007, il produit un trio de Hiroshima, Perfume"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Tower Records ouvre à Shibuya", "Flipper's Guitar se sépare", "Pizzicato Five donne son dernier concert", "HMV rouvre avec des vinyles"], why: "Une histoire qui se raconte en ouvertures et en fermetures.", proof: "Quatre ans plus tard, l'enseigne rouvre un magasin dans le quartier, et n'y vend presque que des vinyles."}
  }
};
export default FR;
