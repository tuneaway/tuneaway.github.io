/* SOUL / R&B en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "La soul commence le dimanche matin, à l'église, et finit le samedi soir, sur une piste de danse. Entre les deux, elle accompagne la lutte des Noirs américains pour leurs droits. Voici l'histoire d'une musique qui parle d'amour et de respect avec la même force.",
  learn: ["Pourquoi chanter une chanson d'amour comme une prière a choqué", "Comment une maison de Detroit est devenue une usine à tubes", "Ce qui sépare le son de Detroit de celui de Memphis", "Comment Marvin Gaye a tenu tête à son patron", "Ce que les voix d'aujourd'hui doivent à l'église"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "La soul commence un dimanche matin, à l'église. Elle garde de ce jour-là une façon de chanter : comme si tout en dépendait.",
    steps: [
      {ch: "gospel", title: "De l'église à la radio", pic: "ray", p: "Au début des années 1950, Ray Charles met l'élan du gospel dans une chanson d'amour. Sam Cooke quitte les chorales, James Brown tombe à genoux. Certains crient au scandale, tous les autres achètent le disque. On remplace le nom de Dieu par celui d'une femme."},
      {ch: "motown", title: "L'usine de Detroit", pic: "supremes", p: "Berry Gordy fabrique des tubes comme des voitures, dans une petite maison. Les Supremes, les Temptations et Marvin Gaye font danser toute l'Amérique, noire et blanche, au moment où la loi les sépare encore. On y apprend aussi à marcher, à saluer et à répondre aux journalistes."},
      {ch: "stax", title: "Le Sud réclame le respect", pic: "aretha", p: "À Memphis et Muscle Shoals, des musiciens noirs et blancs inventent un son plus brut. Otis Redding supplie, Aretha Franklin exige. Avec Respect, une chanson de couple devient la demande de tout un peuple."},
      {ch: "conscience", title: "Les yeux ouverts", pic: "marvin", p: "Marvin Gaye tient tête à son patron pour sortir What's Going On. Stevie Wonder prend le contrôle de sa musique, Curtis Mayfield et Isaac Hayes chantent la fierté. L'album devient plus important que le tube."},
      {ch: "pop", title: "Plus grand que les stades", pic: "michael", p: "Michael Jackson force la porte de MTV, Prince invente son monde, Tina Turner et Whitney Houston remplissent les stades. Les machines remplacent l'orchestre, et la soul devient le R&B."},
      {ch: "neo", title: "La poussière retrouvée", pic: "dangelo", p: "D'Angelo, Erykah Badu et Lauryn Hill mêlent les vieux orgues et le rap. Sharon Jones et Amy Winehouse rejouent les années 1960 avec des histoires d'aujourd'hui. On cherche le grain, pas la perfection."},
      {ch: "aujourdhui", title: "Toujours la même âme", pic: "solange", p: "Frank Ocean, Beyoncé et Solange racontent des vies qu'on taisait. Leon Bridges et Silk Sonic font revivre les anciens sons avec le sourire. Aretha Franklin s'éteint, saluée comme une reine. Son histoire, commencée à l'église, y retourne."}
    ],
    end: "Retiens une chose : une belle voix ne suffit pas. Dans la soul, ce qui compte, c'est que l'on croie celui ou celle qui chante."},
  quiz: {
    scandale: {ask: "Pourquoi I Got a Woman, de Ray Charles, choque-t-elle des croyants ?", options: ["Elle met l'élan du gospel dans une chanson d'amour", "Elle est chantée trop fort", "Elle se moque d'un pasteur", "Elle est jouée sans piano"], why: "Prendre la musique de Dieu pour parler d'une femme, cela ne se faisait pas. C'est pourtant là que naît la soul.", proof: "il prend l'élan du gospel et le met au service d'une femme"},
    usine: {ask: "D'où vient l'idée de travail de Motown ?", options: ["D'une usine de voitures", "D'une église", "D'un cirque", "D'une école de jazz"], why: "Berry Gordy avait travaillé à la chaîne. Il a appliqué la méthode aux chansons.", proof: "Son idée vient de l'usine : une chanson entre par une porte, et elle en ressort terminée."},
    respect: {ask: "Que change Aretha Franklin dans Respect ?", options: ["C'est une femme qui exige le respect", "Elle la chante en français", "Elle enlève la batterie", "Elle la ralentit"], why: "La chanson d'Otis Redding parlait d'un homme. En la retournant, Aretha en fait un hymne.", proof: "Cette fois, c'est une femme qui exige"},
    patron: {ask: "Qui a refusé d'enregistrer autre chose tant que What's Going On n'était pas sortie ?", why: "Marvin Gaye a gagné, et les artistes de Motown ont eu plus de liberté après lui.", proof: "Le chanteur refuse d'enregistrer autre chose tant qu'elle n'est pas sortie."},
    thriller: {ask: "Quel est l'album le plus vendu de l'histoire ?", options: ["Thriller", "Purple Rain", "Private Dancer", "Whitney Houston"], why: "Ses clips ont aussi obligé MTV à ouvrir la porte aux artistes noirs.", proof: "L'album devient le plus vendu de l'histoire."},
    retard: {ask: "Comment jouent les musiciens sur Voodoo, de D'Angelo ?", options: ["Un peu en retard, exprès", "Le plus vite possible", "Sans aucune batterie", "Les yeux bandés"], why: "Ce léger décalage rend la musique vivante. Des centaines d'artistes l'ont copié depuis.", proof: "Ils jouent exprès un peu en retard, comme si l'orchestre titubait."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["I Got a Woman", "Respect, par Aretha Franklin", "What's Going On", "Lemonade, de Beyoncé"], why: "De 1954 à 2016, chaque disque ouvre une porte au suivant.", proof: "En 2016, Beyoncé sort Lemonade sans prévenir"}
  }
};
export default FR;
