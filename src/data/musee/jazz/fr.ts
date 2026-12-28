/* JAZZ en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le jazz est né chez des gens à qui l'on refusait presque tout. En un siècle, leur musique a fait le tour de la Terre et changé toutes les autres. Voici comment, étape par étape.",
  learn: ["D'où viennent ses ingrédients : le rythme, le blues, le ragtime", "Pourquoi il naît à La Nouvelle-Orléans, puis prend le train", "Ce que veulent dire swing, bebop et fusion", "Comment il devient une arme pour l'égalité", "Où il se cache dans la musique d'aujourd'hui"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le jazz est l'histoire de gens à qui l'on refusait la parole, et qui ont inventé une langue pour la prendre.",
    steps: [
      {ch: "racines", title: "Trois sources", pic: "joplin", p: "À Congo Square, des esclaves gardent vivants les rythmes d'Afrique. Dans les champs et les églises, on se répond en chantant. Puis viennent le blues, une voix et une guitare, et le ragtime de Scott Joplin, un piano qui tombe exprès à côté."},
      {ch: "orleans", title: "La ville où tout se croise", pic: "bolden", p: "À La Nouvelle-Orléans, fanfares, opéra, blues et danses des Caraïbes habitent la même rue. Buddy Bolden joue fort, chacun invente sa part en écoutant les autres : le jazz est né. En 1917, un groupe de musiciens blancs enregistre le premier disque."},
      {ch: "nord", title: "Le train et le solo", pic: "armstrong", p: "Des centaines de milliers de familles noires fuient le Sud, et la musique voyage avec elles. À Chicago, Louis Armstrong sort du rang : avec lui, un seul musicien s'avance pour raconter son histoire. Bessie Smith et Mamie Smith font vendre des disques par milliers."},
      {ch: "swing", title: "Tout le pays danse", pic: "savoy", p: "Pour remplir les salles de bal, les orchestres grandissent. Duke Ellington, Count Basie et Benny Goodman font balancer l'Amérique en pleine crise. Au Savoy, Noirs et Blancs dansent ensemble. En 1939, Billie Holiday chante Strange Fruit et la salle se tait."},
      {ch: "bebop", title: "L'art d'aller vite", pic: "parker", p: "La nuit, au Minton's, Charlie Parker, Dizzy Gillespie et Thelonious Monk inventent une musique rapide et complexe. On ne danse plus, on écoute. Le jazz devient un art, et perd une partie de son public."},
      {ch: "peuple", title: "La voix d'une lutte", pic: "nina", p: "Miles Davis choisit l'espace avec Kind of Blue. Nina Simone chante sa colère, John Coltrane en fait une prière, Charles Mingus se moque des puissants. La musique et la marche pour l'égalité avancent ensemble."},
      {ch: "aujourdhui", title: "Branché, découpé, vivant", pic: "herbie", p: "Le jazz s'électrise avec Miles Davis et Herbie Hancock, puis le hip-hop le découpe en boucles. Kamasi Washington et la jeune scène de Londres lui ramènent un public debout. Il se mélange, comme au premier jour."}
    ],
    end: "Retiens une chose : le jazz ne se définit pas par un instrument ni par un rythme. C'est une conversation, où l'on écoute l'autre avant de répondre."},
  quiz: {
    place: {ask: "Où les esclaves de La Nouvelle-Orléans se retrouvaient-ils le dimanche pour jouer et danser ?", options: ["À Congo Square", "À Storyville", "Au Savoy", "Au Minton's"], why: "À partir de 1817, c'est le seul endroit de la ville où ils ont le droit de se réunir. Leurs rythmes y survivent.", proof: "On l'appelle Congo Square."},
    impro: {ask: "Dans les premiers orchestres, chacun invente sa part en écoutant les autres. Comment cela s'appelle-t-il ?", options: ["L'improvisation", "Le ragtime", "Le scat", "La fusion"], why: "C'est une conversation sans partition, et c'est resté le cœur du jazz.", proof: "Cela s'appelle l'improvisation."},
    coin: {ask: "En 1923, pourquoi place-t-on Louis Armstrong à cinq mètres des autres musiciens ?", options: ["Il joue trop fort", "Il arrive en retard", "Il ne connaît pas le morceau", "Il chante en même temps"], why: "On n'entendait plus son patron, King Oliver. Bientôt, tout le monde l'entendra, lui.", proof: "Armstrong joue tellement fort qu'on n'entend plus son patron."},
    piste: {ask: "Cette photo est prise au Savoy, à Harlem. Qu'est-ce qui rend cette piste si rare à l'époque ?", options: ["Noirs et Blancs y dansent ensemble", "L'entrée est interdite aux musiciens", "On y danse sans orchestre", "Elle ferme à minuit"], why: "Au Cotton Club, tout près, les artistes étaient noirs mais la clientèle blanche. Le Savoy fait le contraire.", proof: "Noirs et Blancs y dansent ensemble, ce qui est rare en Amérique"},
    bird: {ask: "Qui est « Bird », le saxophoniste qu'on a fait sortir de scène en jetant une cymbale à ses pieds ?", why: "Charlie Parker s'est ensuite entraîné jusqu'à quinze heures par jour, avant de changer le jazz.", proof: "Le batteur Jo Jones jette une cymbale à ses pieds pour le faire sortir."},
    alabama: {ask: "Quel événement de 1963 pousse Nina Simone à écrire Mississippi Goddam ?", options: ["Un attentat contre une église de Birmingham", "La mort de Charlie Parker", "La fermeture du Cotton Club", "Le festival de Woodstock"], why: "Quatre fillettes noires y perdent la vie. La chanson est écrite en moins d'une heure.", proof: "une bombe posée dans une église de Birmingham, en Alabama, tue quatre fillettes noires"},
    ordre: {ask: "Remets ces musiques dans l'ordre où elles apparaissent.", options: ["Le ragtime", "Le swing", "Le bebop", "La fusion"], why: "Du piano de bar au piano électrique : chaque génération répond à la précédente.", proof: "Jazz et rock ensemble, cela s'appelle la fusion."}
  }
};
export default FR;
