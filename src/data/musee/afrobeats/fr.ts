/* AFROBEATS en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Attention à la dernière lettre. L'afrobeat, sans s, est l'invention d'un homme en colère. L'afrobeats, avec un s, est l'invention de toute une génération qui voulait danser. L'un est un peu le grand-père de l'autre.",
  learn: ["Ce que change un simple s", "Quel clip a ouvert une chaîne de télévision", "Comment une danse d'Accra a gagné Londres", "Pourquoi Burna Boy s'est fâché contre une affiche", "Quelle chanson africaine a passé le milliard d'écoutes"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "On leur avait laissé un héros en colère, des studios vides et des ordinateurs d'occasion. Ils en ont fait la musique la plus légère du monde, sans oublier tout à fait pourquoi le grand-père criait.",
    steps: [
      {ch: "racines", title: "Le grand-père", pic: "fela", p: "Fela Kuti invente l'afrobeat : de longs morceaux qui nomment les généraux. L'armée brûle sa maison. À côté, la juju, le fuji et le highlife font danser les mariages. Tony Allen joue de la batterie comme s'il avait quatre bras."},
      {ch: "naissance", title: "Dans la chambre", pic: "baba", p: "Les maisons de disques sont parties. Des jeunes produisent seuls, en pidgin et en yoruba. African Queen, de 2Baba, fait le tour du continent. Les pirates font la publicité. Don Jazzy et D'banj rentrent de Londres avec une idée et presque pas d'argent. Personne, à l'étranger, ne regarde encore vers Lagos. Ils s'en passent très bien."},
      {ch: "azonto", title: "Une lettre de plus", pic: "fuse", p: "Une danse d'Accra passe par Londres. Un DJ y ajoute un s au mot de Fela. D'banj entre au classement anglais, puis se fâche avec Don Jazzy. Sarkodie rappe en twi, Fuse ODG fait danser l'Angleterre."},
      {ch: "etoiles", title: "Le carrefour", pic: "davido", p: "Wizkid chante Ojuelegba comme une prière. Davido travaille jour et nuit. Tiwa Savage, Yemi Alade et Olamide ont chacun leur trône. Londres ouvre sa plus belle salle. One Dance installe le rythme de Lagos dans le monde entier."},
      {ch: "geant", title: "Le géant et le péage", pic: "sars", p: "Burna Boy refuse d'être écrit en petit. En octobre 2020, l'armée tire sur des jeunes à Lekki. Les nouveaux tubes et les disques de Fela sortent des mêmes haut-parleurs. Sa mère rappelle à tous d'où ils viennent."},
      {ch: "aujourdhui", title: "Partout", pic: "rema", p: "Essence entre dans le classement américain grâce à la voix grave de Tems. Calm Down dépasse le milliard d'écoutes. Burna Boy remplit un stade, et Asake mélange tout. Ayra Starr a commencé dans un téléphone. À Lagos, on enregistre encore dans une chambre."}
    ],
    end: "Retiens une chose : la légèreté est aussi une façon de résister. Mais demande toujours le nom du grand-père."},
  quiz: {
    lettre: {ask: "Comment s'appelle la musique qu'il a inventée ?", options: ["L'afrobeat, sans s", "L'afrobeats, avec un s", "La juju", "L'azonto"], why: "Le s est arrivé quarante ans plus tard.", proof: "Sans lui, disait Fela, il n'y aurait pas d'afrobeat."},
    clip: {ask: "Quel clip ouvre la chaîne africaine de MTV ?", options: ["African Queen", "Zombie", "Fall", "Essence"], why: "C'est une chanson d'amour de 2Baba.", proof: "c'est le premier clip diffusé"},
    gestes: {ask: "Que fait-on quand on danse l'azonto ?", options: ["On mime la vie de tous les jours", "On saute à la corde", "On tourne sur la tête", "On reste immobile"], why: "Repasser, téléphoner, conduire : tout devient danse.", proof: "On y mime des gestes de tous les jours."},
    yoruba: {ask: "Qui rappe surtout en yoruba ?", why: "Il a aussi lancé beaucoup de jeunes artistes.", proof: "Olamide rappe en yoruba, la langue de la rue"},
    affiche: {ask: "Pourquoi Burna Boy s'est-il fâché en 2019 ?", options: ["Son nom était trop petit", "Il pleuvait", "On avait oublié sa chanson", "L'affiche était trop chère"], why: "Il a répondu qu'il était un géant africain.", proof: "écrit son nom en tout petit sur l'affiche"},
    ordre: {ask: "Remets ces chansons dans l'ordre.", options: ["Zombie", "African Queen", "Oliver Twist", "Calm Down"], why: "1976, 2004, 2012, 2022.", proof: "Rema, de Benin City, publie Calm Down en 2022."}
  }
};
export default FR;
