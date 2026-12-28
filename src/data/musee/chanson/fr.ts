/* CHANSON FRANÇAISE en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "En France, on demande souvent d'abord : que disent les paroles ? Du cabaret où l'on insultait les clients jusqu'aux Jeux olympiques, voici l'histoire d'une musique où le texte tient le premier rôle, et où il a souvent fait scandale.",
  learn: ["Pourquoi un chanteur insultait ses clients", "Comment la radio a fait de Trenet une star", "Pourquoi Boris Vian a été interdit d'antenne", "Ce qu'une chanson a changé entre la France et l'Allemagne", "Comment le rap est entré dans la chanson"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une chanson française, c'est quelqu'un qui te parle de tout près. Depuis cent quarante ans, seule la porte change : un cabaret, une radio, un téléphone.",
    steps: [
      {ch: "cafconc", title: "Entrez, tas de mufles !", pic: "bruant", p: "À Montmartre, Aristide Bruant insulte ses clients et chante les gens de la rue. Dans les cafés-concerts, Yvette Guilbert et Mayol se créent une silhouette. La chanson se vend sur une feuille, au coin de la rue."},
      {ch: "radio", title: "Une voix dans la cuisine", pic: "piaf", p: "La radio et le micro entrent dans les maisons. Charles Trenet écrit ses propres chansons, légères et folles. Édith Piaf, trouvée dans la rue, fait taire les salles. Joséphine Baker et Tino Rossi sont connus de tous."},
      {ch: "rivegauche", title: "Des caves et des poètes", pic: "greco", p: "Après la guerre, Juliette Gréco chante des écrivains. Boris Vian se fait interdire. Georges Brassens et Léo Ferré prouvent qu'un poème peut tenir avec une guitare. Yves Montand emporte Les Feuilles mortes jusqu'en Amérique. On se serre à quarante dans une cave."},
      {ch: "yeye", title: "Les poètes et les copains", pic: "hardy", p: "Johnny Hallyday et Françoise Hardy parlent aux adolescents. Au même moment, Brel, Aznavour et Barbara écrivent leurs plus grandes chansons. Göttingen réconcilie deux pays."},
      {ch: "annees70", title: "Cheveux longs et paillettes", pic: "sylvestre", p: "Gainsbourg et Birkin font scandale. Claude François danse le samedi soir. Anne Sylvestre, Barbara et Renaud disent ce que la télévision évite. Véronique Sanson change le son du piano. Dalida passe au disco. On chante aussi dans les usines en grève."},
      {ch: "variete", title: "La bande FM", pic: "souchon", p: "Les radios libres ouvrent grand la porte. Goldman, Daho et Bashung plaisent chacun à leur façon. MC Solaar et IAM font entrer le rap dans la famille. En 1996, un quota protège les chansons en français."},
      {ch: "aujourdhui", title: "Danser sur des chansons tristes", pic: "aya", p: "Stromae fait danser le chagrin. Aya Nakamura invente des mots et chante aux Jeux de Paris. Zaho de Sagazan pleure en dansant. Barbara Pravi et Clara Luciani prennent le relais. Les Jeux de 2024 réunissent tout le monde."}
    ],
    end: "Retiens une chose : à chaque époque, quelqu'un a dit que ce n'était plus de la chanson. À chaque époque, quelqu'un d'autre la fredonnait déjà."},
  quiz: {
    insultes: {ask: "Comment cet homme a-t-il lancé son cabaret ?", options: ["En insultant ses clients", "En offrant à boire", "En interdisant la musique", "En chantant en latin"], why: "Un soir raté, trois clients, et une colère qui devient une marque de fabrique.", proof: "Vexé, Bruant les traite de tous les noms. Ils adorent"},
    mome: {ask: "Où Louis Leplée découvre-t-il Édith Piaf ?", options: ["Dans la rue", "À la radio", "Dans une école", "À l'Opéra"], why: "Il lui donne aussi son nom : la môme Piaf, le petit moineau.", proof: "entend une jeune femme chanter dans la rue"},
    deserteur: {ask: "Qui a écrit Le Déserteur, interdite à la radio ?", why: "Boris Vian y refuse poliment de faire la guerre. En 1954, c'est explosif.", proof: "il écrit Le Déserteur, une lettre au président"},
    goettingen: {ask: "Pourquoi Barbara écrit-elle Göttingen ?", options: ["L'accueil des étudiants allemands l'a émue", "Elle y est née", "Une radio l'a payée", "Elle a perdu un pari"], why: "Cachée enfant pendant la guerre, elle tend la main la première. La chanson est étudiée en Allemagne.", proof: "Émue, elle prolonge son séjour et écrit une chanson sur les enfants de là-bas"},
    myway: {ask: "Quelle chanson de Claude François est devenue My Way ?", options: ["Comme d'habitude", "Alexandrie Alexandra", "Le Téléphone pleure", "Belles ! Belles ! Belles !"], why: "Les paroles anglaises racontent tout autre chose : un homme fier de sa vie.", proof: "Il a coécrit Comme d'habitude, l'histoire d'un couple usé."},
    quota: {ask: "Que doivent faire les radios françaises depuis 1996 ?", options: ["Passer au moins 40 % de chansons en français", "Ne passer que du rock", "Fermer à minuit", "Chanter la météo"], why: "La règle a surtout aidé une musique toute jeune : le rap français.", proof: "les radios françaises doivent passer au moins quarante pour cent de chansons en français"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Bruant ouvre le Mirliton", "Trenet chante Y a d'la joie", "Barbara chante à Göttingen", "Aya Nakamura chante aux Jeux de Paris"], why: "Près de cent quarante ans de mots, et le même reproche : mal parler.", proof: "Le 26 juillet 2024, elle chante Aznavour avec la Garde républicaine"}
  }
};
export default FR;
