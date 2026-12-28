/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  cuba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg.mp3", title: "Tiki Bar Mixer", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/98/Juanitos_-_03_-_Black_Samba.ogg/Juanitos_-_03_-_Black_Samba.ogg.mp3", title: "Black Samba", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_03_-_Black_Samba.ogg", licence: "CC BY-SA 2.0 fr", lufs: -6.8}
  ],
  palladium: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/92/Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg/Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg.mp3", title: "Torchlight Tango Main Theme", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg", licence: "CC BY 4.0", lufs: -16.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/64/Frank_Ferera%2C_Helen_Louise_-_Hawaiian_Portuguese_Tango.ogg/Frank_Ferera%2C_Helen_Louise_-_Hawaiian_Portuguese_Tango.ogg.mp3", title: "Hawaiian Portuguese Tango", by: "Frank Ferera, Helen Louise", page: "https://commons.wikimedia.org/wiki/File:Frank_Ferera,_Helen_Louise_-_Hawaiian_Portuguese_Tango.ogg", licence: "Public domain", lufs: -18.6}
  ],
  barrio: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Kevin_MacLeod_-_Beach_Party.ogg/Kevin_MacLeod_-_Beach_Party.ogg.mp3", title: "Beach Party", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Beach_Party.ogg", licence: "CC BY 3.0", lufs: -10.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9}
  ],
  fania: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Kevin_MacLeod_-_Danse_Morialta.ogg/Kevin_MacLeod_-_Danse_Morialta.ogg.mp3", title: "Danse Morialta", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Danse_Morialta.ogg", licence: "CC BY 3.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Bushwick_Tarantella_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1300002%29.oga/Bushwick_Tarantella_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1300002%29.oga.mp3", title: "Bushwick Tarantella", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Bushwick_Tarantella_(MacLeod,_Kevin)_(ISRC_USUAN1300002).oga", licence: "CC BY 3.0 us", lufs: -14.5}
  ],
  siembra: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/El_zombi_flash_-_01_-_Resiste.ogg/El_zombi_flash_-_01_-_Resiste.ogg.mp3", title: "Resiste!", by: "el zombi flash", page: "https://commons.wikimedia.org/wiki/File:El_zombi_flash_-_01_-_Resiste.ogg", licence: "CC BY 4.0", lufs: -12.8}
  ],
  romantica: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ea/Monroeville_Music_Center_-_04_-_A004.ogg/Monroeville_Music_Center_-_04_-_A004.ogg.mp3", title: "A004", by: "Monroeville Music Center", page: "https://commons.wikimedia.org/wiki/File:Monroeville_Music_Center_-_04_-_A004.ogg", licence: "CC BY 3.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg.mp3", title: "Dance Of The Stargazer", by: "US Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg", licence: "CC0", lufs: -17.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/US_Army_Blues_-_09_-_Barbara.ogg/US_Army_Blues_-_09_-_Barbara.ogg.mp3", title: "Barbara", by: "U.S. Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_09_-_Barbara.ogg", licence: "CC0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Lukas_-_Deep.ogg/Lukas_-_Deep.ogg.mp3", title: "Deep", by: "Lukas", page: "https://commons.wikimedia.org/wiki/File:Lukas_-_Deep.ogg", licence: "CC BY 3.0", lufs: -7.9}
  ]
};
