/* FRENCH TOUCH en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "La French Touch n'est pas tombée du ciel avec deux robots. C'est une longue histoire de disques oubliés, de machines d'occasion et de copains qui se passent le relais entre Paris, Chicago et Manchester.",
  learn: ["Pourquoi tout part du disco, puis de sa disparition", "Ce que Chicago et Detroit ont apporté", "Comment les raves et quelques clubs ont formé une génération", "La recette du fameux son filtré", "Ce qui relie Daft Punk, Justice et les Jeux de Paris"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Des enfants ont trouvé les vieux disques de leurs parents dans un carton. Ils en ont fait la musique française la plus écoutée au monde.",
    steps: [
      {ch: "disco", title: "Une fête, puis un silence", pic: "cerrone", p: "Dans les années 1970, la France danse déjà. Cerrone vend des millions de disques, et le Palace ouvre à Paris. Puis, en 1979, l'Amérique brûle le disco dans un stade. Les vinyles finissent dans des cartons."},
      {ch: "usa", title: "Deux villes, deux machines", pic: "knuckles", p: "À Chicago, Frankie Knuckles transforme les vieux disques : c'est la house. À Detroit, trois amis de lycée inventent la techno. Leur pays ne les écoute pas. En Angleterre, au contraire, on danse déjà jusqu'au matin."},
      {ch: "rave", title: "Paris apprend la nuit", pic: "garnier", p: "Laurent Garnier rapporte cette musique de Manchester et l'installe au Rex Club. Les raves inquiètent les préfets. Une génération s'ouvre les oreilles. Dans les magasins de disques, tout le monde se connaît. On cherche l'adresse de la fête sur un répondeur téléphonique."},
      {ch: "filtre", title: "La recette", pic: "table", p: "On prend deux secondes de disco, on les répète, on ferme un filtre et on l'ouvre. Motorbass et Étienne de Crécy en font des albums. C'est simple à expliquer, et très difficile à réussir."},
      {ch: "monde", title: "Le monde danse français", pic: "daft", p: "En 1997, Daft Punk sort Homework, enregistré dans une chambre. Air et Stardust suivent. Les visages disparaissent sous des casques. Trop copiée, la recette finit par lasser."},
      {ch: "edbanger", title: "Plus fort, plus sale", pic: "justice", p: "Pedro Winter fonde Ed Banger. Justice joue la musique électronique comme du rock. Daft Punk joue au sommet d'une pyramide. DJ Mehdi relie le rap et les clubs, puis disparaît trop tôt, en 2011. Les logos se portent sur les vestes en jean, comme pour un groupe de métal."},
      {ch: "aujourdhui", title: "Au patrimoine", pic: "kavinsky", p: "Nightcall, puis Get Lucky, font le tour du monde. Daft Punk se sépare en 2021. En 2024, cette musique ferme les Jeux de Paris, et elle entre l'année suivante au patrimoine. Une nouvelle génération ressort les mêmes filtres."}
    ],
    end: "Retiens une chose : rien n'est vraiment démodé. Il y a seulement des disques qui attendent, dans un carton, que quelqu'un les écoute autrement."},
  quiz: {
    stade: {ask: "Chicago, juillet 1979 : la foule envahit un terrain de baseball. Que vient-on de faire exploser ?", options: ["Des disques de disco", "Des boîtes à rythmes", "Des enceintes", "Des affiches de concert"], why: "Cinquante mille personnes sont venues, et la soirée a fini en émeute. Le disco passe de mode en quelques mois.", proof: "apporter leurs disques de disco dans un stade de baseball de Chicago, pour les faire exploser"},
    maison: {ask: "D'où vient le mot « house » ?", options: ["D'un club, le Warehouse", "De la chambre de Daft Punk", "D'une marque de synthétiseurs", "D'une chanson de Cerrone"], why: "Les clients demandaient la musique du Warehouse, le club de Frankie Knuckles. On a raccourci.", proof: "Les clients demandent aux disquaires la musique du Warehouse."},
    rex: {ask: "Où Laurent Garnier découvre-t-il la house ?", options: ["À Manchester", "À Berlin", "À New York", "À Marseille"], why: "Il y vit après avoir été serveur à Londres. L'Haçienda change sa vie, et bientôt les nuits de Paris.", proof: "En 1987, il découvre la house dans un club devenu légendaire, l'Haçienda"},
    filtre: {ask: "Sur la piste, que fait le DJ quand il ouvre le filtre ?", options: ["Le son étouffé redevient clair", "Le morceau s'arrête", "La voix devient robotique", "Le tempo double"], why: "Comme quand quelqu'un ouvre la porte de la fête d'à côté : toute la musique revient d'un coup.", proof: "Puis quelqu'un ouvre la porte, et la musique t'éclate au visage."},
    nom: {ask: "D'où vient le nom Daft Punk ?", options: ["D'une mauvaise critique de leur premier groupe", "D'un personnage de film", "Du nom de leur chien", "D'un club de Londres"], why: "Le groupe s'appelait Darlin'. Ils ont gardé l'insulte et en ont fait un drapeau.", proof: "Les deux amis gardent l'insulte et en font leur nom : Daft Punk."},
    croix: {ask: "Qui a perdu un concours de remix avant de signer chez Ed Banger ?", why: "Le morceau de Justice, rebaptisé We Are Your Friends, a gagné bien mieux que le concours.", proof: "Pour un concours de remix, ils refont une chanson du groupe anglais Simian. Ils perdent."},
    ordre: {ask: "Remets cette histoire dans l'ordre.", options: ["Le disco de Cerrone", "La house de Chicago", "Homework de Daft Punk", "La croix de Justice", "Les Jeux de Paris"], why: "Presque cinquante ans, et une seule idée qui voyage : une machine, une boucle, et tout le monde danse.", proof: "Le 11 août 2024, Paris ferme ses Jeux olympiques."}
  }
};
export default FR;
