/* AMAPIANO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Aucun producteur célèbre, aucune maison de disques, aucune date de naissance. L'amapiano est arrivé par les minibus et les fêtes de quartier d'Afrique du Sud. Ce que l'on sait est ici. Ce que l'on ignore aussi, car même ses inventeurs ne sont pas d'accord.",
  learn: ["Ce que veut dire le mot", "Quel tambour fait trembler les voitures", "Pourquoi deux villes se disputent la naissance", "Comment un remplacement a lancé une star", "Pourquoi cette musique prend son temps"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Personne ne sait qui a inventé l'amapiano, ni dans quelle rue. On sait seulement que des chauffeurs de minibus l'ont fait écouter à tout un pays, bien avant les radios.",
    steps: [
      {ch: "racines", title: "La liberté lente", pic: "mdu", p: "En 1994, l'Afrique du Sud vote enfin. Le kwaito ralentit la house et fait danser les premiers jeunes libres. Dans les salons, on n'a jamais cessé de jouer du piano. Brenda Fassie règne sur les ondes. Hugh Masekela rentre d'exil avec sa trompette."},
      {ch: "townships", title: "De téléphone en téléphone", pic: "rhodes", p: "Des garçons sans piano dessinent des accords de jazz sur une house très lente. Pas de radio, pas d'auteur connu. Les taxis font le reste. À Durban, le gqom gronde au même moment. On s'échange les morceaux par téléphone, sans titre et sans nom."},
      {ch: "tambour", title: "Le bruit qui manquait", pic: "samthing", p: "Un tambour de bois imité par un logiciel devient une basse. Kabza De Small et DJ Maphorisa en font la musique du pays. Samthing Soweto y ajoute une voix. Black Coffee fait déjà danser Ibiza, d'une seule main. Les vieux messieurs du jazz tendent l'oreille."},
      {ch: "confinement", title: "Danser chez soi", pic: "focalistic", p: "Le pays est enfermé, mais les vidéos sortent. Des jumeaux mixent sur des balcons. Focalistic et Davido réunissent l'Afrique du Sud et le Nigeria. Jerusalema réunit des infirmières et des moines. Plusieurs vedettes meurent beaucoup trop jeunes."},
      {ch: "monde", title: "La remplaçante", pic: "asake", p: "Uncle Waffles remplace un absent et danse devant ses platines. Le monde regarde. Lagos adopte le tambour, et les Sud-Africains demandent que l'on cite leur nom. Mnike reste seize semaines en tête du classement du pays."},
      {ch: "aujourdhui", title: "De l'eau", pic: "sanelly", p: "Tyla gagne le premier Grammy de la chanson africaine. Kelvin Momo revient vers le jazz, d'autres accélèrent. Dans les townships, tout commence encore avec un ordinateur d'occasion. La chanson Tshwala Bam part d'une cour et finit dans les stades, avec Burna Boy lui-même au micro. On danse toujours dans la rue."}
    ],
    end: "Retiens une chose : une musique qui n'est pas pressée finit quand même par arriver partout. Il suffit d'un bon chauffeur."},
  quiz: {
    house: {ask: "Qu'est-ce que le kwaito a gardé de la house ?", options: ["Le rythme, en plus lent", "Les paroles anglaises", "Les violons", "Rien du tout"], why: "La lenteur passera ensuite à l'amapiano.", proof: "passaient trop lentement"},
    mot: {ask: "Que veut dire amapiano ?", options: ["Les pianos", "La nuit", "Le taxi", "La liberté"], why: "C'est du zoulou, tout simplement.", proof: "Amapiano signifie les pianos, en zoulou."},
    bois: {ask: "À quoi ressemble l'ancêtre du log drum ?", options: ["À un tronc creusé et fendu", "À une guitare", "À une flûte", "À une cloche"], why: "L'ordinateur en a fait une basse.", proof: "un tronc creusé et fendu, que l'on frappe"},
    foot: {ask: "Qui était footballeur avant de rapper ?", why: "Focalistic rappe dans l'argot de Pretoria.", proof: "Il était footballeur."},
    remplace: {ask: "Comment Uncle Waffles s'est-elle fait connaître ?", options: ["En remplaçant un DJ absent", "En gagnant un concours", "Au cinéma", "Dans une école"], why: "Une vidéo de la soirée a fait le reste.", proof: "Un DJ se désiste."},
    prix: {ask: "Quelle chanson de Tyla a reçu un Grammy en 2024 ?", options: ["Water", "Mnike", "Jerusalema", "Tanzania"], why: "C'était la première fois que ce prix existait.", proof: "sa chanson s'appelle Water"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Mandela président", "Township Funk", "Les Scorpion Kings", "Uncle Waffles à Coachella"], why: "1994, 2008, 2019, 2023.", proof: "Le samedi, le minibus passe toujours, vitres ouvertes."}
  }
};
export default FR;
