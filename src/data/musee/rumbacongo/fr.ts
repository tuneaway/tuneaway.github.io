/* RUMBA CONGOLAISE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "C'est un aller-retour. Des gens arrachés au Congo ont emporté leurs rythmes à Cuba. Des siècles plus tard, des disques cubains arrivent à Léopoldville, et quelqu'un dit : mais cela, c'est à nous.",
  learn: ["Ce que veut dire nkumba", "Quelle chanson a annoncé dix-sept indépendances", "Pourquoi Franco a fait de la prison", "Ce qui se passe quand la guitare s'emballe", "Pourquoi des concerts ont été annulés à Paris"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une danse part en esclavage, revient sur un disque et devient la voix d'un fleuve. Depuis, aucun orchestre d'Afrique n'a pu faire semblant de ne pas l'avoir entendue.",
    steps: [
      {ch: "racines", title: "Le retour", pic: "danse", p: "Des danses du Congo sont parties vers Cuba avec les bateaux d'esclaves. Dans les années 1930, des disques cubains les ramènent. Papa Wendo chante Marie-Louise, et la ville croit aux fantômes. Les guitares apprennent les motifs du likembé."},
      {ch: "independance", title: "Le cha cha de la liberté", pic: "lumumba", p: "Kabasele joue en costume, Franco joue comme on marche au marché. En 1960, à Bruxelles, Indépendance cha cha donne un air de fête à tout un continent. Moins de sept mois plus tard, Lumumba est assassiné."},
      {ch: "guitares", title: "Trois guitares", pic: "sukisa", p: "Le sébène fait taire le chanteur et lever la salle. Docteur Nico devient le guitariste le plus copié d'Afrique. Rochereau part avec lui, puis sans lui. Manu Dibango vient apprendre l'Afrique au Congo."},
      {ch: "zaire", title: "L'authenticité", pic: "zaiko", p: "Mobutu change le nom du pays et surveille les chansons. Franco se moque à demi-mot. Des lycéens fondent Zaïko sans une seule trompette. Papa Wemba fait de l'élégance une religion. James Brown et Mohamed Ali passent par Kinshasa."},
      {ch: "reines", title: "La reine et le sorcier", pic: "tabuley", p: "Mbilia Bel chante ce que pensent les femmes. Franco gronde Mario, puis avertit tout le pays contre le sida. À Paris, on garde la danse et on l'appelle soukous. Des animateurs crient dans le micro, une bombe d'insecticide à la main."},
      {ch: "ndombolo", title: "Les frères ennemis", pic: "werra", p: "Wenge Musica se casse en deux, et Kinshasa avec. Werrason, JB Mpiana et Koffi Olomidé remplissent Bercy. Dans l'est, la guerre ne s'arrête pas. Les chansons durent un quart d'heure, car il faut y citer les amis."},
      {ch: "aujourdhui", title: "Le patrimoine de tous", pic: "fally", p: "Fally Ipupa parle rumba avec les mots du R'n'B. En 2021, les deux Congos font entrer leur musique au patrimoine de l'humanité. Pour une fois, ils sont d'accord. Zaïko joue encore, et Gims en garde l'accent."}
    ],
    end: "Retiens une chose : quand la chanson semble finie, ne pars pas. C'est là que les guitares commencent."},
  quiz: {
    nombril: {ask: "Que veut dire nkumba ?", options: ["Le nombril", "La guitare", "Le fleuve", "La fête"], why: "On danse à deux, ventre contre ventre.", proof: "On l'appelle nkumba, le nombril."},
    table: {ask: "Quelle chanson naît pendant ces discussions ?", options: ["Indépendance cha cha", "Marie-Louise", "Mario", "Yope"], why: "Grand Kallé la joue à Bruxelles, puis toute l'Afrique la reprend.", proof: "Il compose Indépendance cha cha."},
    sebene: {ask: "Que se passe-t-il pendant le sébène ?", options: ["Les guitares s'emballent", "Le chanteur se tait pour toujours", "On joue sans rythme", "Le public s'assoit"], why: "C'est la partie rapide, faite pour danser.", proof: "une rapide, pour danser"},
    train: {ask: "Quel groupe a supprimé les cuivres ?", why: "Des lycéens l'ont fondé en décembre 1969.", proof: "Pas de cuivres : cela coûte trop cher."},
    deuil: {ask: "Combien de jours de deuil à la mort de Franco ?", options: ["Quatre jours", "Un jour", "Un mois", "Aucun"], why: "Il est mort en octobre 1989.", proof: "Le pays observe quatre jours de deuil."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Marie-Louise", "Indépendance cha cha", "Mario", "L'entrée au patrimoine de l'humanité"], why: "1948, 1960, 1985, 2021.", proof: "La rumba congolaise entre au patrimoine de l'humanité, sur demande commune des deux Congos."}
  }
};
export default FR;
