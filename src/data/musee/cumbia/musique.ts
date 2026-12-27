/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  cote: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Cumbia_Paname%C3%B1a.ogg/Cumbia_Paname%C3%B1a.ogg.mp3", title: "Cumbia panaméenne", by: "José Augusto Broce", page: "https://commons.wikimedia.org/wiki/File:Cumbia_Paname%C3%B1a.ogg", licence: "Public domain", lufs: -18}
  ],
  bigband: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  medellin: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/67/Rebajada_Campanera.ogg/Rebajada_Campanera.ogg.mp3", title: "Rebajada campanera", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Rebajada_Campanera.ogg", licence: "CC BY-SA 4.0", lufs: -19.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Cumbia_Paname%C3%B1a.ogg/Cumbia_Paname%C3%B1a.ogg.mp3", title: "Cumbia panaméenne", by: "José Augusto Broce", page: "https://commons.wikimedia.org/wiki/File:Cumbia_Paname%C3%B1a.ogg", licence: "Public domain", lufs: -18}
  ],
  voyage: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/67/Rebajada_Campanera.ogg/Rebajada_Campanera.ogg.mp3", title: "Rebajada campanera", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Rebajada_Campanera.ogg", licence: "CC BY-SA 4.0", lufs: -19.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg.mp3", title: "Exotic Jam", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Exotic_Jam_(Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam).ogg", licence: "CC BY 3.0", lufs: -14}
  ],
  villera: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/67/Rebajada_Campanera.ogg/Rebajada_Campanera.ogg.mp3", title: "Rebajada campanera", by: "ProtoplasmaKid", page: "https://commons.wikimedia.org/wiki/File:Rebajada_Campanera.ogg", licence: "CC BY-SA 4.0", lufs: -19.7}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/df/Cumbia_en_el_tianguis_de_los_muertitos.wav/Cumbia_en_el_tianguis_de_los_muertitos.wav.mp3", title: "Cumbia au marché des morts", by: "KONTRA.PKC", page: "https://commons.wikimedia.org/wiki/File:Cumbia_en_el_tianguis_de_los_muertitos.wav", licence: "CC BY-SA 4.0", lufs: -17.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/El_zombi_flash_-_01_-_Resiste.ogg/El_zombi_flash_-_01_-_Resiste.ogg.mp3", title: "Resiste!", by: "el zombi flash", page: "https://commons.wikimedia.org/wiki/File:El_zombi_flash_-_01_-_Resiste.ogg", licence: "CC BY 4.0", lufs: -12.8}
  ]
};
