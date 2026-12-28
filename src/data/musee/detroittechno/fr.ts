/* DETROIT TECHNO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Prends une ville construite pour l'automobile. Retire les usines, laisse les machines. Trois amis de lycée y ont imaginé une musique sans passé, faite avec des appareils que personne ne voulait. Le monde l'a adoptée. Detroit, elle, a mis longtemps à le savoir.",
  learn: ["Ce que les chaînes d'usine ont à voir avec la techno", "Quel animateur de radio faisait atterrir un vaisseau", "D'où vient le mot techno", "Pourquoi un groupe refusait de montrer son visage", "Ce que cachait un coffre-fort de Berlin"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une ville a fabriqué des voitures, puis des chansons, puis des ruines. De tout cela, trois lycéens ont tiré la musique du futur.",
    steps: [
      {ch: "motor", title: "La ville-moteur", pic: "famille", p: "Detroit vit de l'automobile, et Motown y fabrique des tubes comme des voitures. Après les émeutes de 1967, les habitants, les usines et Motown s'en vont. Il reste des machines et du silence. Le futur commence là."},
      {ch: "belleville", title: "Une radio et un lac", pic: "atkins", p: "Juan Atkins, Derrick May et Kevin Saunderson se connaissent au lycée. À la radio, Mojo mélange Prince et Kraftwerk. En 1981, Atkins forme Cybotron. La nuit, sous les couvertures, on rêve de vaisseaux."},
      {ch: "techno", title: "Le mot est trouvé", pic: "may", p: "Chacun crée sa marque, dans la même rue. Strings of Life et Big Fun font danser l'Europe. En 1988, une compilation anglaise donne au genre son nom, techno. Chez eux, personne ne les reconnaît dans la rue."},
      {ch: "resistance", title: "Sans visage", pic: "ur", p: "Underground Resistance refuse les photos et les grandes maisons de disques. À Berlin, juste après le Mur, le Tresor adopte cette musique dans une ancienne chambre forte. Le duo Drexciya invente un peuple sous la mer."},
      {ch: "ruines", title: "Danser chez Packard", pic: "craig", p: "On fait la fête dans une usine abandonnée. Carl Craig, Moodymann, Theo Parrish et Kelli Hand ramènent le jazz, la soul et la patience. Jeff Mills publie The Bells. La police finit par arriver, et la fête change simplement de bâtiment."},
      {ch: "festival", title: "Enfin prophètes", pic: "model", p: "En 2000, un festival gratuit réunit une foule immense au bord du fleuve. Jeff Mills joue avec des orchestres. Les fils de Saunderson apprennent le métier. La ville découvre ce qu'elle avait inventé."},
      {ch: "aujourdhui", title: "La gare a rouvert", pic: "minx", p: "Detroit fait faillite en 2013, puis se relève doucement. DJ Minx tient enfin la tête d'affiche. Juan Atkins meurt en octobre 2026. Un petit musée de la ville raconte enfin leur histoire, avec leurs machines dans des vitrines."}
    ],
    end: "Retiens une chose : la techno n'est pas une musique froide. Elle a été faite par des gens qui avaient besoin d'imaginer demain, dans une ville où l'on parlait surtout d'hier."},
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
