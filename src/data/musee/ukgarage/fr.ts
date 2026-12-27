/* UK GARAGE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tout commence avec un disque américain que quelqu'un joue trop vite. Londres garde la basse des Caraïbes, la voix de la soul et la patience des gens qui attendent le bus de nuit. Elle change de nom tous les cinq ans. C'est toujours la même musique.",
  learn: ["Ce que l'on a transporté sur un bateau en 1948", "Pourquoi un dimanche matin a changé la musique anglaise", "Combien de secondes avait chaque rappeur de So Solid Crew", "Quel jeu vidéo a servi à composer du grime", "Pourquoi Stormzy portait un gilet pare-lames"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    salon: {ask: "Pourquoi les Antillais de Londres font-ils la fête chez eux ?", options: ["On leur refuse l'entrée des pubs", "Les clubs sont trop loin", "Il pleut tout le temps", "C'est moins bruyant"], why: "Et leurs enceintes venaient de Kingston.", proof: "On leur refuse les chambres, les pubs et souvent la main."},
    amen: {ask: "Combien de temps dure le solo de batterie qui a fait la jungle ?", options: ["Six secondes", "Six minutes", "Une heure", "Vingt et une secondes"], why: "Il était sur une face B de 1969.", proof: "joue un solo de batterie de six secondes sur une face B"},
    pas: {ask: "Que retire-t-on pour créer le 2-step ?", options: ["Un coup de grosse caisse sur deux", "La basse", "Les voix", "Les refrains"], why: "C'est dans le trou que l'on danse.", proof: "enlèvent un coup de grosse caisse sur deux"},
    secondes: {ask: "Pourquoi 21 Seconds s'appelle-t-elle ainsi ?", options: ["C'est le temps donné à chaque rappeur", "C'est la durée du morceau", "C'est l'âge du chanteur", "C'est le numéro du bus"], why: "Ils étaient dix à vouloir rapper.", proof: "chacun aura vingt et une secondes"},
    console: {ask: "À quoi cet objet a-t-il servi à Londres ?", options: ["À composer de la musique", "À pirater la radio", "À ouvrir les portes", "À payer les clubs"], why: "Avec un logiciel vendu au rayon des jeux.", proof: "Beaucoup commencent sur une PlayStation, avec un jeu de musique"},
    bowie: {ask: "Qui gagne le prix Mercury contre le dernier disque de Bowie ?", why: "Skepta, en survêtement noir.", proof: "Konnichiwa gagne le prix Mercury contre le dernier disque de Bowie"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Le carnaval descend dans la rue", "Goldie publie Timeless", "Dizzee Rascal gagne le Mercury", "Dave gagne le Mercury"], why: "Du salon au stade, à travers les mêmes murs.", proof: "Il gagne le Mercury à 21 ans."}
  }
};
export default FR;
