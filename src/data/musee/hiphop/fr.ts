/* HIP-HOP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tout commence en 1973, par une fête dans un immeuble du Bronx. Pas d'orchestre, pas d'argent : deux platines et un micro. Voici comment cette idée est devenue la musique d'une planète entière, étape par étape.",
  learn: ["Ce qu'est un break, et pourquoi tout part de là", "Comment une machine ratée est devenue un son culte", "Ce que le sample a permis, puis coûté", "Pourquoi New York et Los Angeles se sont opposées", "Comment la France est devenue un grand pays du rap"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le hip-hop commence par une fête d'immeuble, avec des invitations écrites à la main. Cinquante ans plus tard, il est entré partout.",
    steps: [
      {ch: "bronx", title: "La fête de Cindy", pic: "herc", p: "Le 11 août 1973, dans le Bronx, DJ Kool Herc fait durer le passage de batterie des disques de funk. On danse, on rime, on peint les métros. Tout le hip-hop est déjà là. Il manque seulement quelqu'un pour l'enregistrer."},
      {ch: "disque", title: "Sur un disque", pic: "sugarhill", p: "En 1979, Rapper's Delight sort le rap du quartier. En 1982, The Message raconte la misère et Planet Rock invite les machines. En France, l'émission de Sidney apprend à danser à toute une génération."},
      {ch: "agedor", title: "L'âge d'or", pic: "rundmc", p: "Run-DMC fait tomber le mur entre rap et rock. Rakim cache ses rimes, Public Enemy empile les samples, Salt-N-Pepa et Queen Latifah prennent le micro. À Compton, N.W.A inquiète le FBI. À New York, De La Soul et A Tribe Called Quest préfèrent le jazz et l'humour."},
      {ch: "cotes", title: "Deux côtes", pic: "nas", p: "Dr. Dre invente le G-funk en Californie, Nas et le Wu-Tang Clan répondent depuis New York. 2Pac et Biggie sont tués. En France, MC Solaar, NTM et IAM trouvent leur propre voix. Le rap n'a plus besoin de l'anglais."},
      {ch: "monde", title: "Tout en haut", pic: "lauryn", p: "Lauryn Hill, OutKast, Missy Elliott et Eminem portent le rap au sommet. J Dilla rend la machine humaine. Diam's donne enfin une voix à beaucoup de filles."},
      {ch: "ecrans", title: "Sans intermédiaire", pic: "orelsan", p: "Avec Internet, plus besoin de magasin. Orelsan, Nekfeu et PNL se font connaître seuls. Le rap devient plus triste, plus chanté. Kendrick Lamar y rassemble toute la musique noire américaine. Une de ses chansons descend dans la rue."},
      {ch: "aujourdhui", title: "Pris au sérieux", pic: "simz", p: "Prix Pulitzer, Super Bowl, Jeux olympiques : les portes s'ouvrent. Little Simz, Tyler, the Creator ou Cardi B montrent qu'il y a mille façons d'en faire. Et tout a commencé par une petite fête de rentrée."}
    ],
    end: "Retiens une chose : avec deux platines et un micro, des jeunes à qui l'on ne donnait rien ont fabriqué la musique la plus écoutée du monde."},
  quiz: {
    break: {ask: "Dans une chanson, quel passage DJ Kool Herc fait-il durer pour les danseurs ?", options: ["Celui où la batterie joue seule", "Le refrain", "Le solo de guitare", "La toute fin"], why: "Avec deux fois le même disque, il transforme quelques secondes en cinq minutes. C'est le point de départ de tout le hip-hop.", proof: "il ne garde que le passage où la batterie joue seule : le break"},
    machine: {ask: "Cette boîte à rythmes donne son battement à Planet Rock. Que lui est-il arrivé à sa sortie ?", options: ["Elle s'est très mal vendue", "Elle a été interdite", "Elle a été volée", "Elle a servi à la radio"], why: "Ses sons étaient jugés trop bizarres. Vendue d'occasion pour pas cher, elle a fini chez ceux qui allaient la rendre célèbre.", proof: "une boîte à rythmes qui s'est très mal vendue : la TR-808"},
    sample: {ask: "Qu'est-ce qu'un sample ?", options: ["Un bout de disque découpé et rejoué", "Une rime cachée dans la phrase", "Un concours de danse", "Un disque sans paroles"], why: "Depuis le procès de 1991, il faut demander l'autorisation avant d'en utiliser un.", proof: "On y enregistre un bout de disque, on le découpe, on le rejoue en tapant sur des carrés."},
    illmatic: {ask: "Qui a commencé à écrire Illmatic à seize ans, à Queensbridge ?", why: "Nas sort l'album à vingt ans. Il se vend peu au début, puis devient l'un des plus admirés du rap.", proof: "Nas a grandi à Queensbridge"},
    grammy: {ask: "En 1999, quel album de hip-hop est le premier sacré album de l'année aux Grammy Awards ?", options: ["The Miseducation of Lauryn Hill", "Illmatic", "Donuts", "The Chronic"], why: "OutKast sera le deuxième, cinq ans plus tard.", proof: "En 1999, The Miseducation of Lauryn Hill est sacré album de l'année aux Grammy Awards."},
    pnl: {ask: "Comment les deux frères de PNL font-ils parler d'eux ?", options: ["Avec des clips, et aucune interview", "Avec une émission de télé", "Avec des affiches dans le métro", "Avec des disques vendus en pizzeria"], why: "Le monde ou rien, filmé en partie dans un quartier de Naples, les rend célèbres en 2015.", proof: "Ils ne donnent aucune interview. À la place, des clips tournés comme des films."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["La fête de Sedgwick Avenue", "Rapper's Delight", "La lettre du FBI à N.W.A", "Le breaking aux Jeux olympiques"], why: "De 1973 à 2024 : une salle d'immeuble, un disque, un scandale, puis la place de la Concorde.", proof: "la danse née sur les breaks de Kool Herc devient une épreuve olympique"}
  }
};
export default FR;
