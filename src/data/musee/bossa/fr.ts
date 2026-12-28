/* BOSSA NOVA en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le Brésil chantait fort. Un jour, un jeune homme a décidé de murmurer, en jouant de la guitare à sa façon, un peu à côté du temps. En cinq ans, sa petite musique a fait le tour de la Terre. La voici, du carnaval à ton ascenseur.",
  learn: ["Pourquoi João Gilberto a passé des mois dans une salle de bains", "Qui était vraiment la fille d'Ipanema", "Combien a touché la voix la plus célèbre du disque", "Comment chanter sous une dictature", "Pourquoi la bossa nova revient toujours"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On a longtemps cru qu'il fallait chanter fort pour être entendu. Un jeune homme enfermé dans une salle de bains a prouvé le contraire au monde entier.",
    steps: [
      {ch: "samba", title: "Avant le silence, le tambour", pic: "carmen", p: "La samba naît chez Tia Ciata, à Rio, et la police la surveille. La radio la répand. Carmen Miranda part à Hollywood avec des fruits sur la tête. Noel Rosa écrit la ville en étudiant malade. Dorival Caymmi, à Bahia, chante déjà presque seul."},
      {ch: "chambre", title: "Le murmure", pic: "joao", p: "João Gilberto met tout le carnaval dans une guitare et chante presque sans voix. Avec Tom Jobim et Vinicius de Moraes, il enregistre Chega de Saudade en 1958. Chez Nara Leão, on joue doucement, à cause des voisins. Le film Orfeu Negro emporte ces airs jusqu'à Cannes. Le pays construit une capitale toute neuve et se sent léger."},
      {ch: "ipanema", title: "Le monde se retourne", pic: "astrud", p: "Deux amis écrivent La Fille d'Ipanema. À New York, Astrud Gilberto la chante en anglais par hasard. Le disque devient l'album de l'année. Au Brésil, l'armée prend le pouvoir. Sérgio Mendes fait danser les Américains en portugais."},
      {ch: "dictature", title: "Entre les lignes", pic: "chico", p: "Chico Buarque cache ses colères dans des chansons d'amour. Elis Regina et Tom Jobim rient à la fin d'Águas de Março. Sinatra apprend à chanter tout bas. Vinicius chante dans les universités, un verre à la main. Milton Nascimento ajoute les chants d'église de sa région."},
      {ch: "retour", title: "Les adieux", pic: "piano", p: "Le rock prend la place. Vinicius, Elis, puis Jobim s'en vont. João Gilberto ne sort presque plus. À Londres, des DJ font danser sur les vieux disques. Cazuza, rockeur insolent, chante une bossa avant de mourir. L'aéroport de Rio prend le nom de Jobim."},
      {ch: "aujourdhui", title: "Partout", pic: "bebel", p: "Bebel Gilberto ajoute des machines, Laufey un violoncelle. Seu Jorge chante Bowie. En 2016, la chanson d'Ipanema ouvre les Jeux olympiques. João Gilberto meurt en 2019, et l'on apprend toujours ses accords en ligne."}
    ],
    end: "Retiens une chose : baisse la voix, et tu verras les gens s'approcher."},
  quiz: {
    telephone: {ask: "De quoi parle la chanson qui a mis le mot samba sur un disque ?", options: ["Du téléphone", "D'un bateau", "D'un perroquet", "De la neige"], why: "Pelo Telefone veut dire par téléphone. Elle est sur toutes les lèvres au carnaval de 1917.", proof: "Elle s'appelle Pelo Telefone."},
    bains: {ask: "Où João Gilberto met-il au point son style ?", options: ["Dans une salle de bains", "Sur une plage", "Dans un train", "Au stade"], why: "Le carrelage renvoyait le son. Il pouvait entendre le plus petit détail.", proof: "Il s'enferme toute la journée dans la salle de bains avec sa guitare."},
    cachet: {ask: "Combien cette chanteuse a-t-elle touché pour La Fille d'Ipanema ?", options: ["120 dollars", "12 000 dollars", "Un million de dollars", "Un voyage en Italie"], why: "C'était le tarif d'une séance ordinaire, pour l'une des voix les plus connues du siècle.", proof: "Elle touche 120 dollars, le tarif d'une séance."},
    cache: {ask: "À qui s'adresse en secret Apesar de você, de Chico Buarque ?", options: ["Au général au pouvoir", "À sa voisine", "À Frank Sinatra", "À son éditeur"], why: "La censure a cru à une dispute d'amoureux. Le public, lui, a compris.", proof: "Tout le pays comprend que le toi est le général au pouvoir."},
    aeroport: {ask: "Quel lieu de Rio porte le nom de Tom Jobim ?", options: ["L'aéroport international", "Le stade Maracanã", "Un hôpital", "Le jardin zoologique"], why: "Il a d'ailleurs écrit une chanson sur l'arrivée en avion à Rio, Samba do Avião.", proof: "L'aéroport international porte aujourd'hui son nom."},
    bowie: {ask: "Qui a repris David Bowie en portugais, à la guitare ?", why: "Seu Jorge l'a fait pour un film. Bowie a adoré.", proof: "il reprend David Bowie en portugais, à la guitare"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Pelo Telefone", "Chega de Saudade", "Águas de Março avec Elis Regina", "Les Jeux olympiques de Rio"], why: "Un siècle de Brésil, du tambour au murmure.", proof: "Au piano, le petit-fils de Tom Jobim joue La Fille d'Ipanema."}
  }
};
export default FR;
