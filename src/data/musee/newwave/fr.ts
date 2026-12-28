/* NEW WAVE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le punk disait que tout le monde pouvait jouer de la guitare. La new wave ajoute : et pourquoi une guitare ? En cinq ans, des timides, des étudiants en art et des coiffeurs inventent le son et l'image des années 1980.",
  learn: ["Pourquoi un patron de disques a changé de mot", "Comment Gary Numan a découvert le synthétiseur", "Qui a été refusé à l'entrée du Blitz", "Quel clip a lancé MTV", "Pourquoi des ballons ont fait le tour du monde"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Après le punk, des gens timides ont pris le pouvoir. Ils avaient des lunettes, des claviers, du maquillage, et un sens aigu du refrain.",
    steps: [
      {ch: "newyork", title: "Ne dites pas punk", pic: "heads", p: "Au CBGB, Talking Heads et Blondie jouent à côté des punks, mais autrement. Leur label choisit un mot plus doux pour les radios : new wave. Dans l'Ohio, Devo se déguise en robots. Chacun a son costume et sa théorie."},
      {ch: "londres", title: "Des lunettes et des nerfs", pic: "costello", p: "Le petit label Stiff lance Elvis Costello et Ian Dury. À Manchester, Joy Division invente un rock froid. Ian Curtis meurt en 1980, à 23 ans. Le punk a ouvert la porte, ils entrent. À Leeds et à Liverpool, chaque école d'art a bientôt son groupe."},
      {ch: "machines", title: "Des amis électriques", pic: "numan", p: "Kraftwerk a montré la voie. En 1979, Gary Numan est numéro un avec un synthétiseur. De Sheffield à Tokyo, des groupes de deux ou trois personnes l'imitent. Un doigt suffit pour jouer."},
      {ch: "blitz", title: "Le mardi soir", pic: "softcell", p: "Au Blitz, à Londres, les nouveaux romantiques se maquillent et se déguisent. The Human League, Soft Cell et Depeche Mode font des tubes sans guitare. Il faut du courage pour rentrer chez soi en bus. On y refuse même des vedettes mal habillées."},
      {ch: "clips", title: "La musique se regarde", pic: "eurythmics", p: "MTV manque d'images, et les Anglais en ont. Duran Duran, Eurythmics et Culture Club entrent dans tous les salons. New Order fait danser avec Blue Monday. Une coiffure peut faire une carrière."},
      {ch: "europe", title: "Chacun sa langue", pic: "nena", p: "Nena et Falco réussissent en allemand. En France, Taxi Girl, Indochine et Étienne Daho trouvent leur ton. Puis les guitares reviennent. a-ha entre dans une bande dessinée."},
      {ch: "aujourdhui", title: "Le futur d'hier", pic: "franz", p: "Franz Ferdinand et La Roux reprennent les vieux sons. Blinding Lights, de The Weeknd, bat tous les records. Kate Bush est numéro un en 2022. À Minsk, Molchat Doma chante le froid. The Cure remplit toujours les stades."}
    ],
    end: "Retiens une chose : on peut avoir peur de l'avenir et danser quand même. C'est même le meilleur moment pour le faire."},
  quiz: {
    mot: {ask: "Pourquoi a-t-on choisi le mot new wave ?", options: ["Punk faisait peur aux radios", "C'était le nom d'un bar", "C'est un modèle de clavier", "À cause de la mer"], why: "L'idée vient d'un patron de disques new-yorkais.", proof: "les radios américaines ont peur du mot punk"},
    vert: {ask: "De quelle ville vient ce groupe ?", options: ["Düsseldorf", "Tokyo", "Sheffield", "Vienne"], why: "Autobahn date de 1974.", proof: "Quatre Allemands de Düsseldorf avaient ouvert la voie."},
    vestiaire: {ask: "Où travaillait le futur Boy George, au Blitz ?", options: ["Au vestiaire", "À la porte", "Aux platines", "En cuisine"], why: "Son vrai nom est George O'Dowd.", proof: "Au vestiaire travaille un garçon appelé George O'Dowd."},
    pret: {ask: "Qui a acheté son matériel avec un prêt ?", why: "La banque a bien fait de dire oui.", proof: "achètent leur matériel avec un prêt de la banque"},
    ballons: {ask: "De quoi parle 99 Luftballons ?", options: ["D'une guerre par erreur", "D'un anniversaire", "D'un voyage en avion", "D'un match"], why: "Des radars prennent des ballons pour une attaque.", proof: "des ballons pris pour une attaque, et le monde détruit par erreur"},
    ordre: {ask: "Remets ces chansons dans l'ordre.", options: ["Are Friends Electric", "Don't You Want Me", "Take On Me", "Blinding Lights"], why: "1979, 1981, 1985, 2019.", proof: "En 2019, Blinding Lights semble sorti d'une voiture de 1984."}
  }
};
export default FR;
