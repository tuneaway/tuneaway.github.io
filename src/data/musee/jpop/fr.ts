/* J-POP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le Japon est le deuxième marché de la musique au monde, et pendant longtemps, ailleurs, on ne connaissait presque pas ses chansons. Leur histoire commence dans un théâtre, traverse une guerre, passe par des concours télévisés, des machines et des dessins animés. À chaque étape, le Japon prend un son venu d'ailleurs et le transforme jusqu'à ce qu'il n'appartienne plus qu'à lui.",
  learn: ["Comment une pièce de théâtre a lancé la chanson japonaise en 1914", "Quelle chanson japonaise a été numéro 1 en Amérique sous un faux nom", "Pourquoi une idole a posé son micro par terre", "D'où vient le mot J-pop, et ce qu'il désignait au début", "Comment une voix de synthèse a formé les auteurs d'aujourd'hui"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    katioucha: {ask: "D'où vient le premier grand tube japonais, en 1914 ?", options: ["D'une pièce de théâtre", "D'un film muet", "D'une émission de radio", "D'un concours de chant"], why: "Sumako Matsui chantait Katioucha sur scène, au milieu d'une pièce tirée de Tolstoï. La radio, elle, n'arrivera qu'en 1925.", proof: "Au milieu de la pièce, l'actrice principale s'arrête de parler et se met à chanter."},
    boeuf: {ask: "Pourquoi la chanson de Kyu Sakamoto s'appelle-t-elle Sukiyaki en Amérique ?", options: ["Le vrai titre semblait imprononçable", "Elle parle d'un repas de famille", "C'est le vrai nom du chanteur", "L'imprimeur s'est trompé"], why: "Le sukiyaki est un plat de bœuf, sans aucun rapport. La vraie chanson parle de quelqu'un qui retient ses larmes.", proof: "Comme personne ne sait prononcer le titre, on l'appelle Sukiyaki."},
    grandir: {ask: "Pourquoi le public s'attache-t-il autant aux idoles des années 1970 ?", options: ["Il les voit débuter et progresser", "Elles écrivent toutes leurs chansons", "Elles chantent mieux que les autres", "Elles ne passent jamais à la télévision"], why: "Star Tanjo montrait tout : les débuts, les fausses notes, les larmes. On suivait une personne, pas seulement une voix.", proof: "Les téléspectateurs voient les débuts, les fausses notes, les larmes."},
    machine: {ask: "Quelle machine ces trois musiciens essaient-ils au Budokan en 1980 ?", options: ["Une boîte à rythmes", "Un lecteur de CD", "Un karaoké", "Un Walkman"], why: "C'est la TR-808, pas encore en vente. Le hip-hop américain en fera l'un de ses sons préférés.", proof: "Ils y essaient une boîte à rythmes qui n'est pas encore en vente"},
    mot: {ask: "Au début, que désigne le mot J-pop ?", options: ["Des chansons d'ici qui sonnent étranger", "Toutes les chansons du Japon", "Les ballades enka", "Les génériques de dessins animés"], why: "J-Wave passait surtout des disques étrangers. Le mot s'est élargi ensuite, jusqu'à désigner presque tout.", proof: "il désigne seulement ce qui sonne comme l'étranger"},
    record: {ask: "Qui a signé l'album le plus vendu de l'histoire du Japon ?", why: "First Love, sorti le 10 mars 1999, dépasse sept millions d'exemplaires. Utada avait 16 ans.", proof: "il reste l'album le plus vendu du pays"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Sukiyaki numéro 1 en Amérique", "Momoe pose son micro", "First Love", "Hatsune Miku", "Idol, de Yoasobi"], why: "1963, 1980, 1999, 2007, 2023. Soixante ans séparent les deux grands succès mondiaux de cette histoire.", proof: "C'est la première chanson en japonais en tête du classement mondial hors États-Unis."}
  }
};
export default FR;
