/* COUNTRY en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On croit la connaître : un chapeau, un pick-up, un cœur brisé. Mais son banjo vient d'Afrique, son plus grand poète a appris la guitare avec un musicien de rue noir, et ses reines parlaient de contraception quand la radio l'interdisait.",
  learn: ["D'où vient vraiment le banjo", "Ce qui s'est passé en dix jours dans une ville de frontière", "Qui a appris la guitare à Hank Williams", "Pourquoi Johnny Cash chantait en prison", "Comment Dolly Parton a dit non à Elvis"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On raconte souvent la country comme une musique de cow-boys blancs. En réalité, elle est née d'un mélange, et elle recommence à s'en souvenir.",
    steps: [
      {ch: "bristol", title: "Dix jours à Bristol", pic: "rodgers", p: "Les violons d'Europe et le banjo venu d'Afrique se rencontrent dans les Appalaches. En 1927, Ralph Peer enregistre la famille Carter et Jimmie Rodgers. Derrière eux, des musiciens noirs restent sans nom. On les appellera un jour les premières vedettes du genre."},
      {ch: "cowboys", title: "La radio et le chapeau", pic: "autry", p: "Le Grand Ole Opry réunit le Sud chaque samedi soir. Hollywood invente le cow-boy chantant, Woody Guthrie raconte les fermiers ruinés, et Bob Wills fait danser le Texas."},
      {ch: "honkytonk", title: "Des bars et des larmes", pic: "hank", p: "Hank Williams met sa vie en chansons et meurt à 29 ans. Kitty Wells répond aux hommes et devient la première femme numéro un. Bill Monroe donne son nom au bluegrass. Dans les bars, il faut jouer fort : la guitare devient électrique."},
      {ch: "nashville", title: "Des violons et des barreaux", pic: "patsy", p: "Nashville adoucit le son pour plaire à tous. Patsy Cline chante Crazy, Loretta Lynn dit ce que l'on taisait, Charley Pride s'impose malgré le racisme. Johnny Cash chante pour des prisonniers. Le disque enregistré à Folsom relance sa carrière."},
      {ch: "outlaws", title: "Reprendre sa liberté", pic: "waylon", p: "Willie Nelson et Waylon Jennings quittent les règles de Nashville. Dolly Parton écrit des milliers de chansons et refuse de céder ses droits à Elvis."},
      {ch: "stades", title: "Le chapeau en grand", pic: "shania", p: "Garth Brooks et Shania Twain remplissent les stades et battent des records. En 2003, les Dixie Chicks payent cher une phrase contre la guerre. Johnny Cash fait ses adieux avec Hurt. On danse en ligne, avec des chapeaux neufs."},
      {ch: "aujourdhui", title: "À qui est ce chapeau ?", pic: "giddens", p: "Taylor Swift part vers la pop. Lil Nas X, Rhiannon Giddens, Beyoncé et Shaboozey rappellent que cette musique est aussi la leur. On en discute beaucoup, et on l'écoute plus que jamais."}
    ],
    end: "Retiens une chose : le banjo vient d'Afrique, le violon d'Europe. La country, c'est le bruit que font deux mondes quand ils finissent par jouer ensemble. C'est vrai depuis cent ans."},
  quiz: {
    banjo: {ask: "D'où vient cet instrument ?", options: ["D'Afrique de l'Ouest", "D'Irlande", "Du Mexique", "De Hawaï"], why: "Les esclaves l'ont apporté en Amérique.", proof: "un instrument à peau venu d'Afrique de l'Ouest"},
    opry: {ask: "D'où vient le nom Grand Ole Opry ?", options: ["D'une plaisanterie sur l'opéra", "D'un village", "D'une marque de radio", "D'un cheval célèbre"], why: "L'émission passait juste après de l'opéra.", proof: "Un soir, l'émission passe juste après de l'opéra."},
    payne: {ask: "Avec quoi le jeune Hank payait-il ses leçons ?", options: ["Des repas", "Des chansons", "Un vélo", "Des journaux"], why: "Son professeur, Rufus Payne, jouait dans la rue.", proof: "Il le paye avec des repas."},
    pieces: {ask: "Comment Chet Atkins a-t-il décrit le son de Nashville ?", options: ["En faisant tinter ses pièces", "En sifflant", "En montrant sa guitare", "En riant"], why: "Une façon de dire que ce son rapportait de l'argent.", proof: "Il met la main dans sa poche et fait tinter ses pièces."},
    prison: {ask: "Qui a enregistré un disque dans la prison de Folsom ?", why: "C'était en janvier 1968, devant les détenus.", proof: "Johnny Cash enregistre un disque dans la prison de Folsom"},
    dolly: {ask: "Pourquoi Dolly Parton a-t-elle dit non à Elvis ?", options: ["Il voulait la moitié des droits", "Elle n'aimait pas sa voix", "Il voulait changer les paroles", "Elle l'avait promise à une autre"], why: "Elle a gardé ses droits, et Whitney Houston a fait sa fortune.", proof: "Son agent réclame la moitié des droits."},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Les sessions de Bristol", "Hank Williams à l'Opry", "Dolly Parton refuse Elvis", "Old Town Road"], why: "1927, 1949, 1974, 2019.", proof: "Elle reste dix-neuf semaines numéro un"}
  }
};
export default FR;
