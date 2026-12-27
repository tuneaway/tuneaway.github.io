/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  sagas: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f7/Bjort_mey_og_hrein.ogg/Bjort_mey_og_hrein.ogg.mp3", title: "Björt mey og hrein", by: "Chant traditionnel islandais", page: "https://commons.wikimedia.org/wiki/File:Bjort_mey_og_hrein.ogg", licence: "Public domain", lufs: -16.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7e/Kevin_MacLeod_-_Winter_Reflections.ogg/Kevin_MacLeod_-_Winter_Reflections.ogg.mp3", title: "Winter Reflections", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Winter_Reflections.ogg", licence: "CC BY 3.0", lufs: -15.8}
  ],
  base: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Rockabilly_labo_%28exploration%29-en_wav.wav/Rockabilly_labo_%28exploration%29-en_wav.wav.mp3", title: "Rockabilly labo", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Rockabilly_labo_(exploration)-en_wav.wav", licence: "CC BY-SA 4.0", lufs: -14.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2}
  ],
  punk: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg.mp3", title: "Tongue in Cheek", by: "Sans Nom", page: "https://commons.wikimedia.org/wiki/File:Sans_Nom_-_04_-_Tongue_in_Cheek.ogg", licence: "CC BY 3.0", lufs: -11.6}
  ],
  bjork: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d8/Fingers_In_The_Noise_-_Lost_in_the_Freezing_Fog.ogg/Fingers_In_The_Noise_-_Lost_in_the_Freezing_Fog.ogg.mp3", title: "Lost in the Freezing Fog", by: "Fingers In The Noise", page: "https://commons.wikimedia.org/wiki/File:Fingers_In_The_Noise_-_Lost_in_the_Freezing_Fog.ogg", licence: "CC BY 3.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Airglow_-_04_-_Blueshift.ogg/Airglow_-_04_-_Blueshift.ogg.mp3", title: "Blueshift", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_04_-_Blueshift.ogg", licence: "CC BY 4.0", lufs: -12.3}
  ],
  brume: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6c/Done_with_fish_-_Broken_Radio_%28post-rock%29.opus/Done_with_fish_-_Broken_Radio_%28post-rock%29.opus.mp3", title: "Broken Radio", by: "done with fish", page: "https://commons.wikimedia.org/wiki/File:Done_with_fish_-_Broken_Radio_(post-rock).opus", licence: "CC BY 3.0", lufs: -8.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Kai_Engel_-_01_-_Somnolence.ogg/Kai_Engel_-_01_-_Somnolence.ogg.mp3", title: "Somnolence", by: "Kai Engel", page: "https://commons.wikimedia.org/wiki/File:Kai_Engel_-_01_-_Somnolence.ogg", licence: "CC BY 4.0", lufs: -15.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Bbatv_-_08_-_isnt_the_rain_nice_today.ogg/Bbatv_-_08_-_isnt_the_rain_nice_today.ogg.mp3", title: "isn't the rain nice today?", by: "bbatv", page: "https://commons.wikimedia.org/wiki/File:Bbatv_-_08_-_isnt_the_rain_nice_today.ogg", licence: "CC BY 4.0", lufs: -32.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/23/Kevin_MacLeod_-_Windswept.ogg/Kevin_MacLeod_-_Windswept.ogg.mp3", title: "Windswept", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Windswept.ogg", licence: "CC BY 3.0", lufs: -16.3}
  ]
};
