/* GOSPEL en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Une voix lance une phrase, trente autres lui répondent, et les murs tremblent. Le gospel a payé une université, lancé le rock et accompagné une révolution. On peut y croire ou non : personne n'y résiste assis.",
  learn: ["Comment neuf étudiants ont sauvé leur école en chantant", "Pourquoi le père du gospel venait des bars", "Qui jouait de la guitare électrique à l'église avant Elvis", "Ce qu'une chanteuse a crié à Martin Luther King", "Comment un disque de paroisse a fait le tour du monde"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    ecole: {ask: "Pourquoi ces étudiants sont-ils partis chanter en 1871 ?", options: ["Pour sauver leur université", "Pour gagner un concours", "Pour fuir la guerre", "Pour tourner un film"], why: "Leurs tournées ont payé un bâtiment entier, Jubilee Hall.", proof: "L'école n'a plus un sou."},
    dorsey: {ask: "Que jouait Thomas Dorsey avant le gospel ?", options: ["Du blues", "De l'opéra", "Du tango", "Des marches militaires"], why: "Il s'appelait alors Georgia Tom.", proof: "il joue du blues au piano dans des fêtes louches"},
    guitare: {ask: "Qui a mis la guitare électrique dans le gospel ?", why: "Sister Rosetta Tharpe a inspiré les pionniers du rock.", proof: "Elle pince ses cordes, tord les notes, lève le bras."},
    refus: {ask: "Que refusait toujours Mahalia Jackson ?", options: ["De chanter du blues", "De voyager", "De chanter le dimanche", "D'être photographiée"], why: "Elle disait que le gospel lui donnait de l'espoir.", proof: "On lui propose souvent de chanter du blues, pour beaucoup d'argent. Elle refuse toujours."},
    reve: {ask: "Qu'aurait-elle crié à Martin Luther King ?", options: ["Parle-leur du rêve", "Parle plus fort", "Il faut partir", "Chante avec moi"], why: "Il a laissé ses feuilles et improvisé la suite.", proof: "elle lui lance alors : parle-leur du rêve, Martin !"},
    clap: {ask: "Pourquoi le film d'Aretha est-il resté caché si longtemps ?", options: ["On ne pouvait pas caler le son", "Il avait brûlé", "Il était trop long", "Personne ne l'avait développé"], why: "Il est sorti en 2018, après sa mort.", proof: "impossible de caler le son sur l'image"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les Jubilee Singers partent en tournée", "Take My Hand, Precious Lord", "La marche sur Washington", "Oh Happy Day dans le monde entier"], why: "1871, 1932, 1963, 1969.", proof: "Mavis Staples a chanté pour King."}
  }
};
export default FR;
