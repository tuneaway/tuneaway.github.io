/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  folkpark: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/92/Allvalsen_fr%C3%A5n_Grodda_-_SMV_-_SVA_BB_5355_04.wav/Allvalsen_fr%C3%A5n_Grodda_-_SMV_-_SVA_BB_5355_04.wav.mp3", title: "Allvalsen från Grodda", by: "Radio suédoise, un violoniste de Gotland", year: 1956, page: "https://commons.wikimedia.org/wiki/File:Allvalsen_fr%C3%A5n_Grodda_-_SMV_-_SVA_BB_5355_04.wav", licence: "CC0", lufs: -31.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/L%C3%B6vstabrukspolskan_-_SMV_-_MMF7_0691_08.wav/L%C3%B6vstabrukspolskan_-_SMV_-_MMF7_0691_08.wav.mp3", title: "Lövstabrukspolskan", by: "Archives musicales suédoises", page: "https://commons.wikimedia.org/wiki/File:L%C3%B6vstabrukspolskan_-_SMV_-_MMF7_0691_08.wav", licence: "CC0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b5/L%C3%B6vstavalsen_-_SMV_-_MMF7_0697_07.wav/L%C3%B6vstavalsen_-_SMV_-_MMF7_0697_07.wav.mp3", title: "Lövstavalsen", by: "Archives musicales suédoises", page: "https://commons.wikimedia.org/wiki/File:L%C3%B6vstavalsen_-_SMV_-_MMF7_0697_07.wav", licence: "CC0", lufs: -23.5}
  ],
  twist: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg.mp3", title: "Exotic Jam", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Exotic_Jam_(Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam).ogg", licence: "CC BY 3.0", lufs: -14}
  ],
  abba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg.mp3", title: "Roller Fever", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg", licence: "CC0", lufs: -12.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Stringed_Disco_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100059%29.oga/Stringed_Disco_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100059%29.oga.mp3", title: "Stringed Disco", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Stringed_Disco_(MacLeod,_Kevin)_(ISRC_USUAN1100059).oga", licence: "CC BY 3.0", lufs: -10.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg.mp3", title: "Dance Robot ACTIVATE", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg", licence: "CC0", lufs: -12.5}
  ],
  cheiron: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Soft_and_Furious_-_09_-_Horizon_Ending.ogg/Soft_and_Furious_-_09_-_Horizon_Ending.ogg.mp3", title: "Horizon Ending", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_09_-_Horizon_Ending.ogg", licence: "CC0", lufs: -12.6}
  ],
  indie: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Airglow_-_02_-_Cepheid_Disk.ogg/Airglow_-_02_-_Cepheid_Disk.ogg.mp3", title: "Cepheid Disk", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_02_-_Cepheid_Disk.ogg", licence: "CC BY 4.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/Airglow_-_03_-_Electrifying_Landscape.ogg/Airglow_-_03_-_Electrifying_Landscape.ogg.mp3", title: "Electrifying Landscape", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_03_-_Electrifying_Landscape.ogg", licence: "CC BY 4.0", lufs: -11.7}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Soft_and_Furious_-_04_-_Next_Time.ogg/Soft_and_Furious_-_04_-_Next_Time.ogg.mp3", title: "Next Time", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_04_-_Next_Time.ogg", licence: "CC0", lufs: -19.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9b/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg.mp3", title: "Souvenir de La Boum", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ]
};
