/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  ska: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1e/Yao_%26_Prince_lion.ogg/Yao_%26_Prince_lion.ogg.mp3", title: "Rythmique reggae", by: "Yao & Prince Lion", page: "https://commons.wikimedia.org/wiki/File:Yao_%26_Prince_lion.ogg", licence: "CC BY-SA 4.0", lufs: -13.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dd/Endless_Dub.ogg/Endless_Dub.ogg.mp3", title: "Endless Dub", by: "Kocha", page: "https://commons.wikimedia.org/wiki/File:Endless_Dub.ogg", licence: "CC BY-SA 3.0", lufs: -19.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/64/Dub_Techno_music.opus/Dub_Techno_music.opus.mp3", title: "Dub Techno", by: "Oskars Upenieks", page: "https://commons.wikimedia.org/wiki/File:Dub_Techno_music.opus", licence: "CC BY 3.0", lufs: -21.6}
  ],
  rocksteady: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga.mp3", title: "Tea Roots", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tea_Roots_(MacLeod,_Kevin)_(ISRC_USUAN1100472).oga", licence: "CC BY 3.0 us", lufs: -18.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2c/Stickfigure_-_01_-_Crack_in_Time.ogg/Stickfigure_-_01_-_Crack_in_Time.ogg.mp3", title: "Crack in Time", by: "Stickfigure", page: "https://commons.wikimedia.org/wiki/File:Stickfigure_-_01_-_Crack_in_Time.ogg", licence: "CC BY 3.0", lufs: -9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Stickfigure_-_05_-_Spaghetti_Western.ogg/Stickfigure_-_05_-_Spaghetti_Western.ogg.mp3", title: "Spaghetti Western", by: "Stickfigure", page: "https://commons.wikimedia.org/wiki/File:Stickfigure_-_05_-_Spaghetti_Western.ogg", licence: "CC BY 3.0", lufs: -13.9}
  ],
  roots: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/CrookedCop.ogg/CrookedCop.ogg.mp3", title: "Crooked Cop", by: "The Seed", page: "https://commons.wikimedia.org/wiki/File:CrookedCop.ogg", licence: "CC BY 3.0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8f/Stickfigure_-_03_-_Ready_For_War.ogg/Stickfigure_-_03_-_Ready_For_War.ogg.mp3", title: "Ready For War", by: "Stickfigure", page: "https://commons.wikimedia.org/wiki/File:Stickfigure_-_03_-_Ready_For_War.ogg", licence: "CC BY 3.0", lufs: -11.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Kevin_MacLeod_-_Beach_Party.ogg/Kevin_MacLeod_-_Beach_Party.ogg.mp3", title: "Beach Party", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Beach_Party.ogg", licence: "CC BY 3.0", lufs: -10.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Moon_Veil_-_03_-_Slow_Moving.ogg/Moon_Veil_-_03_-_Slow_Moving.ogg.mp3", title: "Slow Moving", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_03_-_Slow_Moving.ogg", licence: "CC BY 3.0", lufs: -13.6}
  ],
  dancehall: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg.mp3", title: "Kaotik Ice Cream Truck Reggae", by: "Frederic Lardon", page: "https://commons.wikimedia.org/wiki/File:Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg", licence: "CC0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c8/Moon_Veil_-_02_-_Snake_Charm.ogg/Moon_Veil_-_02_-_Snake_Charm.ogg.mp3", title: "Snake Charm", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_02_-_Snake_Charm.ogg", licence: "CC BY 3.0", lufs: -17.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e1/Moon_Veil_-_01_-_Mantilla.ogg/Moon_Veil_-_01_-_Mantilla.ogg.mp3", title: "Mantilla", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_01_-_Mantilla.ogg", licence: "CC BY 3.0", lufs: -17.7}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Nctrnm_-_Lipid.ogg/Nctrnm_-_Lipid.ogg.mp3", title: "Lipid", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Lipid.ogg", licence: "CC BY 4.0", lufs: -14.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Moon_Veil_-_04_-_Scorpio.ogg/Moon_Veil_-_04_-_Scorpio.ogg.mp3", title: "Scorpio", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_04_-_Scorpio.ogg", licence: "CC BY 3.0", lufs: -13.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/23/Moon_Veil_-_05_-_Up_There.ogg/Moon_Veil_-_05_-_Up_There.ogg.mp3", title: "Up There", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_05_-_Up_There.ogg", licence: "CC BY 3.0", lufs: -16.2}
  ]
};
