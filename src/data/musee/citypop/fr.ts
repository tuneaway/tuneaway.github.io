/* CITY POP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Une route au bord de la mer, une décapotable, des néons roses, un soda glacé. Beaucoup de gens sont nostalgiques de ce Tokyo-là sans y avoir jamais vécu. Même au Japon, il n'a duré que quelques années. La musique, elle, a fait un détour de trente ans.",
  learn: ["Pourquoi des Japonais se disputaient pour chanter en japonais", "Comment un petit appareil bleu a changé la ville", "Ce qu'est une bulle, et pourquoi elle éclate", "Pourquoi ces disques valaient deux euros", "Comment Plastic Love a trouvé ton téléphone"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On a pris cette musique pour un décor de publicité, et on l'a jetée avec le décor. Trente ans plus tard, une machine l'a repêchée par erreur. Elle n'avait pas une ride.",
    steps: [
      {ch: "rock", title: "Une langue pour le rock", pic: "hosono", p: "Tokyo se reconstruit pour les Jeux de 1964. Les guitares envahissent les lycées. Happy End prouve en 1971 que l'on peut chanter du rock en japonais. Ils partent voir la Californie, et en reviennent avec sa lumière. Le train le plus rapide du monde relie Osaka en quatre heures."},
      {ch: "groove", title: "Le garçon des harmonies", pic: "kissa", p: "Tatsuro Yamashita chante toutes les voix de ses disques. Hosono et ses amis jouent sur ceux des autres. On parle de route, de téléphone et de pluie. Des cafés silencieux servent des disques trop chers pour les étudiants. Yumi Matsutoya remplace les larmes par des images."},
      {ch: "walkman", title: "La ville dans les oreilles", pic: "walkman", p: "En 1979, Sony invente la promenade en musique. Ride on Time vient d'une publicité. Yellow Magic Orchestra s'habille en rouge et tape ses notes en chiffres. Miki Matsubara ouvre une porte, à minuit."},
      {ch: "bulle", title: "L'averse d'argent", pic: "kadomatsu", p: "Le terrain vaut de l'or et les studios ne comptent plus leurs heures. En 1984, Mariya Takeuchi enregistre Plastic Love. Presque personne ne la remarque. La cassette tourne dans la voiture, sur les autoroutes suspendues. Le disque compact arrive."},
      {ch: "oubli", title: "Le carton sous l'escalier", pic: "sakamoto", p: "La bulle éclate. On vend ses disques pour cent yens. Quelques DJ se baissent. Yamashita, lui, revient chaque Noël avec la même chanson. Ryuichi Sakamoto, lui, gagne un Oscar, bien loin de tout cela. Les étudiants les prennent pour leur pochette, puis finissent par les écouter."},
      {ch: "aujourdhui", title: "Recommandé pour toi", pic: "queen", p: "En 2017, YouTube propose Plastic Love au monde entier. Mayonaka no Door suit en 2020. The Weeknd et Tyler empruntent, Takanaka remplit des théâtres. Des gens du monde entier regrettent, avec beaucoup de sincérité, une ville où ils n'ont jamais vécu."}
    ],
    end: "Retiens une chose : une bonne chanson n'est jamais en retard. C'est nous qui arrivons quand nous pouvons."},
  quiz: {
    titanic: {ask: "Que prouve ce musicien avec Happy End ?", options: ["Qu'on peut faire du rock en japonais", "Que le rock est mort", "Que la guitare rend sage", "Qu'il faut chanter en anglais"], why: "En étirant les mots et en coupant les syllabes, ils ont réglé la dispute.", proof: "Ils étirent les mots, coupent les syllabes en deux, et ça roule."},
    orange: {ask: "À quoi servait le bouton orange du premier Walkman ?", options: ["À se parler sans enlever le casque", "À enregistrer", "À couper la musique du voisin", "À appeler un taxi"], why: "Écouter seul semblait impoli. L'idée a vite disparu.", proof: "un bouton orange pour se parler, car on trouvait impoli d'écouter seul"},
    chiffres: {ask: "Quelle machine recevait les notes en chiffres, une par une ?", why: "Le Roland MC-8. Un travail de fourmi pour quelques secondes de musique.", proof: "où l'on tape les notes en chiffres, une par une"},
    bulle: {ask: "Pourquoi parle-t-on de bulle ?", options: ["Les prix montaient sans raison solide", "On buvait du soda", "La ville était sous un dôme", "À cause d'une chanson"], why: "On empruntait pour acheter, donc les prix montaient, donc on empruntait encore.", proof: "alors on emprunte pour en acheter d'autres, et ils montent encore"},
    yens: {ask: "Combien coûtaient ces disques dans les années 1990, d'occasion ?", options: ["Cent yens, moins d'un euro", "Le prix d'une voiture", "Dix mille yens", "On ne les vendait pas"], why: "Certains valent aujourd'hui des centaines de fois plus.", proof: "Cent yens pièce, moins d'un euro."},
    algo: {ask: "Qui a relancé Plastic Love en 2017 ?", options: ["Les recommandations de YouTube", "Une radio de Tokyo", "Un film", "Sa maison de disques"], why: "Des millions de gens l'ont reçue sans l'avoir cherchée.", proof: "YouTube la propose à des gens qui n'ont rien demandé"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Happy End chante en japonais", "Sony vend le premier Walkman", "La bulle éclate", "Night Tempo remixe la city pop"], why: "Un demi-siècle pour revenir au point de départ.", proof: "Le Coréen Night Tempo en fait danser jusqu'aux auteurs d'origine."}
  }
};
export default FR;
