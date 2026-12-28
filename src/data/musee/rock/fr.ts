/* ROCK en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Le rock est né d'un mélange : le blues des Noirs américains, la country des Blancs, et des adolescents qui voulaient faire du bruit. On a annoncé sa mort dix fois. Voici comment il s'en est sorti à chaque fois.",
  learn: ["Pourquoi un ampli cassé a changé le son des guitares", "Qui jouait du rock avant Elvis Presley", "Comment quatre garçons de Liverpool ont conquis l'Amérique", "Pourquoi le punk a tout voulu casser", "Comment Seattle a renversé les stars en une saison"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Le rock commence par un accident : un ampli abîmé qui grésille, et un producteur qui trouve ça beau. Toute la suite est dans cette histoire.",
    steps: [
      {ch: "naissance", title: "Un ampli abîmé", pic: "berry", p: "Entre 1951 et 1958, le blues, le gospel et la country se mélangent. Sister Rosetta Tharpe, Chuck Berry et Little Richard ont ouvert la route. Elvis Presley en devient la vedette, et les adolescents ont enfin leur musique."},
      {ch: "invasion", title: "Les Anglais arrivent", pic: "beatles", p: "À Liverpool et à Londres, des jeunes apprennent les disques américains par cœur. En 1964, les Beatles conquièrent les États-Unis. Bob Dylan prouve qu'une chanson de rock peut être un grand texte."},
      {ch: "revolution", title: "Tout essayer", pic: "hendrix", p: "Jimi Hendrix fait chanter le bruit. Les Beatles transforment le studio en laboratoire. Led Zeppelin et Black Sabbath alourdissent le son. Les festivals deviennent des villes, et plusieurs vedettes meurent à 27 ans. À Woodstock, on compte des centaines de milliers de personnes et très peu de toilettes."},
      {ch: "punk", title: "Trois accords suffisent", pic: "patti", p: "Pink Floyd et Queen construisent des cathédrales. Au CBGB, les Ramones et Patti Smith repartent de zéro. À Londres, les Clash y mettent leur colère. L'idée reste : tu peux commencer ce soir."},
      {ch: "stades", title: "Stades et chambres", pic: "bush", p: "En 1985, Queen fait chanter la planète à Live Aid. Bruce Springsteen raconte les oubliés. Pendant ce temps, les Smiths, R.E.M. et Kate Bush travaillent à l'écart, et préparent la suite. Le bouche-à-oreille des étudiants fait le reste."},
      {ch: "grunge", title: "La bascule", pic: "pearl", p: "En 1991, Nirvana sort de Seattle et renverse les vedettes. Des femmes comme PJ Harvey et Courtney Love prennent leur place. En Angleterre, Oasis et Blur se disputent, et Radiohead change de route."},
      {ch: "aujourdhui", title: "Toujours là", pic: "wetleg", p: "Les White Stripes tiennent un stade avec sept notes, les Arctic Monkeys grandissent sur Internet, Måneskin gagne l'Eurovision. Le rock n'est plus au centre, mais il recommence sans cesse. Quelqu'un branche une guitare dans un garage."}
    ],
    end: "Retiens une chose : le rock n'a jamais demandé la permission, ni un beau matériel. Trois accords, des amis, et l'envie de faire du bruit."},
  quiz: {
    ampli: {ask: "Qu'est-ce qui rend le son de Rocket 88 si particulier ?", options: ["Un ampli abîmé, bourré de papier", "Un piano sans couvercle", "Un micro sous l'eau", "Une guitare sans cordes"], why: "L'accident plaît au producteur, qui le garde. Le son saturé du rock commence là.", proof: "On le bourre de papier. Il grésille."},
    sullivan: {ask: "Combien de personnes regardent les Beatles à la télévision américaine en février 1964 ?", options: ["Environ 73 millions", "Environ 7 000", "Environ 700 000", "Environ 5 millions"], why: "Plus d'un Américain sur trois. Beaucoup de futurs rockeurs ont décidé de leur vie ce soir-là.", proof: "Environ 73 millions de personnes regardent."},
    iommi: {ask: "Pourquoi Tony Iommi détend-il les cordes de sa guitare ?", options: ["Il a perdu le bout de deux doigts", "Il veut jouer plus vite", "Elles coûtent moins cher", "Il imite un violon"], why: "Des cordes molles font moins mal, et sonnent plus grave. Le heavy metal sort d'un accident d'usine.", proof: "Tony Iommi a perdu le bout de deux doigts à l'usine."},
    punk: {ask: "Quel groupe a enregistré son premier album en une semaine ?", why: "Les Ramones voulaient que n'importe qui puisse se dire : moi aussi.", proof: "leur premier album coûte 6 400 dollars et prend une semaine"},
    nevermind: {ask: "En janvier 1992, qui Nirvana dépasse-t-il en tête des ventes américaines ?", options: ["Michael Jackson", "Les Beatles", "Queen", "Oasis"], why: "Le changement d'époque tient dans ce classement.", proof: "l'album Nevermind passe devant Michael Jackson"},
    sept: {ask: "Quelle chanson les stades chantent-ils sans connaître son titre ?", options: ["Seven Nation Army", "Wonderwall", "Paranoid", "You Really Got Me"], why: "Sept notes, reprises d'abord par des supporters de football.", proof: "En 2003, Seven Nation Army tient sur sept notes."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["That's All Right, par Elvis Presley", "Woodstock", "Nevermind", "Seven Nation Army"], why: "De 1954 à 2003, une nouvelle génération arrive à chaque fois.", proof: "En 2003, Seven Nation Army tient sur sept notes."}
  }
};
export default FR;
