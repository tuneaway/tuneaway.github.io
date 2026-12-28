/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  cuba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg.mp3", title: "Tiki Bar Mixer", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -15.9}
  ],
  palladium: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg.mp3", title: "Tiki Bar Mixer", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  barrio: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Kevin_MacLeod_-_Beach_Party.ogg/Kevin_MacLeod_-_Beach_Party.ogg.mp3", title: "Beach Party", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Beach_Party.ogg", licence: "CC BY 3.0", lufs: -10.9}
  ],
  fania: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  siembra: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12}
  ],
  romantica: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3}
  ]
};
