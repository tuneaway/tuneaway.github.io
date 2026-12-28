/* les genres du musée, dans l'ordre du hall. Ajouter un genre = son dossier + une carte ici (tests/musee.test.ts vérifie les époques et les nombres).
   Rien d'autre n'est chargé avant d'entrer dans une salle : les époques servent aussi à trouver « Au même moment » sans ouvrir tous les genres. */
import type {Card, Genre, Picture, Span, Zone} from "./types";
import {tk} from "../../i18n/i18n";
import {COVER as jazz} from "./jazz/couverture";
import {COVER as hiphop} from "./hiphop/couverture";
import {COVER as frenchtouch} from "./frenchtouch/couverture";
import {COVER as disco} from "./disco/couverture";
import {COVER as blues} from "./blues/couverture";
import {COVER as salsa} from "./salsa/couverture";
import {COVER as rock} from "./rock/couverture";
import {COVER as metal} from "./metal/couverture";
import {COVER as soul} from "./soul/couverture";
import {COVER as rapfr} from "./rapfr/couverture";
import {COVER as chanson} from "./chanson/couverture";
import {COVER as rai} from "./rai/couverture";
import {COVER as reggae} from "./reggae/couverture";
import {COVER as samba} from "./samba/couverture";
import {COVER as electro} from "./electro/couverture";
import {COVER as punk} from "./punk/couverture";
import {COVER as funk} from "./funk/couverture";
import {COVER as country} from "./country/couverture";
import {COVER as afrobeat} from "./afrobeat/couverture";
import {COVER as zouk} from "./zouk/couverture";
import {COVER as bossa} from "./bossa/couverture";
import {COVER as chicagohouse} from "./chicagohouse/couverture";
import {COVER as flamenco} from "./flamenco/couverture";
import {COVER as jpop} from "./jpop/couverture";
import {COVER as bollywood} from "./bollywood/couverture";
import {COVER as fado} from "./fado/couverture";
import {COVER as kpop} from "./kpop/couverture";
import {COVER as gospel} from "./gospel/couverture";
import {COVER as argentina} from "./argentina/couverture";
import {COVER as reggaeton} from "./reggaeton/couverture";
import {COVER as italia} from "./italia/couverture";
import {COVER as rumbacongo} from "./rumbacongo/couverture";
import {COVER as mali} from "./mali/couverture";
import {COVER as newwave} from "./newwave/couverture";
import {COVER as citypop} from "./citypop/couverture";
import {COVER as detroittechno} from "./detroittechno/couverture";
import {COVER as cumbia} from "./cumbia/couverture";
import {COVER as grunge} from "./grunge/couverture";
import {COVER as ukgarage} from "./ukgarage/couverture";
import {COVER as afrobeats} from "./afrobeats/couverture";
import {COVER as nordic} from "./nordic/couverture";
import {COVER as amapiano} from "./amapiano/couverture";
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
    "A", [[1817,1899],[1900,1917],[1918,1929],[1930,1939],[1940,1949],[1955,1968],[1969]], 45, 20, jazz, () => import("./jazz/genre").then(m => m.GENRE), "usjazz"),
  card("hiphop", tk("Hip-hop"), tk("Comment une fête d'immeuble, dans le Bronx, a changé la musique du monde entier."),
    "A", [[1973,1978],[1979,1985],[1986,1991],[1992,1997],[1998,2007],[2008,2016],[2017]], 45, 20, hiphop, () => import("./hiphop/genre").then(m => m.GENRE)),
  card("frenchtouch", tk("French Touch"), tk("Comment des chambres d'ados parisiens ont fait danser la planète avec du vieux disco."),
    "E", [[1976,1982],[1983,1987],[1988,1995],[1996,1996],[1997,2001],[2003,2010],[2011]], 45, 20, frenchtouch, () => import("./frenchtouch/genre").then(m => m.GENRE)),
  card("disco", tk("Disco"), tk("Comment des gens dont personne ne voulait ont inventé la nuit où tout le monde veut entrer."),
    "A", [[1970,1973],[1974,1976],[1977,1977],[1978,1978],[1979,1981],[1982,2000],[2001]], 45, 20, disco, () => import("./disco/genre").then(m => m.GENRE)),
  card("blues", tk("Blues"), tk("Comment des ouvriers des champs de coton ont inventé la grammaire de presque toute la musique d'aujourd'hui."),
    "A", [[1903,1929],[1930,1940],[1941,1954],[1955,1966],[1967,1982],[1983,2002],[2003]], 40, 20, blues, () => import("./blues/genre").then(m => m.GENRE)),
  card("salsa", tk("Salsa"), tk("Comment des enfants du Bronx ont fait d'un rythme cubain la voix de tout un continent."),
    "A", [[1930,1947],[1948,1964],[1965,1970],[1971,1977],[1978,1986],[1987,2003],[2004]], 45, 20, salsa, () => import("./salsa/genre").then(m => m.GENRE)),
  card("rock", tk("Rock"), tk("Comment trois accords et un ampli abîmé ont changé la jeunesse du monde."),
    "A", [[1951,1958],[1959,1965],[1966,1972],[1973,1979],[1980,1990],[1991,2000],[2001]], 45, 19, rock, () => import("./rock/genre").then(m => m.GENRE), null),
  card("metal", tk("Metal"), tk("D'un doigt coupé dans une usine de Birmingham à la plus bruyante des grandes familles."),
    "E", [[1965,1974],[1975,1979],[1980,1982],[1983,1989],[1990,1996],[1997,2010],[2011]], 45, 20, metal, () => import("./metal/genre").then(m => m.GENRE), "nwobhm"),
  card("soul", tk("Soul & R&B"), tk("Comment des voix d'église ont donné au monde ses plus belles chansons d'amour, et de colère."),
    "A", [[1948,1958],[1959,1966],[1967,1969],[1970,1979],[1980,1991],[1992,2007],[2008]], 40, 20, soul, () => import("./soul/genre").then(m => m.GENRE)),
  card("rapfr", tk("Rap français"), tk("Venu de New York un soir de 1982, il est devenu la musique la plus écoutée du pays."),
    "E", [[1982,1989],[1990,1994],[1995,1998],[1999,2004],[2005,2009],[2010,2015],[2016]], 40, 19, rapfr, () => import("./rapfr/genre").then(m => m.GENRE)),
  card("chanson", tk("Chanson française"), tk("Comment des mots simples, chantés dans des cafés enfumés, sont devenus une façon d'être français."),
    "E", [[1881,1914],[1915,1945],[1946,1958],[1959,1968],[1969,1980],[1981,1999],[2000]], 43, 19, chanson, () => import("./chanson/genre").then(m => m.GENRE)),
  card("rai", tk("Raï"), tk("Une voix d'Oran qui dit son avis, contre les pères, les colonels et les tueurs."),
    "F", [[1900,1953],[1954,1973],[1974,1984],[1985,1993],[1994,1997],[1998,2008],[2009]], 38, 21, rai, () => import("./rai/genre").then(m => m.GENRE)),
  card("reggae", tk("Reggae"), tk("Comment une petite île a appris au monde à marcher sur le contretemps."),
    "A", [[1948,1965],[1966,1971],[1972,1976],[1977,1984],[1985,1999],[2000]], 38, 18, reggae, () => import("./reggae/genre").then(m => m.GENRE)),
  card("samba", tk("Samba"), tk("D'une arrière-cour surveillée par la police au plus grand spectacle du monde."),
    "A", [[1870,1922],[1923,1937],[1938,1955],[1956,1966],[1967,1977],[1978,1999],[2000]], 45, 20, samba, () => import("./samba/genre").then(m => m.GENRE)),
  card("electro", tk("Électro"), tk("Comment on a appris à faire de la musique sans cordes, sans souffle et presque sans mains."),
    "E", [[1913,1959],[1960,1979],[1980,1987],[1988,1994],[1995,2009],[2010]], 41, 17, electro, () => import("./electro/genre").then(m => m.GENRE), null),
  card("punk", tk("Punk"), tk("Trois accords, une épingle à nourrice et l'idée que n'importe qui peut le faire."),
    "E", [[1966,1973],[1974,1975],[1976,1977],[1978,1980],[1981,1990],[1991,2004],[2005]], 45, 19, punk, () => import("./punk/genre").then(m => m.GENRE), "punkuk"),
  card("funk", tk("Funk"), tk("Comment un seul temps, frappé plus fort que les autres, a remis toute la musique debout."),
    "A", [[1964,1969],[1970,1974],[1975,1979],[1980,1989],[1990,2003],[2004]], 37, 17, funk, () => import("./funk/genre").then(m => m.GENRE)),
  card("country", tk("Country"), tk("Des violons de montagne aux stades : l'Amérique racontée par ceux qui n'y ont pas gagné."),
    "A", [[1922,1932],[1933,1946],[1947,1957],[1958,1968],[1969,1985],[1986,2005],[2006]], 45, 20, country, () => import("./country/genre").then(m => m.GENRE)),
  card("afrobeat", tk("Afrobeat"), tk("Comment un homme a déclaré sa maison indépendante, et comment sa musique danse encore sans lui."),
    "F", [[1920,1959],[1960,1968],[1969,1976],[1977,1997],[1998,2010],[2011]], 30, 18, afrobeat, () => import("./afrobeat/genre").then(m => m.GENRE)),
  card("zouk", tk("Zouk"), tk("Deux îles, un tambour interdit, et un groupe qui a rempli tous les stades sans changer de langue."),
    "A", [[1902,1954],[1955,1978],[1979,1984],[1985,1989],[1990,2012],[2013]], 35, 17, zouk, () => import("./zouk/genre").then(m => m.GENRE)),
  card("bossa", tk("Bossa nova"), tk("Comment une voix presque muette, née dans une salle de bains, a fait taire le monde entier."),
    "A", [[1917,1945],[1946,1959],[1960,1966],[1967,1979],[1980,1999],[2000]], 38, 17, bossa, () => import("./bossa/genre").then(m => m.GENRE)),
  card("chicagohouse", tk("Chicago house"), tk("On avait brûlé le disco. Il est revenu par la cave, avec une boîte à rythmes."),
    "A", [[1977,1982],[1983,1985],[1986,1987],[1988,1989],[1990,1999],[2000,2014],[2015]], 38, 19, chicagohouse, () => import("./chicagohouse/genre").then(m => m.GENRE)),
  card("flamenco", tk("Flamenco"), tk("Une voix qui casse, des mains qui claquent, et six siècles de portes fermées."),
    "E", [[1842,1909],[1910,1935],[1936,1959],[1960,1979],[1980,1999],[2000]], 39, 16, flamenco, () => import("./flamenco/genre").then(m => m.GENRE)),
  card("jpop", tk("J-pop"), tk("D'une actrice de 1914 à une chanteuse qui n'existe pas, un siècle de refrains japonais."),
    "S", [[1914,1945],[1946,1969],[1970,1977],[1978,1987],[1988,1995],[1996,2004],[2005,2015],[2016]], 55, 25, jpop, () => import("./jpop/genre").then(m => m.GENRE)),
  card("bollywood", tk("Bollywood"), tk("Le pays où toutes les chansons ont d'abord été des films, et où les voix restent cachées."),
    "S", [[1931,1946],[1947,1959],[1960,1969],[1970,1981],[1982,1997],[1998]], 39, 18, bollywood, () => import("./bollywood/genre").then(m => m.GENRE)),
  card("fado", tk("Fado"), tk("Des ruelles de Lisbonne au Panthéon : la chanson qui a survécu à une dictature."),
    "E", [[1820,1868],[1869,1925],[1926,1938],[1939,1961],[1962,1989],[1990,2010],[2011]], 39, 20, fado, () => import("./fado/genre").then(m => m.GENRE)),
  card("kpop", tk("K-pop"), tk("Comment un pays où l'on coupait les cheveux des chanteurs a fini par faire danser la planète."),
    "S", [[1926,1959],[1960,1991],[1992,1998],[1999,2008],[2009,2016],[2017]], 37, 18, kpop, () => import("./kpop/genre").then(m => m.GENRE)),
  card("gospel", tk("Gospel"), tk("Des chants d'esclaves aux plus grandes scènes du monde : une musique née pour tenir debout."),
    "A", [[1865,1915],[1916,1933],[1934,1946],[1947,1959],[1960,1966],[1967,1992],[1993]], 44, 20, gospel, () => import("./gospel/genre").then(m => m.GENRE)),
  card("argentina", tk("Tango & rock argentin"), tk("D'un port plein d'exilés à un radeau en bois : deux musiques qui refusent de baisser les yeux."),
    "A", [[1880,1916],[1917,1935],[1936,1954],[1955,1966],[1967,1982],[1983,2000],[2001]], 45, 20, argentina, () => import("./argentina/genre").then(m => m.GENRE)),
  card("reggaeton", tk("Reggaeton"), tk("Comment un rythme de Jamaïque, passé par le Panama, est devenu la fierté de Porto Rico."),
    "A", [[1985,1992],[1993,2001],[2002,2006],[2007,2015],[2016,2019],[2020]], 40, 17, reggaeton, () => import("./reggaeton/genre").then(m => m.GENRE)),
  card("italia", tk("Italie"), tk("Du ténor au synthétiseur, un pays qui chante même quand il se tait."),
    "E", [[1880,1939],[1940,1959],[1960,1969],[1970,1979],[1980,1991],[1992]], 42, 16, italia, () => import("./italia/genre").then(m => m.GENRE)),
  card("rumbacongo", tk("Rumba congolaise"), tk("Partie du Congo dans les cales, revenue sur des disques de Cuba, elle a fait danser toute l'Afrique."),
    "F", [[1930,1952],[1953,1960],[1961,1969],[1970,1979],[1980,1989],[1990,2005],[2006]], 35, 20, rumbacongo, () => import("./rumbacongo/genre").then(m => m.GENRE)),
  card("mali", tk("Mali"), tk("Comment des familles chantent la même histoire depuis huit cents ans, et l'ont branchée sur un ampli."),
    "F", [[1235,1959],[1960,1969],[1970,1984],[1985,1999],[2000,2011],[2012]], 33, 18, mali, () => import("./mali/genre").then(m => m.GENRE)),
  card("newwave", tk("New wave"), tk("Les enfants du punk ont trouvé des synthétiseurs, du maquillage et une caméra."),
    "E", [[1975,1976],[1977,1978],[1979,1979],[1980,1981],[1982,1984],[1985,1992],[2001]], 45, 19, newwave, () => import("./newwave/genre").then(m => m.GENRE)),
  card("citypop", tk("City Pop"), tk("La musique d'un pays qui se croyait riche pour toujours, oubliée, puis retrouvée par un algorithme."),
    "S", [[1964,1972],[1973,1978],[1979,1981],[1982,1988],[1989,2009],[2010]], 34, 17, citypop, () => import("./citypop/genre").then(m => m.GENRE)),
  card("detroittechno", tk("Detroit techno"), tk("Une ville que l'on disait finie, trois lycéens, et la musique du siècle suivant."),
    "A", [[1955,1976],[1977,1984],[1985,1988],[1989,1994],[1995,1999],[2000,2012],[2013]], 41, 19, detroittechno, () => import("./detroittechno/genre").then(m => m.GENRE)),
  card("cumbia", tk("Cumbia"), tk("Un pas glissé né au bord d'un fleuve, qui a fini par faire danser tout un continent."),
    "A", [[1888,1939],[1940,1959],[1960,1974],[1975,1989],[1990,2005],[2006]], 34, 17, cumbia, () => import("./cumbia/genre").then(m => m.GENRE)),
  card("grunge", tk("Grunge"), tk("Comment des gars trempés, au bout du monde, ont renversé la pop en un hiver."),
    "A", [[1977,1985],[1986,1989],[1990,1990],[1991,1992],[1993,1994],[1995,2009],[2010]], 45, 19, grunge, () => import("./grunge/genre").then(m => m.GENRE)),
  card("ukgarage", tk("UK garage"), tk("Des tours, des antennes pirates et une basse qui bégaie : le son que Londres s'est fabriqué tout seul."),
    "E", [[1948,1991],[1992,1996],[1997,2001],[2002,2009],[2010,2016],[2017]], 39, 17, ukgarage, () => import("./ukgarage/genre").then(m => m.GENRE), null),
  card("afrobeats", tk("Afrobeats"), tk("Lagos a enregistré ses tubes dans des chambres, puis le monde entier les a dansés."),
    "F", [[1965,1997],[1998,2007],[2008,2013],[2014,2017],[2018,2020],[2021]], 34, 17, afrobeats, () => import("./afrobeats/genre").then(m => m.GENRE)),
  card("nordic", tk("Pop nordique"), tk("Comment un pays de neuf mois d'hiver a appris au monde entier à chanter le refrain."),
    "E", [[1893,1957],[1958,1973],[1974,1982],[1983,1999],[2000,2009],[2010]], 41, 18, nordic, () => import("./nordic/genre").then(m => m.GENRE)),
  card("amapiano", tk("Amapiano"), tk("Une musique passée de téléphone en téléphone, dans les minibus, avant de faire danser le monde."),
    "F", [[1990,2011],[2012,2016],[2017,2019],[2020,2021],[2022,2023],[2024]], 32, 18, amapiano, () => import("./amapiano/genre").then(m => m.GENRE)),
  card("jjazz", tk("Jazz japonais"), tk("Comment un pays a interdit le jazz, l'a rejoué dans les ruines, puis l'a écouté mieux que personne."),
    "S", [[1920,1944],[1945,1959],[1960,1968],[1969,1979],[1980,1999],[2000]], 36, 17, jjazz, () => import("./jjazz/genre").then(m => m.GENRE)),
  card("tropicalia", tk("Tropicália"), tk("Comment des guitares électriques et une robe en plastique ont mis une dictature en colère."),
    "A", [[1942,1966],[1967,1968],[1969,1972],[1973,1979],[1980,1999],[2000]], 33, 18, tropicalia, () => import("./tropicalia/genre").then(m => m.GENRE), null),
  card("krautrock", tk("Krautrock"), tk("Comment des enfants de l'après-guerre ont tout effacé, puis roulé tout droit vers le futur."),
    "E", [[1945,1967],[1968,1970],[1971,1973],[1974,1976],[1977,1989],[1990]], 37, 17, krautrock, () => import("./krautrock/genre").then(m => m.GENRE)),
  card("anatolia", tk("Rock anatolien"), tk("Un luth de village branché sur un ampli, un pays en ébullition, et des disques sauvés de l'oubli."),
    "S", [[1923,1960],[1961,1967],[1968,1973],[1974,1979],[1980,1999],[2000]], 32, 17, anatolia, () => import("./anatolia/genre").then(m => m.GENRE)),
  card("ethiopiques", tk("Éthiopiques"), tk("Quarante orphelins, un empereur et un marchand de disques têtu : le son qui ne ressemble à aucun autre."),
    "F", [[1896,1940],[1941,1962],[1963,1973],[1974,1996],[1997,2008],[2009]], 33, 18, ethiopiques, () => import("./ethiopiques/genre").then(m => m.GENRE)),
  card("iceland", tk("Islande"), tk("Une île de poètes sans instruments, devenue le pays le plus étrange de la carte."),
    "E", [[874,1943],[1944,1979],[1980,1992],[1993,2001],[2002,2010],[2011]], 36, 18, iceland, () => import("./iceland/genre").then(m => m.GENRE)),
  card("shibuya", tk("Shibuya-kei"), tk("Un quartier, trois rues, des magasins de disques : la pop fabriquée par ceux qui avaient tout écouté."),
    "S", [[1973,1987],[1988,1991],[1992,1994],[1995,1998],[1999,2009],[2010]], 37, 18, shibuya, () => import("./shibuya/genre").then(m => m.GENRE)),
  card("outback", tk("Australie"), tk("Un continent où l'on chante depuis soixante mille ans, et où l'on branche l'ampli très fort depuis soixante-dix."),
    "S", [[1956,1972],[1973,1982],[1983,1989],[1990,1999],[2000,2009],[2010]], 40, 19, outback, () => import("./outback/genre").then(m => m.GENRE))
];
