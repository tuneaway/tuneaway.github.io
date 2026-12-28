/* AMAPIANO en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Aucun producteur célèbre, aucune maison de disques, aucune date de naissance. L'amapiano est arrivé par les minibus et les fêtes de quartier d'Afrique du Sud. Ce que l'on sait est ici. Ce que l'on ignore aussi, car même ses inventeurs ne sont pas d'accord.",
  learn: ["Ce que veut dire le mot", "Quel tambour fait trembler les voitures", "Pourquoi deux villes se disputent la naissance", "Comment un remplacement a lancé une star", "Pourquoi cette musique prend son temps"],
  chapters: RECIT, archives: CARTELS,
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
