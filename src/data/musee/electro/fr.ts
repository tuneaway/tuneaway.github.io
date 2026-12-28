/* ÉLECTRO / SYNTHPOP en français : contexte et questions. Une question ne porte que sur ce qui a été raconté : « proof » est le passage exact du chapitre. */
import type {GenreText} from "../types";
import {RECIT} from "./recit.fr";
import {CARTELS} from "./cartels.fr";
const FR: GenreText = {
  intro: "Un inventeur russe qui agite les mains dans le vide, une Anglaise qui découpe des bandes, des jeunes de Chicago avec une machine ratée : l'histoire de l'électro est pleine de gens à qui on a dit que ce n'était pas de la musique.",
  learn: ["Quel instrument se joue sans le toucher", "Comment Bach a fait vendre des synthétiseurs", "Pourquoi une machine ratée a créé un genre", "Ce qui relie Detroit et Berlin", "Comment les DJ sont passés de la cave au stade"],
  chapters: RECIT, archives: CARTELS,
  recap: {lead: "Pendant longtemps, ces musiciens sont passés pour des bricoleurs. Aujourd'hui, presque toutes les chansons du monde utilisent leurs outils.",
    steps: [
      {ch: "pionniers", title: "Des bruits et des fantômes", pic: "clara", p: "En 1913, Luigi Russolo veut remplacer les violons par des moteurs. Clara Rockmore fait chanter le thérémine sans le toucher. À Paris, en 1948, Pierre Schaeffer compose avec des trains : c'est la musique concrète. Tous passent pour des rêveurs. Dans un studio de Londres, Delia Derbyshire fabrique un générique de télévision avec des bouts de bande."},
      {ch: "synthes", title: "Le synthétiseur sort du laboratoire", pic: "moog", p: "Robert Moog ajoute un clavier à ses machines, et Wendy Carlos y joue du Bach. Kraftwerk chante les autoroutes et les robots. En 1977, I Feel Love prouve qu'une machine peut faire danser. Des disques entiers sortent d'une prise électrique."},
      {ch: "house", title: "Des machines bradées", pic: "frankie", p: "À Chicago, autour de Frankie Knuckles, naît la house. À Detroit, trois amis de lycée imaginent la techno. Leurs outils, des boîtes japonaises, ne valaient plus rien. Pendant ce temps, Depeche Mode et New Order font entrer les claviers à la radio. Dans la rue, on danse sur le dos."},
      {ch: "rave", title: "L'Europe ne dort plus", pic: "mills", p: "Manchester danse à la Haçienda, puis dans les champs. À Berlin, le Mur tombe, et les caves vides deviennent des clubs. Jeff Mills y est reçu comme un héros. La police court après les fêtes. Dans la rue, on danse enfin ensemble, sans demander qui vient de l'Est."},
      {ch: "stades", title: "Mille familles", pic: "aphex", p: "The Prodigy fait le plus de bruit possible, Air et Massive Attack presque pas. Aphex Twin fait les deux. À Berlin, le Berghain devient un temple. Chacun peut choisir sa nuit."},
      {ch: "aujourdhui", title: "La chambre et le stade", pic: "coffee", p: "Avicii, Skrillex et David Guetta remplissent les stades, parfois au prix de leur santé. Black Coffee fait gagner un Grammy à la house d'Afrique du Sud. Fred again.. compose avec des messages vocaux. L'histoire continue dans un téléphone."}
    ],
    end: "Retiens une chose : un synthétiseur ne fait rien tout seul. Il attend que quelqu'un ait une idée étrange, et la patience de tourner les boutons."},
  quiz: {
    air: {ask: "Comment joue-t-on de cet instrument ?", options: ["Sans le toucher", "En soufflant dedans", "Avec un archet", "En le secouant"], why: "Le corps du musicien agit sur l'électricité autour des antennes. C'est le thérémine.", proof: "sa main change le son d'un appareil sans le toucher"},
    bach: {ask: "Quel compositeur Wendy Carlos joue-t-elle au synthétiseur en 1968 ?", options: ["Bach", "Mozart", "Chopin", "Verdi"], why: "Un million de disques vendus, et le synthétiseur devient un instrument sérieux.", proof: "Wendy Carlos joue du Bach sur cette machine"},
    rate: {ask: "Que devait faire cette machine, à l'origine ?", options: ["Remplacer un bassiste", "Enregistrer des voix", "Accorder les pianos", "Compter les danseurs"], why: "Elle le faisait mal. À Chicago, on l'a utilisée de travers, et l'acid house est née.", proof: "La TB-303 devait remplacer un bassiste."},
    mur: {ask: "Pourquoi Berlin devient-elle une capitale de la techno après 1989 ?", options: ["Des centaines d'immeubles vides à l'est", "Une loi oblige à danser", "Kraftwerk y habite", "Les disques y sont gratuits"], why: "Le Mur tombé, on fait la fête dans des lieux sans propriétaire.", proof: "des centaines d'immeubles vides n'appartiennent à personne"},
    centrale: {ask: "Qu'était le Berghain avant d'être un club ?", options: ["Une centrale électrique", "Une église", "Un aéroport", "Une école"], why: "Des murs épais et des plafonds immenses : l'endroit rêvé pour du son très fort.", proof: "le Berghain ouvre dans une ancienne centrale électrique"},
    main: {ask: "Qui mixe avec une seule main valide ?", why: "Un accident à 13 ans ne l'a pas arrêté. Il a gagné un Grammy en 2022.", proof: "Black Coffee mixe avec une seule main valide"},
    ordre: {ask: "Remets ces moments dans l'ordre.", options: ["Le thérémine", "Switched-On Bach", "Blue Monday", "Levels, d'Avicii"], why: "En moins d'un siècle, on passe du laboratoire au stade.", proof: "a 22 ans quand Levels fait le tour du monde"}
  }
};
export default FR;
