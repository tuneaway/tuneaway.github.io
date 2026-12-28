/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  oran: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2f/Oud_music_by_Andy_R._Jordan_1V2_long.wav/Oud_music_by_Andy_R._Jordan_1V2_long.wav.mp3", title: "Oud", by: "Andy R. Jordan", page: "https://commons.wikimedia.org/wiki/File:Oud_music_by_Andy_R._Jordan_1V2_long.wav", licence: "CC BY-SA 3.0", lufs: -14.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Oud_music_by_Andy_R._Jordan_2v2.wav/Oud_music_by_Andy_R._Jordan_2v2.wav.mp3", title: "Oud, deuxième pièce", by: "Andy R. Jordan", page: "https://commons.wikimedia.org/wiki/File:Oud_music_by_Andy_R._Jordan_2v2.wav", licence: "CC BY-SA 3.0", lufs: -14.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f0/Audial_-_Arabian_Riches.ogg/Audial_-_Arabian_Riches.ogg.mp3", title: "Arabian Riches", by: "Audial", page: "https://commons.wikimedia.org/wiki/File:Audial_-_Arabian_Riches.ogg", licence: "CC BY-SA 3.0", lufs: -12.6}
  ],
  wahrani: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/17/Lessazo_-_06_-_Je_ne_sais_plus.ogg/Lessazo_-_06_-_Je_ne_sais_plus.ogg.mp3", title: "Je ne sais plus", by: "Lessazo", page: "https://commons.wikimedia.org/wiki/File:Lessazo_-_06_-_Je_ne_sais_plus.ogg", licence: "FAL", lufs: -21.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9e/Turku_Nomads_of_the_Silk_Road_-_09_-_-Drum_Solo.ogg/Turku_Nomads_of_the_Silk_Road_-_09_-_-Drum_Solo.ogg.mp3", title: "-Drum Solo", by: "Turku Nomads of the Silk Road", page: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_09_-_-Drum_Solo.ogg", licence: "CC BY 4.0", lufs: -19.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Turku_Nomads_of_the_Silk_Road_-_02_-_Fidayda.ogg/Turku_Nomads_of_the_Silk_Road_-_02_-_Fidayda.ogg.mp3", title: "Fidayda", by: "Turku, Nomads of the Silk Road", page: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_02_-_Fidayda.ogg", licence: "CC BY 4.0", lufs: -20.4}
  ],
  cheb: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/10/East_of_Tunesia_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100246%29.oga/East_of_Tunesia_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100246%29.oga.mp3", title: "East of Tunesia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:East_of_Tunesia_(MacLeod,_Kevin)_(ISRC_USUAN1100246).oga", licence: "CC BY 3.0 us", lufs: -22.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2e/Turku_Nomads_of_the_Silk_Road_-_12_-_-Harman_Dali.ogg/Turku_Nomads_of_the_Silk_Road_-_12_-_-Harman_Dali.ogg.mp3", title: "-Harman Dali", by: "Turku Nomads of the Silk Road", page: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_12_-_-Harman_Dali.ogg", licence: "CC BY 4.0", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/45/Turku_Nomads_of_the_Silk_Road_-_06_-_-Misket.ogg/Turku_Nomads_of_the_Silk_Road_-_06_-_-Misket.ogg.mp3", title: "Misket", by: "Turku, Nomads of the Silk Road", page: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_06_-_-Misket.ogg", licence: "CC BY 4.0", lufs: -15.2}
  ],
  bobigny: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a0/Airglow_-_09_-_Innermission.ogg/Airglow_-_09_-_Innermission.ogg.mp3", title: "Innermission", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_09_-_Innermission.ogg", licence: "CC BY 4.0", lufs: -12.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Turku_Nomads_of_the_Silk_Road_-_11_-_-Sut_Ictim_Dilim_Yandi.ogg/Turku_Nomads_of_the_Silk_Road_-_11_-_-Sut_Ictim_Dilim_Yandi.ogg.mp3", title: "-Sut Ictim Dilim Yandi", by: "Turku Nomads of the Silk Road", page: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_11_-_-Sut_Ictim_Dilim_Yandi.ogg", licence: "CC BY 4.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bd/Turku_Nomads_of_the_Silk_Road_-_14_-_-Bir_Demet_Yasemen.ogg/Turku_Nomads_of_the_Silk_Road_-_14_-_-Bir_Demet_Yasemen.ogg.mp3", title: "-Bir Demet Yasemen", by: "Turku Nomads of the Silk Road", page: "https://commons.wikimedia.org/wiki/File:Turku_Nomads_of_the_Silk_Road_-_14_-_-Bir_Demet_Yasemen.ogg", licence: "CC BY 4.0", lufs: -24}
  ],
  nuit: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/03/Miri%27s_Magic_Dance_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100157%29.oga/Miri%27s_Magic_Dance_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100157%29.oga.mp3", title: "Miri's Magic Dance", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Miri%27s_Magic_Dance_(MacLeod,_Kevin)_(ISRC_USUAN1100157).oga", licence: "CC BY 3.0 us", lufs: -15.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Airglow_-_02_-_Cepheid_Disk.ogg/Airglow_-_02_-_Cepheid_Disk.ogg.mp3", title: "Cepheid Disk", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_02_-_Cepheid_Disk.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ],
  soleils: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Soft_and_Furious_-_09_-_Horizon_Ending.ogg/Soft_and_Furious_-_09_-_Horizon_Ending.ogg.mp3", title: "Horizon Ending", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_09_-_Horizon_Ending.ogg", licence: "CC0", lufs: -12.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/18/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg.mp3", title: "Nothing Like Captain Crunch", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg", licence: "CC BY 3.0", lufs: -8.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5b/Broke_For_Free_-_05_-_Hella.ogg/Broke_For_Free_-_05_-_Hella.ogg.mp3", title: "Hella", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_05_-_Hella.ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Broke_For_Free_-_07_-_At_The_Count.ogg/Broke_For_Free_-_07_-_At_The_Count.ogg.mp3", title: "At The Count", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_07_-_At_The_Count.ogg", licence: "CC BY 3.0", lufs: -11}
  ]
};
