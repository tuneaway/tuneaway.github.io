/* JAPANESE JAZZ en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Dans un sous-sol de Tokyo, vingt personnes sont assises en silence devant deux énormes haut-parleurs. Personne ne parle, c'est interdit. Le Japon n'a pas inventé le jazz. Il a peut-être inventé la meilleure façon de l'écouter.",
  learn: ["Pourquoi l'armée japonaise a fait détruire des banjos", "Comment une pianiste a été découverte dans un club de Ginza", "Ce qu'on boit dans un jazz kissa, et pourquoi on se tait", "Qui a joué sur un piano en flammes", "Comment un pianiste de Sapporo est devenu célèbre après sa mort"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une musique arrivée par bateau, interdite par une armée, puis rapportée par une autre. Au Japon, on ne l'a pas seulement jouée. On l'a écoutée mieux que personne.",
    steps: [
      {ch: "moga", title: "Des tickets pour danser", pic: "moga", p: "Dans les années 1920, on danse au ticket à Osaka et à Tokyo. Noriko Awaya refuse de laver son rouge à lèvres. La guerre fait du saxophone un ennemi. À Shanghai, Fumio Nanri apprend le métier avec des Américains. À la radio, quelques musiciens glissent du swing dans les marches."},
      {ch: "occupation", title: "Boogie-woogie", pic: "kasagi", p: "Shizuko Kasagi rit sur les ruines. Les clubs américains classent les musiciens de A à D. Toshiko Akiyoshi, pianiste de salle de danse, part étudier à Boston. Hampton Hawes joue avec eux après le service. Un bon musicien gagne plus qu'un ministre."},
      {ch: "funky", title: "Silence, on écoute", pic: "blakey", p: "Art Blakey est reçu comme un chef d'État. Dans les jazz kissa, on paie un café et l'on se tait. Coltrane prie à Nagasaki avant de jouer. Le magazine Swing Journal discute des solos à la seconde près."},
      {ch: "elan", title: "Arrêter de recopier", pic: "yamashita", p: "Yosuke Yamashita joue avec les coudes, et une fois dans les flammes. Un petit label enregistre comme on fait de l'horlogerie. Ryo Fukui sort Scenery, et personne ne l'entend. Toshiko Akiyoshi met un tambour de théâtre nô dans son grand orchestre. Un patron de bar nommé Murakami commence à écrire."},
      {ch: "fusion", title: "En costume clair", pic: "watanabe", p: "Sadao Watanabe remplit le Budokan, Casiopea file comme une voiture neuve. Dans les caves, on joue des platines sans disque. Le pays réédite ce que l'Amérique oublie. Blue Note organise un festival au pied du mont Fuji."},
      {ch: "aujourdhui", title: "Un piano fatigué", pic: "hiromi", p: "Hiromi joue debout, Nujabes mêle piano et rap. Une machine offre Ryo Fukui à des millions de gens. Les cafés d'écoute s'ouvrent maintenant dans le monde entier. Dans Blue Giant, un garçon apprend le saxophone au bord d'une rivière gelée."}
    ],
    end: "Retiens une chose : écouter est un métier. Essaie une fois, un disque entier, sans rien faire d'autre."},
  quiz: {
    ticket: {ask: "Comment danse-t-on dans cette salle, en 1930 ?", options: ["Un ticket par danse", "Gratuitement", "Seul, face au mur", "Uniquement en kimono"], why: "Les danseuses étaient payées au ticket. Les meilleures avaient leurs habitués.", proof: "Un ticket, une danse."},
    peterson: {ask: "Qui découvre Toshiko Akiyoshi dans un club, en 1953 ?", options: ["Oscar Peterson", "Louis Armstrong", "Miles Davis", "Akira Kurosawa"], why: "Il prévient aussitôt son producteur, et elle enregistre son premier disque.", proof: "Oscar Peterson, en tournée, l'entend dans un club et prévient son producteur."},
    silence: {ask: "Que fait-on dans un jazz kissa ?", options: ["On écoute des disques, souvent en silence", "On danse", "On apprend le piano", "On achète des nouilles"], why: "Un café, un après-midi de musique, et un patron sévère.", proof: "Dans certains, parler est interdit."},
    feu: {ask: "Qui a joué sur un piano en flammes ?", why: "Yosuke Yamashita, en casque de pompier. Il a recommencé trente-cinq ans plus tard.", proof: "Un homme en casque de pompier s'assoit devant un piano."},
    chat: {ask: "Quel métier Haruki Murakami faisait-il avant d'écrire ?", options: ["Patron d'un bar à jazz", "Accordeur", "Pompier", "Trompettiste"], why: "Le bar s'appelait Peter Cat, comme son chat.", proof: "un jeune patron tient un bar à jazz à Tokyo, avec son chat"},
    youtube: {ask: "Quand Ryo Fukui est-il devenu célèbre dans le monde entier ?", options: ["Après sa mort, grâce à Internet", "Dès 1976", "Aux Jeux olympiques", "Il ne l'est pas"], why: "Scenery avait passé quarante ans presque inaperçu.", proof: "YouTube se met à proposer Scenery à des millions de gens."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les salles de danse d'Osaka", "Tokyo Boogie-Woogie", "Coltrane à Nagasaki", "Hiromi joue aux Jeux de Tokyo"], why: "Un siècle, une guerre, et beaucoup de cafés.", proof: "elle joue seule au milieu du stade, à l'ouverture des Jeux de Tokyo"}
  }
};
export default FR;
