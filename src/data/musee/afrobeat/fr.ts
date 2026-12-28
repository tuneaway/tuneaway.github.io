/* AFROBEAT en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Un morceau d'afrobeat peut durer une demi-heure. La basse tourne, les cuivres attendent, et au bout de dix minutes un homme se met à insulter le gouvernement. Voici son histoire, et celle du pays qui a dansé avec lui.",
  learn: ["Pourquoi les bals d'Afrique de l'Ouest jouaient des valses", "Où Fela a découvert qu'il était africain", "Ce qui s'est passé le 18 février 1977", "Pourquoi il fallait quatre batteurs pour en remplacer un", "La différence entre afrobeat et afrobeats"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Une musique de bal a appris l'histoire de l'Afrique en Amérique, puis elle est rentrée dire la vérité à des généraux. Cela a duré vingt minutes par chanson.",
    steps: [
      {ch: "highlife", title: "La grande vie", pic: "talking", p: "Au Ghana et au Nigeria, des fanfares, des guitares et des rythmes cubains donnent le highlife. E. T. Mensah joue avec Louis Armstrong. En 1957, le Ghana est libre. Ceux qui n'ont pas de quoi entrer écoutent par la fenêtre. Un tambour sait presque parler."},
      {ch: "lagos", title: "Le mauvais élève", pic: "tonyallen", p: "Fela Ransome-Kuti devait étudier la médecine. Il choisit la trompette. À Lagos, il rencontre Tony Allen, un batteur qui joue comme quatre. Sa mère fait plier les rois. La soul de James Brown balaie tout, et il sent qu'il est en train de perdre."},
      {ch: "kalakuta", title: "La république dans la cour", pic: "panthers", p: "Aux États-Unis, Sandra Smith lui fait lire Malcolm X. Il rentre, change de nom et invente l'afrobeat. Sa maison se déclare indépendante. Une guitare répète trois notes, les cuivres entrent d'un coup, et la voix se fait attendre. Ginger Baker traverse le Sahara pour en être."},
      {ch: "combat", title: "La maison brûlée", pic: "ade", p: "Il chante Zombie, et l'armée brûle sa maison. Sa mère en meurt. Il porte un cercueil chez le général. Quand il s'en va, en 1997, un million de personnes marchent. On l'arrête environ deux cents fois. King Sunny Adé fait voyager une musique plus douce, la juju."},
      {ch: "monde", title: "Les fils et les cousins", pic: "femi", p: "Femi et Seun reprennent le flambeau. À Brooklyn, Antibalas joue vingt minutes sans s'arrêter. Une comédie musicale gagne trois Tony Awards. Tony Allen, installé en France, joue avec tout le monde."},
      {ch: "aujourdhui", title: "Une lettre de plus", pic: "burna", p: "Les afrobeats, au pluriel, font danser le monde avec Burna Boy, Wizkid et Tems. À Londres, Kokoroko garde les cuivres. À Lagos, le Shrine ne dort pas. Ezra Collective gagne un grand prix britannique, et Fela reçoit enfin un Grammy."}
    ],
    end: "Retiens une chose : si tu as quelque chose de grave à dire, fais d'abord danser les gens pendant dix minutes."},
  quiz: {
    fenetre: {ask: "D'où vient le mot highlife ?", options: ["De ceux qui regardaient les clubs chics de la rue", "D'une marque de radio", "D'une montagne du Ghana", "D'un film américain"], why: "Ils n'avaient pas les moyens d'entrer. La musique, elle, a fini par sortir.", proof: "Ils appellent ça la high life, la grande vie."},
    medecine: {ask: "Que devait étudier Fela à Londres ?", options: ["La médecine", "Le droit", "La peinture", "L'aviation"], why: "Deux de ses frères sont devenus médecins. Lui a choisi la trompette.", proof: "Un jeune Nigérian débarque pour étudier la médecine."},
    sandra: {ask: "Où cet homme a-t-il découvert l'histoire de l'Afrique ?", options: ["À Los Angeles", "À Lagos", "À Londres", "Au Caire"], why: "C'est Sandra Smith, une ancienne des Black Panthers, qui lui a prêté les livres.", proof: "Fela découvre en Amérique qu'il ne connaît rien de l'histoire de l'Afrique."},
    zombie: {ask: "À qui Fela compare-t-il les soldats, dans une chanson ?", options: ["À des zombies", "À des moutons", "À des robots", "À des perroquets"], why: "Ils n'obéissent qu'aux ordres. La réponse de l'armée a été terrible.", proof: "Il y compare les soldats à des morts-vivants"},
    quatre: {ask: "Sur quelle image vois-tu le batteur qu'il a fallu remplacer par quatre autres ?", why: "Tony Allen, l'inventeur du rythme de l'afrobeat, avec Damon Albarn et Flea.", proof: "on raconte qu'il a fallu quatre batteurs pour faire le même travail"},
    pluriel: {ask: "Les afrobeats, au pluriel, c'est quoi ?", options: ["La pop d'aujourd'hui du Nigeria et du Ghana", "L'orchestre de Fela", "Une danse de Cuba", "Un instrument"], why: "Un petit s, et on passe de l'orchestre à l'ordinateur.", proof: "Les afrobeats, au pluriel, c'est la pop du Nigeria et du Ghana d'aujourd'hui"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["L'indépendance du Ghana", "Fela crée la république de Kalakuta", "Fela! ouvre à Broadway", "Essence entre dans le classement américain"], why: "D'une fenêtre d'Accra aux stades du monde.", proof: "fait entrer pour la première fois une chanson nigériane dans le grand classement américain"}
  }
};
export default FR;
