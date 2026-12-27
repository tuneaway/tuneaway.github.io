/* les genres du musée, dans l'ordre du hall. Ajouter un genre = son dossier + une carte ici (tests/musee.test.ts vérifie les époques et les nombres).
   Rien d'autre n'est chargé avant d'entrer dans une salle : les époques servent aussi à trouver « Au même moment » sans ouvrir tous les genres. */
import type {Card, Genre, Picture, Span, Zone} from "./types";
import {tk} from "../../i18n/i18n";
import {COVER as jazz} from "./jazz/couverture";
import {COVER as hiphop} from "./hiphop/couverture";
import {COVER as frenchtouch} from "./frenchtouch/couverture";
import {COVER as blues} from "./blues/couverture";
import {COVER as rock} from "./rock/couverture";
import {COVER as soul} from "./soul/couverture";
import {COVER as chanson} from "./chanson/couverture";
import {COVER as reggae} from "./reggae/couverture";
import {COVER as electro} from "./electro/couverture";
import {COVER as funk} from "./funk/couverture";
import {COVER as afrobeat} from "./afrobeat/couverture";
import {COVER as bossa} from "./bossa/couverture";
import {COVER as flamenco} from "./flamenco/couverture";
import {COVER as bollywood} from "./bollywood/couverture";
import {COVER as kpop} from "./kpop/couverture";
import {COVER as argentina} from "./argentina/couverture";
import {COVER as italia} from "./italia/couverture";
import {COVER as mali} from "./mali/couverture";
import {COVER as citypop} from "./citypop/couverture";
import {COVER as cumbia} from "./cumbia/couverture";
import {COVER as ukgarage} from "./ukgarage/couverture";
import {COVER as nordic} from "./nordic/couverture";
import {COVER as jjazz} from "./jjazz/couverture";
import {COVER as tropicalia} from "./tropicalia/couverture";
import {COVER as krautrock} from "./krautrock/couverture";
import {COVER as anatolia} from "./anatolia/couverture";
import {COVER as ethiopiques} from "./ethiopiques/couverture";
import {COVER as iceland} from "./iceland/couverture";
import {COVER as shibuya} from "./shibuya/couverture";
import {COVER as outback} from "./outback/couverture";
export const ZONES: Record<Zone, string> = {A: tk("Amériques"), E: tk("Europe"), F: tk("Afrique"), S: tk("Asie & Océanie")};
/** nom, promesse, coin du monde, époques des chapitres, archives, minutes, image, contenu, et son bac s'il n'a pas le même identifiant */
const card = (id: string, name: string, promise: string, zone: Zone, spans: Span[], archives: number, minutes: number, cover: Picture, load: () => Promise<Genre>, bac?: string | null): Card =>
  ({id, name, promise, zone, spans, from: spans[0][0], chapters: spans.length, archives, minutes, cover, load, ...(bac !== undefined ? {bac} : {})});
