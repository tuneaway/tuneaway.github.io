/* K-POP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Tu connais les chorégraphies au millimètre, les couleurs, les cris. Tu connais peut-être moins ce qu'il y a derrière : une guerre, une dictature, une crise économique, et des adolescents qui dorment à huit dans un appartement en attendant leur tour.",
  learn: ["Quelle famille a joué plus de vingt fois à la télévision américaine", "Pourquoi la police avait des ciseaux et une règle", "Qui a eu la plus mauvaise note, puis a tout changé", "Ce que veut dire être trainee", "Pourquoi les fans offrent du riz"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une guerre, un jury et des enfants qui travaillent très dur : la K-pop commence là, bien avant les cheveux roses. Le reste est une affaire de répétition, dans les deux sens du mot.",
    steps: [
      {ch: "trot", title: "Le chocolat des soldats", pic: "kim", p: "Colonie, puis champ de bataille, la Corée chante ses larmes en trot. En 1935, Les Larmes de Mokpo pleurent un pays que l'on n'a plus le droit de nommer. Les Kim Sisters apprennent vingt instruments et partent pour Las Vegas en 1959. Dans les clubs des soldats américains, on apprend le jazz et le rock."},
      {ch: "folk", title: "Les ciseaux", pic: "park", p: "Un général mesure les jupes et relit les chansons. Shin Jung-hyeon refuse de le louer et le paie cher. Rosée du matin, interdite, devient l'hymne des étudiants. Séoul accueille les Jeux en 1988, et l'on respire. Kim Wan-sun s'est entraînée trois ans avant de monter sur scène."},
      {ch: "taiji", title: "La mauvaise note", pic: "taiji", p: "En 1992, un jury se trompe. Seo Taiji fait rapper toute l'école. Trois anciens chanteurs fondent trois maisons, et l'on commence à former des vedettes comme des athlètes. Quand l'économie s'effondre, des grand-mères donnent leurs bagues."},
      {ch: "hallyu", title: "La vague", pic: "cassiopeia", p: "Un feuilleton fait pleurer le Japon. BoA apprend le japonais et prend la tête du classement à quinze ans. Les fans s'organisent, envoient du riz et choisissent une couleur. Des procès dévoilent des contrats de treize ans."},
      {ch: "gangnam", title: "Le cheval invisible", pic: "psy", p: "Neuf filles dansent au centimètre près. Psy se moque des nouveaux riches et dépasse le milliard de vues. Dans une petite chambre, sept garçons écrivent. YouTube doit refaire son compteur. À Paris, des jeunes dansent devant le Louvre."},
      {ch: "aujourdhui", title: "L'armée violette", pic: "bts", p: "BTS est premier en Amérique. Blackpink ferme les festivals. Les fans traduisent, votent et demandent des comptes. Un groupe de dessin animé gagne à son tour. On parle enfin, un peu, de ceux qui vont mal."}
    ],
    end: "Retiens une chose : derrière une danse parfaite, il y a quelqu'un qui a eu une mauvaise note, et qui est revenu le lendemain."},
  quiz: {
    chocolat: {ask: "Comment les Kim Sisters étaient-elles d'abord payées ?", options: ["En chocolat et en whisky", "En dollars", "En disques", "Elles ne l'étaient pas"], why: "Leur mère échangeait le whisky contre du riz.", proof: "On les paie en chocolat et en whisky."},
    regle: {ask: "Que mesurait la police dans les rues de Séoul ?", options: ["La longueur des jupes", "La taille des guitares", "Le volume des radios", "Les trottoirs"], why: "Et elle coupait les cheveux jugés trop longs.", proof: "mesure avec une règle la distance entre un genou et une jupe"},
    note: {ask: "Quelle note son groupe reçoit-il à la télévision, en 1992 ?", options: ["La plus mauvaise de la soirée", "La meilleure", "Aucune, il est interdit", "Dix sur dix"], why: "Deux jours plus tard, toutes les écoles en parlaient.", proof: "Ils ont la plus mauvaise note de la soirée."},
    riz: {ask: "Qu'est-ce que les fans offrent pour aider les plus pauvres ?", why: "Des sacs de riz décorés de rubans, donnés à des associations.", proof: "les fans envoient du riz, par sacs entiers, pour les plus pauvres"},
    milliard: {ask: "Quel record Gangnam Style bat-il en décembre 2012 ?", options: ["Un milliard de vues", "Le clip le plus long", "Le plus cher", "Le premier en couleur"], why: "C'était la première vidéo à y arriver.", proof: "c'est la première vidéo de l'histoire à dépasser un milliard de vues"},
    army: {ask: "Que font les fans de BTS, l'ARMY ?", options: ["Ils traduisent, votent et donnent", "Ils font leur service militaire", "Ils jouent dans les clips", "Ils écrivent les chansons"], why: "Une organisation mondiale, sans bureau.", proof: "traduisent chaque mot en quarante langues, votent, donnent, corrigent les journalistes"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les Kim Sisters partent pour Las Vegas", "Rosée du matin est interdite", "Seo Taiji passe à la télévision", "Dynamite est numéro un aux États-Unis"], why: "Soixante ans entre deux conquêtes de l'Amérique.", proof: "Dynamite est numéro un aux États-Unis, une première pour un groupe coréen"}
  }
};
export default FR;
