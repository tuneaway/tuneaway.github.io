/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  port: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/Villoldo-El_Choclo_%281907%29.ogg/Villoldo-El_Choclo_%281907%29.ogg.mp3", title: "El Choclo", by: "Ángel Villoldo", year: 1907, page: "https://commons.wikimedia.org/wiki/File:Villoldo-El_Choclo_(1907).ogg", licence: "Public domain", lufs: -17},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ce/Vicente_Greco%26OrqT%C3%ADpica-Don_Juan_%281910%29.ogg/Vicente_Greco%26OrqT%C3%ADpica-Don_Juan_%281910%29.ogg.mp3", title: "Don Juan", by: "Orquesta Típica Criolla de Vicente Greco", year: 1910, page: "https://commons.wikimedia.org/wiki/File:Vicente_Greco%26OrqT%C3%ADpica-Don_Juan_(1910).ogg", licence: "Public domain", lufs: -18.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/be/ElEnterriano-TanoGenaro%281913%29.ogg/ElEnterriano-TanoGenaro%281913%29.ogg.mp3", title: "El Entrerriano", by: "Quinteto Criollo Tano Genaro", year: 1913, page: "https://commons.wikimedia.org/wiki/File:ElEnterriano-TanoGenaro(1913).ogg", licence: "Public domain", lufs: -17.5}
  ],
  gardel: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ab/Gardel-Razzano-El_carretero_%281922%29.ogg/Gardel-Razzano-El_carretero_%281922%29.ogg.mp3", title: "El carretero", by: "Carlos Gardel et José Razzano", year: 1922, page: "https://commons.wikimedia.org/wiki/File:Gardel-Razzano-El_carretero_(1922).ogg", licence: "Public domain", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/CarlosGardel-MiNocheTriste%281917%29.ogg/CarlosGardel-MiNocheTriste%281917%29.ogg.mp3", title: "Mi noche triste", by: "Carlos Gardel", year: 1917, page: "https://commons.wikimedia.org/wiki/File:CarlosGardel-MiNocheTriste(1917).ogg", licence: "Public domain", lufs: -16},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/30/Arolas-AdiosBsAs-%281917%29.ogg/Arolas-AdiosBsAs-%281917%29.ogg.mp3", title: "Adiós Buenos Aires", by: "Eduardo Arolas", year: 1917, page: "https://commons.wikimedia.org/wiki/File:Arolas-AdiosBsAs-(1917).ogg", licence: "Public domain", lufs: -24.3}
  ],
  orchestres: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Ciudad_perdida_%281%29.ogg/Ciudad_perdida_%281%29.ogg.mp3", title: "Ciudad perdida", by: "Pablogpena", page: "https://commons.wikimedia.org/wiki/File:Ciudad_perdida_(1).ogg", licence: "CC BY-SA 3.0", lufs: -16.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3}
  ],
  piazzolla: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/81/US_Army_Blues_-_02_-_Main_Stem.ogg/US_Army_Blues_-_02_-_Main_Stem.ogg.mp3", title: "Main Stem", by: "US Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_02_-_Main_Stem.ogg", licence: "CC0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg.mp3", title: "Dance Of The Stargazer", by: "US Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg", licence: "CC0", lufs: -17.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/79/US_Army_Blues_-_07_-_Bayou_Farewell.ogg/US_Army_Blues_-_07_-_Bayou_Farewell.ogg.mp3", title: "Bayou Farewell", by: "U.S. Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_07_-_Bayou_Farewell.ogg", licence: "CC0", lufs: -18}
  ],
  rocknacional: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg.mp3", title: "Exotic Jam", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Exotic_Jam_(Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam).ogg", licence: "CC BY 3.0", lufs: -14},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2}
  ],
  democratie: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg/Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg.mp3", title: "So Alive", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg", licence: "CC BY 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Jon_Worthy_and_the_Bends_-_03_-_Have_It_Your_Way.ogg/Jon_Worthy_and_the_Bends_-_03_-_Have_It_Your_Way.ogg.mp3", title: "Have It Your Way", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_03_-_Have_It_Your_Way.ogg", licence: "CC BY 4.0", lufs: -9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Jon_Worthy_and_the_Bends_-_06_-_A_Life_I_Believe.ogg/Jon_Worthy_and_the_Bends_-_06_-_A_Life_I_Believe.ogg.mp3", title: "A Life I Believe", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_06_-_A_Life_I_Believe.ogg", licence: "CC BY 4.0", lufs: -6.3}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Zigo_-_03_-_trodal.ogg/Zigo_-_03_-_trodal.ogg.mp3", title: "trodal", by: ".zigo", page: "https://commons.wikimedia.org/wiki/File:Zigo_-_03_-_trodal.ogg", licence: "CC BY 4.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/98/Juanitos_-_03_-_Black_Samba.ogg/Juanitos_-_03_-_Black_Samba.ogg.mp3", title: "Black Samba", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_03_-_Black_Samba.ogg", licence: "CC BY-SA 2.0 fr", lufs: -6.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7}
  ]
};
