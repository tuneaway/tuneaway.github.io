/* SHIBUYA-KEI en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Imagine un quartier où, dans un rayon de cinq cents mètres, tu peux acheter tous les disques jamais sortis. Des jeunes gens y ont passé leur vie. Puis ils ont fait de la musique comme on fait un collage, avec des ciseaux très fins.",
  learn: ["Pourquoi un quartier entier a donné son nom à une musique", "Qui a rendu fous les vendeurs d'HMV", "Comment un singe est devenu un nom d'artiste", "Pourquoi on y entend du Gainsbourg et du Bacharach", "Ce que les Jeux de 2021 ont réveillé"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Ce n'est ni un rythme ni un instrument : c'est une étagère. Quelqu'un y a mis ensemble ce qu'il aimait, et tout un quartier s'est reconnu.",
    steps: [
      {ch: "avant", title: "La colline", pic: "parco", p: "Un grand magasin rempli d'idées ouvre à Shibuya. Des disquaires s'installent dans des appartements. Des étudiants étudient Burt Bacharach et Gainsbourg comme des textes sacrés. Hachiko, le chien fidèle, donne rendez-vous à tout le monde. Un disque importé coûte une semaine de déjeuners."},
      {ch: "flippers", title: "Les insolents", pic: "oyamada", p: "Keigo Oyamada et Kenji Ozawa portent la marinière et volent avec goût. Leur disque de 1991 est un puzzle que l'on ne pourrait plus fabriquer. Ils se séparent en pleine gloire. À New York, Towa Tei fait danser la planète avec Deee-Lite. Maki Nomiya change de perruque."},
      {ch: "disquaires", title: "L'étagère", pic: "hmv", p: "Un vendeur d'HMV range à la main ce qu'il préfère, et le genre trouve son nom. Pizzicato Five chante l'élégance. Boogie Back fait entrer le rap dans les salons. Oyamada devient Cornelius en regardant un film de singes, et Nigo en fait des chemises."},
      {ch: "export", title: "Made in Japan", pic: "cornelius", p: "New York chante twiggy. Kahimi Karie chuchote en français. En 1997, Fantasma de Cornelius se promène d'une oreille à l'autre et fait le tour du monde. À Paris, Bertrand Burgalat aime les mêmes orgues."},
      {ch: "apres", title: "Rendre les clés", pic: "nakata", p: "Pizzicato Five s'arrête en 2001. Cornelius enlève presque tout. Yasutaka Nakata met les vieux accords dans des voix de robot, et Perfume fait danser le pays. Les semelles géantes remplacent les bérets, et les petites boutiques ferment. Le grand magasin de disques ferme lui aussi."},
      {ch: "aujourdhui", title: "Sous les grues", pic: "kkb", p: "On rouvre un magasin de vinyles. À Londres, Kero Kero Bonito cite à son tour. Une vieille cruauté remonte, et le public demande des comptes. Scha Dara Parr chante toujours, et le chien de bronze, devant la gare, n'a pas bougé d'une seule oreille."}
    ],
    end: "Retiens une chose : choisir est déjà une façon de créer. Mais écris toujours sur l'étiquette de qui tu tiens l'idée."},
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
