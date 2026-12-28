/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  panama: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/CrookedCop.ogg/CrookedCop.ogg.mp3", title: "Crooked Cop", by: "The Seed", page: "https://commons.wikimedia.org/wiki/File:CrookedCop.ogg", licence: "CC BY 3.0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1e/Yao_%26_Prince_lion.ogg/Yao_%26_Prince_lion.ogg.mp3", title: "Rythmique reggae", by: "Yao & Prince Lion", page: "https://commons.wikimedia.org/wiki/File:Yao_%26_Prince_lion.ogg", licence: "CC BY-SA 4.0", lufs: -13.4}
  ],
  underground: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg.mp3", title: "Kaotik Ice Cream Truck Reggae", by: "Frederic Lardon", page: "https://commons.wikimedia.org/wiki/File:Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg", licence: "CC0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga.mp3", title: "Tea Roots", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tea_Roots_(MacLeod,_Kevin)_(ISRC_USUAN1100472).oga", licence: "CC BY 3.0 us", lufs: -18.4}
  ],
  gasolina: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/Perreo_Wiki.wav/Perreo_Wiki.wav.mp3", title: "Perreo Wiki", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Perreo_Wiki.wav", licence: "CC BY-SA 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8}
  ],
  medellin: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/Perreo_Wiki.wav/Perreo_Wiki.wav.mp3", title: "Perreo Wiki", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Perreo_Wiki.wav", licence: "CC BY-SA 4.0", lufs: -13.1}
  ],
  despacito: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/Perreo_Wiki.wav/Perreo_Wiki.wav.mp3", title: "Perreo Wiki", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Perreo_Wiki.wav", licence: "CC BY-SA 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/El_zombi_flash_-_01_-_Resiste.ogg/El_zombi_flash_-_01_-_Resiste.ogg.mp3", title: "Resiste!", by: "el zombi flash", page: "https://commons.wikimedia.org/wiki/File:El_zombi_flash_-_01_-_Resiste.ogg", licence: "CC BY 4.0", lufs: -12.8}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/94/Perreo_Wiki.wav/Perreo_Wiki.wav.mp3", title: "Perreo Wiki", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Perreo_Wiki.wav", licence: "CC BY-SA 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8}
  ]
};
