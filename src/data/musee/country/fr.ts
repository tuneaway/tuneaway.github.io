/* COUNTRY en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "On croit la connaître : un chapeau, un pick-up, un cœur brisé. Mais son banjo vient d'Afrique, son plus grand poète a appris la guitare avec un musicien de rue noir, et ses reines parlaient de contraception quand la radio l'interdisait.",
  learn: ["D'où vient vraiment le banjo", "Ce qui s'est passé en dix jours dans une ville de frontière", "Qui a appris la guitare à Hank Williams", "Pourquoi Johnny Cash chantait en prison", "Comment Dolly Parton a dit non à Elvis"],
  chapters: RECIT, archives: CARTELS,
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
