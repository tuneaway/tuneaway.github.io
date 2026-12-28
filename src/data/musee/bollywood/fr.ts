/* BOLLYWOOD en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "En Inde, pendant des décennies, une chanson à succès était presque toujours une chanson de film. À l'écran, une star ouvre la bouche. La voix que tu entends est celle de quelqu'un d'autre, debout dans un studio, que personne ne reconnaît dans la rue.",
  learn: ["Pourquoi les acteurs indiens ne chantent pas eux-mêmes", "Quelle voix a été jugée trop fine, puis a régné soixante-dix ans", "Comment une bouteille est devenue un instrument célèbre", "Pourquoi des Russes connaissent Jimmy Jimmy par cœur", "Qui a dansé sur le toit d'un train en marche"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "En Inde, un film qui parle a d'abord été un film qui chante. Depuis presque cent ans, un cinéma immense sert de radio, de bal et de carnet secret à plus d'un milliard de gens.",
    steps: [
      {ch: "parole", title: "Le film qui chante", pic: "saigal", p: "En 1931, Alam Ara contient sept chansons. K. L. Saigal murmure près du micro. En 1935, à Calcutta, on enregistre la voix avant l'image : c'est le playback. À Calcutta, Kismet reste plus de trois ans à l'affiche. Gohar Jaan criait son nom à la fin de ses disques."},
      {ch: "ageor", title: "La voix trop fine", pic: "rajkapoor", p: "On trouve Lata Mangeshkar trop fine, et elle devient la voix du pays. Raj Kapoor fait chanter Moscou. Un ministre bannit ces airs, alors on écoute la radio de Ceylan. Mohammed Rafi sait chanter comme chacun des acteurs. Le mercredi soir, les rues se vident pour le classement."},
      {ch: "couleur", title: "Yahoo !", pic: "helen", p: "Mughal-e-Azam brille de mille miroirs. Shammi Kapoor dévale la neige en hurlant. Helen danse au cabaret, et Asha Bhosle lui prête une voix qui sourit. À Delhi, Lata fait pleurer le Premier ministre."},
      {ch: "rd", title: "L'homme à la bouteille", pic: "asha", p: "R. D. Burman joue du peigne, du verre et de la bouteille. Kishore Kumar refuse de chanter pour le pouvoir et se retrouve interdit d'antenne. Sholay fait vendre des disques de dialogues. Usha Uthup chante le disco en sari de soie."},
      {ch: "disco", title: "Jimmy, Jimmy", pic: "bappi", p: "Nazia Hassan, Bappi Lahiri et Mithun font danser jusqu'en URSS. La cassette met les chansons dans les villages. À Madras, A. R. Rahman invente un son nouveau, la nuit. Kumar Sanu enregistre vingt-huit chansons en une journée."},
      {ch: "aujourdhui", title: "Sur le toit du train", pic: "srk", p: "Shah Rukh Khan danse sur un train. Rahman reçoit deux Oscars, puis Naatu Naatu en gagne un. Arijit Singh chante pour tous les amoureux. Lata et Asha se sont tues. Diljit Dosanjh prouve que l'on peut être célèbre sans film."}
    ],
    end: "Retiens une chose : la personne qui chante n'est presque jamais celle que tu vois. Reste jusqu'au générique, et cherche son nom."},
  quiz: {
    nuit: {ask: "Pourquoi a-t-on tourné ce film surtout la nuit ?", options: ["À cause du bruit des trains", "À cause de la chaleur", "Pour cacher les acteurs", "C'était un film de fantômes"], why: "Un seul micro, une voie ferrée à côté. Il fallait attendre le silence.", proof: "alors on tourne la nuit, entre deux trains"},
    fine: {ask: "Que reproche-t-on à Lata Mangeshkar à ses débuts ?", options: ["Sa voix est trop fine", "Elle danse mal", "Elle est trop vieille", "Elle chante trop fort"], why: "Le producteur a dû le regretter pendant soixante-dix ans.", proof: "Trop fine, dit-il."},
    ceylan: {ask: "Où écoutait-on les chansons de film quand la radio indienne les a interdites ?", options: ["Sur la radio de Ceylan", "Au théâtre", "À la BBC", "Nulle part"], why: "L'île voisine a gagné des millions d'auditeurs.", proof: "Les auditeurs tournent simplement le bouton vers Ceylan"},
    cabaret: {ask: "Qui était la danseuse de tous les cabarets de cinéma ?", why: "Helen, arrivée enfant de Birmanie en fuyant la guerre.", proof: "Elle devient la danseuse de tous les cabarets de cinéma"},
    bouteille: {ask: "Avec quoi R. D. Burman fait-il le rythme de Mehbooba ?", options: ["Des bouteilles", "Des chaussures", "Un moteur", "Des cloches de vache"], why: "On souffle dedans, et on boit un peu pour changer la note.", proof: "Pancham chante lui-même, d'une voix de fauve, sur les fameuses bouteilles"},
    urss: {ask: "Dans quel pays lointain Disco Dancer fait-il un triomphe ?", options: ["En Union soviétique", "Au Brésil", "En Islande", "Au Canada"], why: "Jimmy Jimmy y est toujours chantée dans les mariages.", proof: "Le film fait un triomphe jusqu'en URSS"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Alam Ara fait parler l'écran", "Yahoo ! dans la neige", "Sholay reste cinq ans à l'affiche", "Naatu Naatu gagne l'Oscar"], why: "Près d'un siècle de chansons cachées dans des films.", proof: "En 2023, une chanson en télougou, Naatu Naatu, gagne à son tour l'Oscar"}
  }
};
export default FR;
