/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  trot: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Old_Arirang.wav/Old_Arirang.wav.mp3", title: "Arirang", by: "Commission coréenne du droit d'auteur", page: "https://commons.wikimedia.org/wiki/File:Old_Arirang.wav", licence: "CC BY 4.0", lufs: -13.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/Gangwondo_Arirang.wav/Gangwondo_Arirang.wav.mp3", title: "Gangwondo Arirang", by: "Commission coréenne du droit d'auteur", page: "https://commons.wikimedia.org/wiki/File:Gangwondo_Arirang.wav", licence: "CC BY 4.0", lufs: -12.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Gyeonggi_Arirang.wav/Gyeonggi_Arirang.wav.mp3", title: "Gyeonggi Arirang", by: "Commission coréenne du droit d'auteur", page: "https://commons.wikimedia.org/wiki/File:Gyeonggi_Arirang.wav", licence: "CC BY 4.0", lufs: -13.2}
  ],
  folk: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/Pierce_Mu_-_04_-_-04-_Nightingales.ogg/Pierce_Mu_-_04_-_-04-_Nightingales.ogg.mp3", title: "Nightingales", by: "Pierce Murphy", page: "https://commons.wikimedia.org/wiki/File:Pierce_Mu_-_04_-_-04-_Nightingales.ogg", licence: "CC BY 4.0", lufs: -16},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/Doctor_Turtle_-_01_-_Always_The_Teasmade_Never_The_Tease.ogg/Doctor_Turtle_-_01_-_Always_The_Teasmade_Never_The_Tease.ogg.mp3", title: "Always The Teasmade Never The Tease", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Always_The_Teasmade_Never_The_Tease.ogg", licence: "CC BY 4.0", lufs: -19.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg.mp3", title: "Lullaby For Democracy", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg", licence: "CC BY 4.0", lufs: -21.6}
  ],
  taiji: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Nctrnm_-_02_-_Bubble.ogg/Nctrnm_-_02_-_Bubble.ogg.mp3", title: "Bubble", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_02_-_Bubble.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/18/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg.mp3", title: "Nothing Like Captain Crunch", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg", licence: "CC BY 3.0", lufs: -8.6}
  ],
  hallyu: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Soft_and_Furious_-_09_-_Horizon_Ending.ogg/Soft_and_Furious_-_09_-_Horizon_Ending.ogg.mp3", title: "Horizon Ending", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_09_-_Horizon_Ending.ogg", licence: "CC0", lufs: -12.6}
  ],
  gangnam: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg.mp3", title: "Dance", by: "Infraction", page: "https://commons.wikimedia.org/wiki/File:Infraction_-_Dance_(Upbeat_Creative_Future_Pop).ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Soft_and_Furious_-_04_-_Next_Time.ogg/Soft_and_Furious_-_04_-_Next_Time.ogg.mp3", title: "Next Time", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_04_-_Next_Time.ogg", licence: "CC0", lufs: -19.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9b/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg.mp3", title: "Souvenir de La Boum", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg.mp3", title: "Alive (Doing It Right)", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Mise_-_04_-_Its_Not_Me_Instrumental.ogg/Mise_-_04_-_Its_Not_Me_Instrumental.ogg.mp3", title: "It's Not Me!", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_04_-_Its_Not_Me_Instrumental.ogg", licence: "CC BY 4.0", lufs: -20.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg/Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg.mp3", title: "May the Chords Be with You", by: "Computer Music All-stars", page: "https://commons.wikimedia.org/wiki/File:Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg", licence: "CC BY 4.0", lufs: -8.4}
  ]
};
