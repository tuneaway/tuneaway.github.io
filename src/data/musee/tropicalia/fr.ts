/* TROPICÁLIA & SAMBA-FUNK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Au Brésil, en 1967, il fallait choisir son camp : la guitare en bois des vrais Brésiliens, ou la guitare électrique des étrangers. Quelques jeunes ont répondu qu'ils prenaient tout. Cela leur a coûté la prison, et cela a changé la musique du pays.",
  learn: ["Pourquoi des Brésiliens ont défilé contre la guitare électrique", "Ce que manger son ennemi vient faire là-dedans", "Pourquoi deux chanteurs ont été arrêtés après Noël", "Qui a fait chanter les robots et les crabes", "Comment un prisonnier est devenu ministre"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le mode d'emploi tient en un verbe : avaler. Prends ce qui vient d'ailleurs, mâche-le avec ce que ta grand-mère t'a appris, et sers le tout très chaud.",
    steps: [
      {ch: "bahia", title: "La ville aux cent tambours", pic: "bethania", p: "À Salvador, Caetano, Gil, Gal, Bethânia et Tom Zé grandissent avec la radio, les églises et l'art moderne. En 1964, l'armée prend le pouvoir. Lina Bo Bardi expose les objets des pauvres dans un musée d'art moderne. La bossa nova de João Gilberto leur donne à tous envie de chanter."},
      {ch: "explosion", title: "Il est interdit d'interdire", pic: "gil", p: "En 1967, des gens défilent contre la guitare électrique. Les tropicalistes la branchent quand même. La gauche les siffle, les généraux les surveillent. Os Mutantes, trois adolescents, jouent avec une bombe d'insecticide. Un disque collectif sert de manifeste."},
      {ch: "exil", title: "Il fait froid à Londres", pic: "gal", p: "Caetano et Gil sont arrêtés, tondus, puis envoyés en exil. Gal Costa porte seule le mouvement. Les Novos Baianos vivent, jouent et font du football ensemble. En prison, Caetano découvre la Terre vue de l'espace, dans un magazine."},
      {ch: "sambafunk", title: "Black Rio", pic: "timmaia", p: "Dans les banlieues de Rio, dix mille jeunes dansent sur de la soul. Tim Maia attend des soucoupes volantes. Tom Zé fait de la musique avec une cireuse. Secos & Molhados se maquillent et troublent les généraux. Raul Seixas mélange Elvis et l'accordéon."},
      {ch: "heritiers", title: "Des tambours et des crabes", pic: "science", p: "Olodum fait trembler Salvador. David Byrne sauve Tom Zé de l'oubli. À Recife, Chico Science plante une antenne dans la boue, puis meurt à 30 ans. Ilê Aiyê défile pour dire la beauté des Noirs. Marisa Monte et ses amis vendent des millions de disques."},
      {ch: "aujourdhui", title: "Monsieur le ministre", pic: "ministre", p: "Gilberto Gil devient ministre de la Culture. Elza Soares, à 85 ans, enregistre son disque le plus furieux. De jeunes groupes reprennent le repas là où il s'était arrêté. Os Mutantes remontent sur scène devant des Américains qui connaissent tout par cœur. Le public se lève."}
    ],
    end: "Retiens une chose : on n'est pas obligé de choisir entre sa grand-mère et une guitare électrique."},
  quiz: {
    guitare: {ask: "Contre quoi des musiciens ont-ils défilé à São Paulo, en 1967 ?", options: ["La guitare électrique", "Le prix du café", "La samba", "Le football"], why: "Pour eux, elle représentait l'invasion américaine. Les tropicalistes ont pris la guitare quand même.", proof: "Elles protestent contre la guitare électrique."},
    cymbale: {ask: "Avec quoi ce groupe a-t-il imité une cymbale ?", options: ["Une bombe d'insecticide", "Un couvercle", "Un vélo", "Une machine à écrire"], why: "Faute de matériel, ils bricolaient tout. Même leurs guitares.", proof: "Ils ont utilisé une bombe d'insecticide pour imiter un son de cymbale."},
    terre: {ask: "Qu'est-ce qui inspire à Caetano la chanson Terra, en prison ?", options: ["Une photo de la Terre vue de l'espace", "Un jardin", "Un tremblement de terre", "Une carte au mur"], why: "Il découvre dans un magazine les premières images prises depuis l'espace.", proof: "Caetano voit dans un magazine les premières photos de la Terre prises depuis l'espace"},
    secte: {ask: "Qui a enregistré deux disques pour une secte aux soucoupes volantes ?", why: "Tim Maia a ensuite voulu les faire oublier. Raté : on se les arrache.", proof: "il entre dans une secte qui attend des soucoupes volantes"},
    barbele: {ask: "Pourquoi David Byrne achète-t-il un disque de Tom Zé ?", options: ["À cause de la pochette", "On le lui a conseillé", "Il passait à la radio", "Il était gratuit"], why: "Un fil barbelé sur la pochette. Et une deuxième carrière pour Tom Zé.", proof: "Il achète Estudando o Samba, à cause de la pochette, un fil barbelé."},
    crabe: {ask: "Quel animal est l'emblème de Chico Science ?", options: ["Le crabe", "Le perroquet", "Le jaguar", "Le serpent"], why: "Il vit dans la boue de la mangrove, au bord de Recife.", proof: "Son manifeste parle de crabes avec un cerveau."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Gil et Caetano sont arrêtés", "África Brasil, de Jorge Ben", "Da Lama ao Caos, de Chico Science", "Gil devient ministre"], why: "De la prison au ministère, trente-quatre ans.", proof: "Trente-quatre ans après sa cellule, Gilberto Gil, avec ses dreadlocks et son costume, devient ministre"}
  }
};
export default FR;
