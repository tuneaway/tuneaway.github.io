/* SALSA en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le mot veut dire sauce. On y met du son cubain, des trombones de New York, de la nostalgie de Porto Rico et beaucoup de piment. La salsa est née loin des plages, dans des immeubles froids, chez des gens qui avaient deux pays et se sentaient étrangers dans les deux.",
  learn: ["Quel petit bout de bois commande tout l'orchestre", "Pourquoi tout s'est joué à New York et non à La Havane", "Comment un label est né dans un coffre de voiture", "Qui a fait entrer la rue et la politique dans la danse", "Où l'on danse la salsa le plus vite du monde"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "La salsa est née loin de chez elle. Des gens qui ne pouvaient plus rentrer ont refait leur île dans une ville froide, avec deux bouts de bois et beaucoup de cuivres.",
    steps: [
      {ch: "cuba", title: "Deux morceaux de bois", pic: "claves", p: "À La Havane, le son réunit les guitares d'Espagne et les tambours d'Afrique. Les claves donnent la règle. Arsenio Rodríguez, aveugle, agrandit l'orchestre. Benny Moré le dirige avec ses pieds. Le soir, on danse dans les jardins des brasseries."},
      {ch: "palladium", title: "Le coin de Broadway", pic: "machito", p: "À New York, Machito et Tito Puente font danser le mambo à des gens que la ville sépare d'habitude. Puis la révolution cubaine coupe les ponts, et Celia Cruz ne rentrera jamais. À la porte, on ne demande ni la couleur ni l'accent."},
      {ch: "barrio", title: "Des disques dans un coffre", pic: "colonlavoe", p: "Johnny Pacheco crée Fania et livre les disques en voiture. Willie Colón, 17 ans, fait gronder son trombone. Héctor Lavoe apporte la voix des campagnes de Porto Rico. Le Bronx brûle, et la musique tient debout."},
      {ch: "fania", title: "Quarante mille personnes", pic: "lavoe", p: "Un mot s'impose, salsa. Les Fania All-Stars remplissent le Yankee Stadium, et le public envahit la pelouse. L'année suivante, Celia Cruz chante à Kinshasa."},
      {ch: "siembra", title: "Des chansons comme des films", pic: "dleon", p: "Rubén Blades écrit des histoires de sept minutes. Le Venezuela et la Colombie répondent avec Oscar D'León, Joe Arroyo et le Grupo Niche. À Cali, on danse plus vite que partout ailleurs. Son disque raconte un voyou, un manteau et une ville entière à la fenêtre."},
      {ch: "romantica", title: "La voix baisse", pic: "marc", p: "Les radios préfèrent les mots doux. Marc Anthony vient des clubs de house et devient le plus grand vendeur du genre. À Cuba, de vieux messieurs oubliés font le tour du monde."},
      {ch: "aujourdhui", title: "Une danse partout", pic: "mondial", p: "Cali se dit capitale mondiale. On apprend la salsa à Quito comme à Tokyo. Celia Cruz a son visage sur une pièce américaine, et les anciens s'en vont un par un."}
    ],
    end: "Retiens une chose : quand on ne peut plus rentrer chez soi, on peut encore demander à un orchestre de le reconstruire, trois coups, puis deux."},
  quiz: {
    clave: {ask: "Que font ces deux bâtons dans l'orchestre ?", options: ["Ils donnent la clé du rythme", "Ils servent à frapper les congas", "Ils tiennent les partitions", "Ils appellent les danseurs"], why: "Trois coups, puis deux : tous les musiciens se règlent dessus.", proof: "Leur rythme vient d'Afrique"},
    pieds: {ask: "Qu'est-ce qui comptait au Palladium ?", options: ["Bien danser", "Être célèbre", "Être riche", "Parler espagnol"], why: "Toutes les origines s'y mélangeaient, ce qui était rare à New York.", proof: "ici, on ne regarde que vos pieds"},
    coffre: {ask: "Où étaient les premiers disques de Fania ?", options: ["Dans le coffre d'une voiture", "Dans une église", "Dans un avion", "Dans une cave de La Havane"], why: "Johnny Pacheco livrait les magasins lui-même.", proof: "avec les disques dans le coffre de sa voiture"},
    yankee: {ask: "Pourquoi le concert du Yankee Stadium s'est-il arrêté ?", options: ["Le public a envahi la pelouse", "Il pleuvait", "Le courant a sauté", "Lavoe était en retard"], why: "C'était pendant un duel de congas.", proof: "le public saute les barrières et envahit la pelouse"},
    courrier: {ask: "Qui a commencé en triant le courrier de Fania ?", why: "Rubén Blades avait aussi un diplôme de droit.", proof: "il trie d'abord le courrier de Fania"},
    khaled: {ask: "D'où vient l'air de Vivir Mi Vida ?", options: ["D'une chanson de Khaled", "D'un chant de Noël", "D'un disque de Tito Puente", "D'une publicité"], why: "Le raï d'Oran est devenu une salsa.", proof: "c'est C'est la vie, du chanteur de raï Khaled"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Celia Cruz quitte Cuba", "Le concert du Yankee Stadium", "Siembra", "La pièce de 25 cents"], why: "La reine de la salsa ouvre et ferme cette histoire, de 1960 à 2024.", proof: "En 2024, les États-Unis gravent son visage et son cri sur une pièce de 25 cents."}
  }
};
export default FR;
