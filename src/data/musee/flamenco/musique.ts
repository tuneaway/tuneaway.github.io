/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  origines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/JCZA_-_JCzarnecki-Flamenco.ogg/JCZA_-_JCzarnecki-Flamenco.ogg.mp3", title: "Flamenco", by: "J. Czarnecki", page: "https://commons.wikimedia.org/wiki/File:JCZA_-_JCzarnecki-Flamenco.ogg", licence: "CC BY-SA 3.0", lufs: -22.5}
  ],
  grenade: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/%22La_Farruca%22_interpretada_por_El_Mochuelo_-_restaurado.wav/%22La_Farruca%22_interpretada_por_El_Mochuelo_-_restaurado.wav.mp3", title: "La Farruca", by: "El Mochuelo", year: 1910, page: "https://commons.wikimedia.org/wiki/File:%22La_Farruca%22_interpretada_por_El_Mochuelo_-_restaurado.wav", licence: "CC BY-SA 4.0", lufs: -29.3}
  ],
  exil: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/JCZA_-_JCzarnecki-Flamenco.ogg/JCZA_-_JCzarnecki-Flamenco.ogg.mp3", title: "Flamenco", by: "J. Czarnecki", page: "https://commons.wikimedia.org/wiki/File:JCZA_-_JCzarnecki-Flamenco.ogg", licence: "CC BY-SA 3.0", lufs: -22.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a9/Alegrias_silencio.ogg/Alegrias_silencio.ogg.mp3", title: "Alegrías, silencio", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Alegrias_silencio.ogg", licence: "CC BY-SA 3.0", lufs: -14.2}
  ],
  camaron: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ce/Flamenco.oga/Flamenco.oga.mp3", title: "Flamenco", by: "Copyright Libre", page: "https://commons.wikimedia.org/wiki/File:Flamenco.oga", licence: "CC BY 3.0", lufs: -19.3}
  ],
  nuevo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a9/Alegrias_silencio.ogg/Alegrias_silencio.ogg.mp3", title: "Alegrías, silencio", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Alegrias_silencio.ogg", licence: "CC BY-SA 3.0", lufs: -14.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/JCZA_-_JCzarnecki-Flamenco.ogg/JCZA_-_JCzarnecki-Flamenco.ogg.mp3", title: "Flamenco", by: "J. Czarnecki", page: "https://commons.wikimedia.org/wiki/File:JCZA_-_JCzarnecki-Flamenco.ogg", licence: "CC BY-SA 3.0", lufs: -22.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ce/Flamenco.oga/Flamenco.oga.mp3", title: "Flamenco", by: "Copyright Libre", page: "https://commons.wikimedia.org/wiki/File:Flamenco.oga", licence: "CC BY 3.0", lufs: -19.3}
  ]
};