export const CARDS: Card[] = [
  card("jazz", tk("Jazz"), tk("Comment des musiciens privés de droits ont inventé la musique de la liberté."),
    "A", [[1817,1899],[1900,1917],[1918,1929],[1930,1939],[1940,1949],[1955,1968],[1969]], 45, 14, jazz, () => import("./jazz/genre").then(m => m.GENRE), "usjazz"),
  card("hiphop", tk("Hip-hop"), tk("Comment une fête d'immeuble, dans le Bronx, a changé la musique du monde entier."),
    "A", [[1973,1978],[1979,1985],[1986,1991],[1992,1997],[1998,2007],[2008,2016],[2017]], 45, 14, hiphop, () => import("./hiphop/genre").then(m => m.GENRE)),
  card("frenchtouch", tk("French Touch"), tk("Comment des chambres d'ados parisiens ont fait danser la planète avec du vieux disco."),
    "E", [[1976,1982],[1983,1987],[1988,1995],[1996,1996],[1997,2001],[2003,2010],[2011]], 45, 12, frenchtouch, () => import("./frenchtouch/genre").then(m => m.GENRE)),
  card("blues", tk("Blues"), tk("Comment des ouvriers des champs de coton ont inventé la grammaire de presque toute la musique d'aujourd'hui."),
    "A", [[1903,1929],[1930,1940],[1941,1954],[1955,1966],[1967,1982],[1983,2002],[2003]], 40, 12, blues, () => import("./blues/genre").then(m => m.GENRE)),
  card("rock", tk("Rock"), tk("Comment trois accords et un ampli abîmé ont changé la jeunesse du monde."),
    "A", [[1951,1958],[1959,1965],[1966,1972],[1973,1979],[1980,1990],[1991,2000],[2001]], 45, 11, rock, () => import("./rock/genre").then(m => m.GENRE), null),
  card("soul", tk("Soul & R&B"), tk("Comment des voix d'église ont donné au monde ses plus belles chansons d'amour, et de colère."),
    "A", [[1948,1958],[1959,1966],[1967,1969],[1970,1979],[1980,1991],[1992,2007],[2008]], 40, 11, soul, () => import("./soul/genre").then(m => m.GENRE)),
  card("chanson", tk("Chanson française"), tk("Comment des mots simples, chantés dans des cafés enfumés, sont devenus une façon d'être français."),
    "E", [[1881,1914],[1915,1945],[1946,1958],[1959,1968],[1969,1980],[1981,1999],[2000]], 43, 11, chanson, () => import("./chanson/genre").then(m => m.GENRE)),
  card("reggae", tk("Reggae"), tk("Comment une petite île a appris au monde à marcher sur le contretemps."),
    "A", [[1948,1965],[1966,1971],[1972,1976],[1977,1984],[1985,1999],[2000]], 38, 10, reggae, () => import("./reggae/genre").then(m => m.GENRE)),
  card("electro", tk("Électro"), tk("Comment on a appris à faire de la musique sans cordes, sans souffle et presque sans mains."),
    "E", [[1913,1959],[1960,1979],[1980,1987],[1988,1994],[1995,2009],[2010]], 41, 10, electro, () => import("./electro/genre").then(m => m.GENRE), null),
  card("funk", tk("Funk"), tk("Comment un seul temps, frappé plus fort que les autres, a remis toute la musique debout."),
    "A", [[1964,1969],[1970,1974],[1975,1979],[1980,1989],[1990,2003],[2004]], 37, 9, funk, () => import("./funk/genre").then(m => m.GENRE)),
  card("afrobeat", tk("Afrobeat"), tk("Comment un homme a déclaré sa maison indépendante, et comment sa musique danse encore sans lui."),
    "F", [[1920,1959],[1960,1968],[1969,1976],[1977,1997],[1998,2010],[2011]], 30, 9, afrobeat, () => import("./afrobeat/genre").then(m => m.GENRE)),
  card("bossa", tk("Bossa nova"), tk("Comment une voix presque muette, née dans une salle de bains, a fait taire le monde entier."),
    "A", [[1917,1945],[1946,1959],[1960,1966],[1967,1979],[1980,1999],[2000]], 38, 9, bossa, () => import("./bossa/genre").then(m => m.GENRE)),
  card("flamenco", tk("Flamenco"), tk("Une voix qui casse, des mains qui claquent, et six siècles de portes fermées."),
    "E", [[1842,1909],[1910,1935],[1936,1959],[1960,1979],[1980,1999],[2000]], 39, 10, flamenco, () => import("./flamenco/genre").then(m => m.GENRE)),
  card("bollywood", tk("Bollywood"), tk("Le pays où toutes les chansons ont d'abord été des films, et où les voix restent cachées."),
    "S", [[1931,1946],[1947,1959],[1960,1969],[1970,1981],[1982,1997],[1998]], 39, 10, bollywood, () => import("./bollywood/genre").then(m => m.GENRE)),
  card("kpop", tk("K-pop"), tk("Comment un pays où l'on coupait les cheveux des chanteurs a fini par faire danser la planète."),
    "S", [[1926,1959],[1960,1991],[1992,1998],[1999,2008],[2009,2016],[2017]], 37, 10, kpop, () => import("./kpop/genre").then(m => m.GENRE)),
  card("argentina", tk("Tango & rock argentin"), tk("D'un port plein d'exilés à un radeau en bois : deux musiques qui refusent de baisser les yeux."),
    "A", [[1880,1916],[1917,1935],[1936,1954],[1955,1966],[1967,1982],[1983,2000],[2001]], 45, 12, argentina, () => import("./argentina/genre").then(m => m.GENRE)),
  card("italia", tk("Italie"), tk("Du ténor au synthétiseur, un pays qui chante même quand il se tait."),
    "E", [[1880,1939],[1940,1959],[1960,1969],[1970,1979],[1980,1991],[1992]], 42, 10, italia, () => import("./italia/genre").then(m => m.GENRE)),
  card("mali", tk("Mali"), tk("Comment des familles chantent la même histoire depuis huit cents ans, et l'ont branchée sur un ampli."),
    "F", [[1235,1959],[1960,1969],[1970,1984],[1985,1999],[2000,2011],[2012]], 33, 9, mali, () => import("./mali/genre").then(m => m.GENRE)),
  card("citypop", tk("City Pop"), tk("La musique d'un pays qui se croyait riche pour toujours, oubliée, puis retrouvée par un algorithme."),
    "S", [[1964,1972],[1973,1978],[1979,1981],[1982,1988],[1989,2009],[2010]], 34, 10, citypop, () => import("./citypop/genre").then(m => m.GENRE)),
  card("cumbia", tk("Cumbia"), tk("Un pas glissé né au bord d'un fleuve, qui a fini par faire danser tout un continent."),
    "A", [[1888,1939],[1940,1959],[1960,1974],[1975,1989],[1990,2005],[2006]], 34, 10, cumbia, () => import("./cumbia/genre").then(m => m.GENRE)),
  card("ukgarage", tk("UK garage"), tk("Des tours, des antennes pirates et une basse qui bégaie : le son que Londres s'est fabriqué tout seul."),
    "E", [[1948,1991],[1992,1996],[1997,2001],[2002,2009],[2010,2016],[2017]], 39, 10, ukgarage, () => import("./ukgarage/genre").then(m => m.GENRE), null),
  card("nordic", tk("Pop nordique"), tk("Comment un pays de neuf mois d'hiver a appris au monde entier à chanter le refrain."),
    "E", [[1893,1957],[1958,1973],[1974,1982],[1983,1999],[2000,2009],[2010]], 41, 10, nordic, () => import("./nordic/genre").then(m => m.GENRE)),
  card("jjazz", tk("Jazz japonais"), tk("Comment un pays a interdit le jazz, l'a rejoué dans les ruines, puis l'a écouté mieux que personne."),
    "S", [[1920,1944],[1945,1959],[1960,1968],[1969,1979],[1980,1999],[2000]], 36, 10, jjazz, () => import("./jjazz/genre").then(m => m.GENRE)),
  card("tropicalia", tk("Tropicália"), tk("Comment des guitares électriques et une robe en plastique ont mis une dictature en colère."),
    "A", [[1942,1966],[1967,1968],[1969,1972],[1973,1979],[1980,1999],[2000]], 33, 9, tropicalia, () => import("./tropicalia/genre").then(m => m.GENRE), null),
  card("krautrock", tk("Krautrock"), tk("Comment des enfants de l'après-guerre ont tout effacé, puis roulé tout droit vers le futur."),
    "E", [[1945,1967],[1968,1970],[1971,1973],[1974,1976],[1977,1989],[1990]], 37, 10, krautrock, () => import("./krautrock/genre").then(m => m.GENRE)),
  card("anatolia", tk("Rock anatolien"), tk("Un luth de village branché sur un ampli, un pays en ébullition, et des disques sauvés de l'oubli."),
    "S", [[1923,1960],[1961,1967],[1968,1973],[1974,1979],[1980,1999],[2000]], 32, 10, anatolia, () => import("./anatolia/genre").then(m => m.GENRE)),
  card("ethiopiques", tk("Éthiopiques"), tk("Quarante orphelins, un empereur et un marchand de disques têtu : le son qui ne ressemble à aucun autre."),
    "F", [[1896,1940],[1941,1962],[1963,1973],[1974,1996],[1997,2008],[2009]], 33, 9, ethiopiques, () => import("./ethiopiques/genre").then(m => m.GENRE)),
  card("iceland", tk("Islande"), tk("Une île de poètes sans instruments, devenue le pays le plus étrange de la carte."),
    "E", [[874,1943],[1944,1979],[1980,1992],[1993,2001],[2002,2010],[2011]], 36, 10, iceland, () => import("./iceland/genre").then(m => m.GENRE)),
  card("shibuya", tk("Shibuya-kei"), tk("Un quartier, trois rues, des magasins de disques : la pop fabriquée par ceux qui avaient tout écouté."),
    "S", [[1973,1987],[1988,1991],[1992,1994],[1995,1998],[1999,2009],[2010]], 37, 10, shibuya, () => import("./shibuya/genre").then(m => m.GENRE)),
  card("outback", tk("Australie"), tk("Un continent où l'on chante depuis soixante mille ans, et où l'on branche l'ampli très fort depuis soixante-dix."),
    "S", [[1956,1972],[1973,1982],[1983,1989],[1990,1999],[2000,2009],[2010]], 40, 10, outback, () => import("./outback/genre").then(m => m.GENRE))
];
