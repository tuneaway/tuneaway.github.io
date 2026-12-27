/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  port: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/Villoldo-El_Choclo_%281907%29.ogg/Villoldo-El_Choclo_%281907%29.ogg.mp3", title: "El Choclo", by: "Ángel Villoldo", year: 1907, page: "https://commons.wikimedia.org/wiki/File:Villoldo-El_Choclo_(1907).ogg", licence: "Public domain", lufs: -17},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ce/Vicente_Greco%26OrqT%C3%ADpica-Don_Juan_%281910%29.ogg/Vicente_Greco%26OrqT%C3%ADpica-Don_Juan_%281910%29.ogg.mp3", title: "Don Juan", by: "Orquesta Típica Criolla de Vicente Greco", year: 1910, page: "https://commons.wikimedia.org/wiki/File:Vicente_Greco%26OrqT%C3%ADpica-Don_Juan_(1910).ogg", licence: "Public domain", lufs: -18.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/be/ElEnterriano-TanoGenaro%281913%29.ogg/ElEnterriano-TanoGenaro%281913%29.ogg.mp3", title: "El Entrerriano", by: "Quinteto Criollo Tano Genaro", year: 1913, page: "https://commons.wikimedia.org/wiki/File:ElEnterriano-TanoGenaro(1913).ogg", licence: "Public domain", lufs: -17.5}
  ],
  gardel: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/CarlosGardel-MiNocheTriste%281917%29.ogg/CarlosGardel-MiNocheTriste%281917%29.ogg.mp3", title: "Mi noche triste", by: "Carlos Gardel", year: 1917, page: "https://commons.wikimedia.org/wiki/File:CarlosGardel-MiNocheTriste(1917).ogg", licence: "Public domain", lufs: -16},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/30/Arolas-AdiosBsAs-%281917%29.ogg/Arolas-AdiosBsAs-%281917%29.ogg.mp3", title: "Adiós Buenos Aires", by: "Eduardo Arolas", year: 1917, page: "https://commons.wikimedia.org/wiki/File:Arolas-AdiosBsAs-(1917).ogg", licence: "Public domain", lufs: -24.3}
  ],
  orchestres: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Ciudad_perdida_%281%29.ogg/Ciudad_perdida_%281%29.ogg.mp3", title: "Ciudad perdida", by: "Pablogpena", page: "https://commons.wikimedia.org/wiki/File:Ciudad_perdida_(1).ogg", licence: "CC BY-SA 3.0", lufs: -16.6}
  ],
  piazzolla: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Ciudad_perdida_%281%29.ogg/Ciudad_perdida_%281%29.ogg.mp3", title: "Ciudad perdida", by: "Pablogpena", page: "https://commons.wikimedia.org/wiki/File:Ciudad_perdida_(1).ogg", licence: "CC BY-SA 3.0", lufs: -16.6}
  ],
  rocknacional: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg.mp3", title: "Exotic Jam", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Exotic_Jam_(Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam).ogg", licence: "CC BY 3.0", lufs: -14}
  ],
  democratie: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg/Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg.mp3", title: "So Alive", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg", licence: "CC BY 4.0", lufs: -11.5}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Ciudad_perdida_%281%29.ogg/Ciudad_perdida_%281%29.ogg.mp3", title: "Ciudad perdida", by: "Pablogpena", page: "https://commons.wikimedia.org/wiki/File:Ciudad_perdida_(1).ogg", licence: "CC BY-SA 3.0", lufs: -16.6}
  ]
};
