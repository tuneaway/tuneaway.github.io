/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  avant: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/Monroeville_Music_Center_-_04_-_A004.ogg/Monroeville_Music_Center_-_04_-_A004.ogg.mp3", title: "A004", by: "Monroeville Music Center", page: "https://commons.wikimedia.org/wiki/File:Monroeville_Music_Center_-_04_-_A004.ogg", licence: "CC BY 3.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/aa/Monroeville_Music_Center_-_01_-_A001.ogg/Monroeville_Music_Center_-_01_-_A001.ogg.mp3", title: "A001", by: "Monroeville Music Center", page: "https://commons.wikimedia.org/wiki/File:Monroeville_Music_Center_-_01_-_A001.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d2/Monroeville_Music_Center_-_02_-_A002.ogg/Monroeville_Music_Center_-_02_-_A002.ogg.mp3", title: "A002", by: "Monroeville Music Center", page: "https://commons.wikimedia.org/wiki/File:Monroeville_Music_Center_-_02_-_A002.ogg", licence: "CC BY 3.0", lufs: -13.5}
  ],
  flippers: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c3/Komiku_-_03_-_Interview_in_a_pub.ogg/Komiku_-_03_-_Interview_in_a_pub.ogg.mp3", title: "Interview in a Pub", by: "Komiku", page: "https://commons.wikimedia.org/wiki/File:Komiku_-_03_-_Interview_in_a_pub.ogg", licence: "CC0", lufs: -15.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg.mp3", title: "Tiki Bar Mixer", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3}
  ],
  disquaires: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  export: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Soft_and_Furious_-_09_-_Horizon_Ending.ogg/Soft_and_Furious_-_09_-_Horizon_Ending.ogg.mp3", title: "Horizon Ending", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_09_-_Horizon_Ending.ogg", licence: "CC0", lufs: -12.6}
  ],
  apres: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/UltraCat_-_03_-_Unexpected_Little_Happenings.ogg/UltraCat_-_03_-_Unexpected_Little_Happenings.ogg.mp3", title: "Unexpected Little Happenings", by: "UltraCat", page: "https://commons.wikimedia.org/wiki/File:UltraCat_-_03_-_Unexpected_Little_Happenings.ogg", licence: "CC BY 3.0", lufs: -11.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Lukas_-_Deep.ogg/Lukas_-_Deep.ogg.mp3", title: "Deep", by: "Lukas", page: "https://commons.wikimedia.org/wiki/File:Lukas_-_Deep.ogg", licence: "CC BY 3.0", lufs: -7.9}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/50/Ian_Alex_Mac_-_08_-_Neon_Koto.ogg/Ian_Alex_Mac_-_08_-_Neon_Koto.ogg.mp3", title: "Neon Koto", by: "Ian Alex Mac", page: "https://commons.wikimedia.org/wiki/File:Ian_Alex_Mac_-_08_-_Neon_Koto.ogg", licence: "CC BY 4.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Soft_and_Furious_-_04_-_Next_Time.ogg/Soft_and_Furious_-_04_-_Next_Time.ogg.mp3", title: "Next Time", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_04_-_Next_Time.ogg", licence: "CC0", lufs: -19.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9b/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg.mp3", title: "Souvenir de La Boum", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ]
};
