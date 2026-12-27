/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  naples: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/65/Torna-a-surriento-Enrico-Caruso.ogg/Torna-a-surriento-Enrico-Caruso.ogg.mp3", title: "Torna a Surriento", by: "Enrico Caruso", year: 1904, page: "https://commons.wikimedia.org/wiki/File:Torna-a-surriento-Enrico-Caruso.ogg", licence: "Public domain", lufs: -22.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a2/Funicul%C3%AC_Funicul%C3%A0_Daddi_3569e.ogg/Funicul%C3%AC_Funicul%C3%A0_Daddi_3569e.ogg.mp3", title: "Funiculì, funiculà", by: "Francesco Daddi", year: 1906, page: "https://commons.wikimedia.org/wiki/File:Funicul%C3%AC_Funicul%C3%A0_Daddi_3569e.ogg", licence: "Public domain", lufs: -18.3}
  ],
  sanremo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Bushwick_Tarantella_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1300002%29.oga/Bushwick_Tarantella_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1300002%29.oga.mp3", title: "Bushwick Tarantella", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Bushwick_Tarantella_(MacLeod,_Kevin)_(ISRC_USUAN1300002).oga", licence: "CC BY 3.0 us", lufs: -14.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5}
  ],
  cinema: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6}
  ],
  cantautori: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg.mp3", title: "Manly Nunn Steps Out", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg", licence: "CC BY 4.0", lufs: -17}
  ],
  disco: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Stringed_Disco_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100059%29.oga/Stringed_Disco_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100059%29.oga.mp3", title: "Stringed Disco", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Stringed_Disco_(MacLeod,_Kevin)_(ISRC_USUAN1100059).oga", licence: "CC BY 3.0", lufs: -10.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a0/Airglow_-_09_-_Innermission.ogg/Airglow_-_09_-_Innermission.ogg.mp3", title: "Innermission", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_09_-_Innermission.ogg", licence: "CC BY 4.0", lufs: -12.4}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/04/Monplaisir_-_02_-_Sunset_Pink_Clouds.ogg/Monplaisir_-_02_-_Sunset_Pink_Clouds.ogg.mp3", title: "Sunset Pink Clouds", by: "Monplaisir", page: "https://commons.wikimedia.org/wiki/File:Monplaisir_-_02_-_Sunset_Pink_Clouds.ogg", licence: "CC0", lufs: -8.9}
  ]
};
