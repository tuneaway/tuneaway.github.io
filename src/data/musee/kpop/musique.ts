/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  trot: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Old_Arirang.wav/Old_Arirang.wav.mp3", title: "Arirang", by: "Commission coréenne du droit d'auteur", page: "https://commons.wikimedia.org/wiki/File:Old_Arirang.wav", licence: "CC BY 4.0", lufs: -13.3}
  ],
  folk: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/Pierce_Mu_-_04_-_-04-_Nightingales.ogg/Pierce_Mu_-_04_-_-04-_Nightingales.ogg.mp3", title: "Nightingales", by: "Pierce Murphy", page: "https://commons.wikimedia.org/wiki/File:Pierce_Mu_-_04_-_-04-_Nightingales.ogg", licence: "CC BY 4.0", lufs: -16}
  ],
  taiji: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Nctrnm_-_02_-_Bubble.ogg/Nctrnm_-_02_-_Bubble.ogg.mp3", title: "Bubble", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_02_-_Bubble.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6}
  ],
  hallyu: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8}
  ],
  gangnam: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg.mp3", title: "Dance", by: "Infraction", page: "https://commons.wikimedia.org/wiki/File:Infraction_-_Dance_(Upbeat_Creative_Future_Pop).ogg", licence: "CC BY 3.0", lufs: -9.7}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg.mp3", title: "Alive (Doing It Right)", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Mise_-_04_-_Its_Not_Me_Instrumental.ogg/Mise_-_04_-_Its_Not_Me_Instrumental.ogg.mp3", title: "It's Not Me!", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_04_-_Its_Not_Me_Instrumental.ogg", licence: "CC BY 4.0", lufs: -20.8}
  ]
};
