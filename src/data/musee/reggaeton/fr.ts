/* REGGAETON en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Un coup sourd, deux coups secs, et ça recommence. Ce rythme a trente-cinq ans. On l'a saisi dans les magasins, insulté au Sénat, moqué partout. Aujourd'hui, il fait danser la planète entière, et il chante toujours en espagnol.",
  learn: ["Pourquoi l'histoire commence au bord d'un canal", "Comment la police a voulu arrêter une musique", "Qui a dit non au milieu des hommes", "Comment une ville de Colombie a tout relancé", "Ce qu'une île a fait de ses chansons, dans la rue"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On l'a cherché dans les autocars de Panama, on l'a confisqué à Porto Rico, on l'a enterré en 2006. Le reggaeton a répondu à chaque fois par le même rythme.",
    steps: [
      {ch: "panama", title: "Le reggae apprend l'espagnol", pic: "colon", p: "Des enfants d'Antillais, venus creuser le canal, chantent en espagnol sur des disques jamaïcains. En 1990, une chanson dure, Dem Bow, donne la boucle qui portera tout le genre. Les chauffeurs d'autobus passent leurs cassettes à fond. El General monte sur scène en uniforme."},
      {ch: "underground", title: "La cassette interdite", pic: "ivy", p: "Dans les cités de San Juan, DJ Playero et DJ Negro font circuler des cassettes. La police les saisit. Ivy Queen se fait une place parmi les hommes. Le Sénat s'inquiète d'une danse, le perreo. Toute l'île veut aussitôt l'apprendre."},
      {ch: "gasolina", title: "L'allumette", pic: "calle13", p: "En 2004, Daddy Yankee sort Gasolina. Le monde crie un refrain qu'il ne comprend pas. Tego Calderón parle de racisme, et Calle 13 se moque de tout. Une balle perdue avait mis fin à ses rêves de baseball. Le disque entre un jour dans les archives de Washington."},
      {ch: "medellin", title: "Le second souffle", pic: "balvin", p: "Les radios croient la mode finie. À Medellín, J Balvin, Maluma et Nicky Jam ralentissent, adoucissent et repartent, sans passer à l'anglais. Don Omar et Lucenzo ajoutent un mot venu d'Angola, kuduro. La ville, connue pour sa violence, devient une capitale de la musique."},
      {ch: "despacito", title: "Le monde en espagnol", pic: "fonsi", p: "En 2017, Despacito devient la vidéo la plus vue de YouTube. Deux ans plus tard, l'île chasse son gouverneur en dansant le perreo devant la cathédrale. Karol G et Rosalía s'installent. Bad Bunny, encore inconnu, rangeait des courses au supermarché."},
      {ch: "aujourdhui", title: "En haut de l'affiche", pic: "karol2", p: "Bad Bunny gagne le Grammy de l'album de l'année et chante au Super Bowl. Karol G, Young Miko et Villano Antillano changent les règles. Daddy Yankee dit adieu. Sur sa pochette, un petit crapaud menacé rappelle d'où il vient. Le genre que l'on voulait interdire remplit les stades."}
    ],
    end: "Retiens une chose : si tu veux qu'une musique dure, interdis-la à des adolescents."},
  quiz: {
    canal: {ask: "Pourquoi le reggae est-il arrivé au Panama ?", options: ["À cause des ouvriers venus creuser ce canal", "À cause d'un film", "Grâce à une radio américaine", "À cause d'un naufrage"], why: "Beaucoup d'ouvriers étaient jamaïcains. Leurs petits-enfants ont chanté en espagnol.", proof: "des milliers d'Antillais sont venus creuser le canal de Panama"},
    police: {ask: "Que saisissait la police dans les magasins ?", options: ["Des cassettes", "Des guitares", "Des affiches", "Des tambours"], why: "Les paroles étaient jugées obscènes. Tout le monde a voulu les entendre.", proof: "saisit les cassettes, jugées obscènes"},
    harvard: {ask: "Où travaillaient Luny et Tunes avant le succès ?", options: ["À la cantine de Harvard", "Dans une station-service", "Au port de San Juan", "Dans un stade de baseball"], why: "La nuit, ils programmaient les rythmes qui allaient faire danser le monde.", proof: "ils travaillaient à la cantine de l'université Harvard"},
    second: {ask: "Qui a recommencé sa vie à Medellín ?", why: "Nicky Jam avait tout perdu à Porto Rico.", proof: "Il part en Colombie, où l'on se souvient de lui"},
    semaines: {ask: "Combien de semaines Despacito est-elle restée numéro un aux États-Unis ?", options: ["Seize", "Trois", "Cinq", "Cinquante"], why: "C'était alors un record égalé, pour une chanson surtout en espagnol.", proof: "seize semaines de suite aux États-Unis"},
    crapaud: {ask: "Quel animal est devenu célèbre grâce à un disque de Bad Bunny ?", options: ["Un crapaud menacé", "Un perroquet", "Un lapin blanc", "Un requin"], why: "Grâce au disque, beaucoup de gens ont découvert que le sapo concho existait.", proof: "C'est le sapo concho, une espèce de Porto Rico menacée de disparaître."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["El General chante en espagnol", "Gasolina", "Despacito", "Bad Bunny au Super Bowl"], why: "De 1991 à 2026, le même rythme, et toujours la même langue.", proof: "C'est la mi-temps du Super Bowl, le spectacle le plus regardé d'Amérique."}
  }
};
export default FR;
