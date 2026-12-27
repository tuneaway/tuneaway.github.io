/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  folkpark: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/92/Allvalsen_fr%C3%A5n_Grodda_-_SMV_-_SVA_BB_5355_04.wav/Allvalsen_fr%C3%A5n_Grodda_-_SMV_-_SVA_BB_5355_04.wav.mp3", title: "Allvalsen från Grodda", by: "Radio suédoise, un violoniste de Gotland", year: 1956, page: "https://commons.wikimedia.org/wiki/File:Allvalsen_fr%C3%A5n_Grodda_-_SMV_-_SVA_BB_5355_04.wav", licence: "CC0", lufs: -31.4}
  ],
  twist: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2}
  ],
  abba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg.mp3", title: "Roller Fever", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg", licence: "CC0", lufs: -12.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Stringed_Disco_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100059%29.oga/Stringed_Disco_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100059%29.oga.mp3", title: "Stringed Disco", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Stringed_Disco_(MacLeod,_Kevin)_(ISRC_USUAN1100059).oga", licence: "CC BY 3.0", lufs: -10.6}
  ],
  cheiron: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8}
  ],
  indie: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7}
  ]
};
