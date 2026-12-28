/* ANATOLIAN ROCK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Prends un luth à long manche joué par les bergers et les poètes. Prends une guitare électrique, des cheveux longs et une envie de changer le monde. Mets le tout dans un minibus sur les routes de Turquie. Ça sonne comme nulle part ailleurs.",
  learn: ["Pourquoi un poète aveugle a marché jusqu'à Ankara", "Quel journal a inventé un genre musical par concours", "Comment on électrifie un luth de village", "Qui a perdu sa nationalité à cause de ses chansons", "Comment des Néerlandais ont relancé tout ça"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Un poète aveugle marche trois mois avec un luth. Quarante ans plus tard, quelqu'un branche ce luth dans un ampli. Tout le rock anatolien tient entre ces deux gestes.",
    steps: [
      {ch: "ashik", title: "Le poète aveugle", pic: "veysel", p: "Aşık Veysel part à pied lire son poème à Ankara. Le nouveau pays change d'alphabet et de chapeau, mais envoie des savants récolter les chansons des villages. Le saz garde des notes cachées entre celles du piano. À la radio, on interdit un temps la musique orientale."},
      {ch: "concours", title: "Le micro d'or", pic: "cem", p: "En 1965, un journal organise un concours : du turc, avec des guitares. Cem Karaca chante un vieux poème comme une tragédie. Erkin Koray branche un bağlama. Tülay German avait montré le chemin avec une chanson de mariée épuisée. On part en tournée dans le même autobus."},
      {ch: "anadolupop", title: "Des Mongols en minibus", pic: "manco", p: "Les Moğollar parcourent l'Anatolie et gagnent un prix à Paris. Barış Manço raconte des histoires sur des riffs. Trois frères scient leurs instruments. On danse sur des mesures de sept ou neuf temps. Des étudiants sont pendus."},
      {ch: "tension", title: "Des chansons qui brûlent", pic: "edip", p: "Selda chante la colère des pauvres sur des synthétiseurs. Un apprenti de garage met sa belle chemise pour rien. Dans les minibus, on préfère l'arabesque. Des millions de paysans construisent leur maison en une nuit. Dans la rue, on se tire dessus. Edip Akbayram et Ruhi Su chantent pour les ouvriers."},
      {ch: "silence", title: "Les bottes", pic: "evren", p: "En 1980, l'armée prend le pouvoir. Selda est emprisonnée, Cem Karaca perd sa nationalité. Barış Manço, à la télévision, devient l'ami de tous les enfants. Des familles enterrent leurs disques. Neşet Ertaş joue dans les mariages de Berlin."},
      {ch: "aujourdhui", title: "Le luth revient", pic: "altin", p: "Des rappeurs américains découpent Selda. À Amsterdam, Altın Gün rejoue les vieux airs. Gaye Su Akyol rêve en cape, et les Moğollar remplissent encore des théâtres. BaBa ZuLa descend jouer au milieu de la foule. Une chanson vieille de deux siècles fait lever les bras en Bretagne."}
    ],
    end: "Retiens une chose : une chanson que l'on enterre dans un jardin finit par pousser."},
  quiz: {
    pied: {ask: "Comment cet homme est-il allé à Ankara, en 1933 ?", options: ["À pied, en trois mois", "En train", "À cheval", "En avion"], why: "Il voulait lire un poème. Un journal l'a finalement publié.", proof: "Il part à pied, avec un ami. Il mettra trois mois."},
    journal: {ask: "Qui organise le Micro d'or ?", options: ["Un journal", "L'armée", "Une école", "Une marque de guitares"], why: "Hürriyet cherchait des lecteurs. Il a trouvé une musique.", proof: "Le journal imprime un disque des finalistes et envoie tout le monde en bus à travers le pays."},
    scie: {ask: "Qu'ont fabriqué les 3 Hür-El ?", options: ["Une guitare et un saz collés ensemble", "Un minibus", "Un micro d'or", "Une batterie en bois d'olivier"], why: "Deux manches, un seul corps, et une scie.", proof: "une guitare et un saz collés ensemble"},
    chemise: {ask: "De quoi parle Tamirci Çırağı ?", options: ["D'un apprenti amoureux d'une cliente", "D'un berger et de son chien", "D'un voyage en Inde", "D'un général"], why: "Elle ne le voit pas. Il remet son bleu de travail.", proof: "un apprenti de garage tombe amoureux d'une cliente riche"},
    exil: {ask: "Qui a perdu sa nationalité et vécu en exil en Allemagne ?", why: "Cem Karaca, de 1979 à 1987.", proof: "En 1983, on lui retire sa nationalité."},
    annonce: {ask: "Comment Altın Gün a-t-il trouvé ses chanteurs ?", options: ["Par une annonce sur Internet", "Dans un mariage", "À la télévision turque", "En prison"], why: "Un bassiste néerlandais cherchait des voix turques.", proof: "Il passe une annonce sur Internet pour trouver des chanteurs turcs."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Veysel marche vers Ankara", "Le concours du Micro d'or", "Le coup d'État militaire", "L'album de Selda est réédité"], why: "Un aller-retour entre le village et le monde.", proof: "En 2006, un petit label anglais réédite l'album de Selda."}
  }
};
export default FR;
