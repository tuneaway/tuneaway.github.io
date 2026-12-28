/* DETROIT TECHNO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Prends une ville construite pour l'automobile. Retire les usines, laisse les machines. Trois amis de lycée y ont imaginé une musique sans passé, faite avec des appareils que personne ne voulait. Le monde l'a adoptée. Detroit, elle, a mis longtemps à le savoir.",
  learn: ["Ce que les chaînes d'usine ont à voir avec la techno", "Quel animateur de radio faisait atterrir un vaisseau", "D'où vient le mot techno", "Pourquoi un groupe refusait de montrer son visage", "Ce que cachait un coffre-fort de Berlin"],
  chapters: RECIT, archives: CARTELS,
  quiz: {
    vaisseau: {ask: "Que faisait l'animateur Mojo chaque soir ?", options: ["Il faisait atterrir un vaisseau", "Il lisait les résultats du football", "Il chantait en allemand", "Il vendait des voitures"], why: "Les auditeurs allumaient leurs phares pour le guider.", proof: "un animateur mystérieux annonce l'atterrissage du vaisseau-mère"},
    lycee: {ask: "Où les trois inventeurs se sont-ils connus ?", options: ["Au lycée de Belleville", "À l'usine Ford", "Dans un club de Berlin", "À l'armée"], why: "Belleville est à une demi-heure de Detroit.", proof: "sont parmi les rares élèves noirs du lycée de Belleville"},
    nom: {ask: "Qui a choisi le mot techno pour le disque de 1988 ?", options: ["Juan Atkins", "Un journaliste allemand", "Berry Gordy", "Le maire de Detroit"], why: "On avait pensé à house music de Detroit.", proof: "non, nous, on appelle ça techno"},
    coffre: {ask: "Dans quoi le Tresor s'est-il installé ?", options: ["Une chambre forte", "Une église", "Un aéroport", "Une piscine"], why: "C'était celle d'un grand magasin détruit.", proof: "l'ancienne chambre forte d'un grand magasin"},
    mask: {ask: "Quel groupe refusait de montrer son visage ?", why: "Mad Mike Banks n'accepte ni photo ni interview.", proof: "Il refuse les photos et les interviews, et joue le visage couvert."},
    usine: {ask: "Où dansait-on en secret dans les années 1990 ?", options: ["Dans l'usine Packard", "Dans la gare", "Au musée d'art", "Sur le pont du Canada"], why: "L'adresse circulait au dernier moment.", proof: "L'usine Packard s'étire sur plus d'un kilomètre."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Premier disque de Cybotron", "Ouverture du Tresor", "Premier festival de Detroit", "Réouverture de la gare"], why: "1981, 1991, 2000, 2024.", proof: "Ford a restauré la gare."}
  }
};
export default FR;
