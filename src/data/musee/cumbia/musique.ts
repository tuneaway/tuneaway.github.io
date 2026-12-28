/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  cote: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Cumbia_Paname%C3%B1a.ogg/Cumbia_Paname%C3%B1a.ogg.mp3", title: "Cumbia panaméenne", by: "José Augusto Broce", page: "https://commons.wikimedia.org/wiki/File:Cumbia_Paname%C3%B1a.ogg", licence: "Public domain", lufs: -18},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3}
  ],
  bigband: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/98/Juanitos_-_03_-_Black_Samba.ogg/Juanitos_-_03_-_Black_Samba.ogg.mp3", title: "Black Samba", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_03_-_Black_Samba.ogg", licence: "CC BY-SA 2.0 fr", lufs: -6.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7}
  ],
  medellin: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/67/Rebajada_Campanera.ogg/Rebajada_Campanera.ogg.mp3", title: "Rebajada campanera", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Rebajada_Campanera.ogg", licence: "CC BY-SA 4.0", lufs: -19.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg.mp3", title: "Tiki Bar Mixer", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/92/Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg/Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg.mp3", title: "Torchlight Tango Main Theme", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg", licence: "CC BY 4.0", lufs: -16.4}
  ],
  voyage: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg.mp3", title: "Exotic Jam", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Exotic_Jam_(Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam).ogg", licence: "CC BY 3.0", lufs: -14},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/64/Frank_Ferera%2C_Helen_Louise_-_Hawaiian_Portuguese_Tango.ogg/Frank_Ferera%2C_Helen_Louise_-_Hawaiian_Portuguese_Tango.ogg.mp3", title: "Hawaiian Portuguese Tango", by: "Frank Ferera, Helen Louise", page: "https://commons.wikimedia.org/wiki/File:Frank_Ferera,_Helen_Louise_-_Hawaiian_Portuguese_Tango.ogg", licence: "Public domain", lufs: -18.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Kevin_MacLeod_-_Beach_Party.ogg/Kevin_MacLeod_-_Beach_Party.ogg.mp3", title: "Beach Party", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Beach_Party.ogg", licence: "CC BY 3.0", lufs: -10.9}
  ],
  villera: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Kevin_MacLeod_-_Danse_Morialta.ogg/Kevin_MacLeod_-_Danse_Morialta.ogg.mp3", title: "Danse Morialta", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Danse_Morialta.ogg", licence: "CC BY 3.0", lufs: -15.9}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/df/Cumbia_en_el_tianguis_de_los_muertitos.wav/Cumbia_en_el_tianguis_de_los_muertitos.wav.mp3", title: "Cumbia au marché des morts", by: "KONTRA.PKC", page: "https://commons.wikimedia.org/wiki/File:Cumbia_en_el_tianguis_de_los_muertitos.wav", licence: "CC BY-SA 4.0", lufs: -17.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/El_zombi_flash_-_01_-_Resiste.ogg/El_zombi_flash_-_01_-_Resiste.ogg.mp3", title: "Resiste!", by: "el zombi flash", page: "https://commons.wikimedia.org/wiki/File:El_zombi_flash_-_01_-_Resiste.ogg", licence: "CC BY 4.0", lufs: -12.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Bushwick_Tarantella_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1300002%29.oga/Bushwick_Tarantella_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1300002%29.oga.mp3", title: "Bushwick Tarantella", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Bushwick_Tarantella_(MacLeod,_Kevin)_(ISRC_USUAN1300002).oga", licence: "CC BY 3.0 us", lufs: -14.5}
  ]
};
