/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  ska: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1e/Yao_%26_Prince_lion.ogg/Yao_%26_Prince_lion.ogg.mp3", title: "Rythmique reggae", by: "Yao & Prince Lion", page: "https://commons.wikimedia.org/wiki/File:Yao_%26_Prince_lion.ogg", licence: "CC BY-SA 4.0", lufs: -13.4}
  ],
  rocksteady: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga.mp3", title: "Tea Roots", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tea_Roots_(MacLeod,_Kevin)_(ISRC_USUAN1100472).oga", licence: "CC BY 3.0 us", lufs: -18.4}
  ],
  roots: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga.mp3", title: "Tea Roots", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tea_Roots_(MacLeod,_Kevin)_(ISRC_USUAN1100472).oga", licence: "CC BY 3.0 us", lufs: -18.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/CrookedCop.ogg/CrookedCop.ogg.mp3", title: "Crooked Cop", by: "The Seed", page: "https://commons.wikimedia.org/wiki/File:CrookedCop.ogg", licence: "CC BY 3.0", lufs: -16.8}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/CrookedCop.ogg/CrookedCop.ogg.mp3", title: "Crooked Cop", by: "The Seed", page: "https://commons.wikimedia.org/wiki/File:CrookedCop.ogg", licence: "CC BY 3.0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1e/Yao_%26_Prince_lion.ogg/Yao_%26_Prince_lion.ogg.mp3", title: "Rythmique reggae", by: "Yao & Prince Lion", page: "https://commons.wikimedia.org/wiki/File:Yao_%26_Prince_lion.ogg", licence: "CC BY-SA 4.0", lufs: -13.4}
  ],
  dancehall: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg.mp3", title: "Kaotik Ice Cream Truck Reggae", by: "Frederic Lardon", page: "https://commons.wikimedia.org/wiki/File:Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg", licence: "CC0", lufs: -16.8}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga.mp3", title: "Tea Roots", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tea_Roots_(MacLeod,_Kevin)_(ISRC_USUAN1100472).oga", licence: "CC BY 3.0 us", lufs: -18.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg.mp3", title: "Kaotik Ice Cream Truck Reggae", by: "Frederic Lardon", page: "https://commons.wikimedia.org/wiki/File:Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg", licence: "CC0", lufs: -16.8}
  ]
};
