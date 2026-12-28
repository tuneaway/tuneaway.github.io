/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  avant: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2}
  ],
  newyork: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg.mp3", title: "Tongue in Cheek", by: "Sans Nom", page: "https://commons.wikimedia.org/wiki/File:Sans_Nom_-_04_-_Tongue_in_Cheek.ogg", licence: "CC BY 3.0", lufs: -11.6}
  ],
  londres: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cd/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg.mp3", title: "Guitar Lessons", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg", licence: "CC BY 4.0", lufs: -11.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg.mp3", title: "Tongue in Cheek", by: "Sans Nom", page: "https://commons.wikimedia.org/wiki/File:Sans_Nom_-_04_-_Tongue_in_Cheek.ogg", licence: "CC BY 3.0", lufs: -11.6}
  ],
  eclats: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fd/Portrayal_-_Lost_Souls.ogg/Portrayal_-_Lost_Souls.ogg.mp3", title: "Lost Souls", by: "Portrayal", page: "https://commons.wikimedia.org/wiki/File:Portrayal_-_Lost_Souls.ogg", licence: "CC BY 4.0", lufs: -8.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Lame_Drivers_-_02_-_Silent_Fire.ogg/Lame_Drivers_-_02_-_Silent_Fire.ogg.mp3", title: "Silent Fire", by: "Lame Drivers", page: "https://commons.wikimedia.org/wiki/File:Lame_Drivers_-_02_-_Silent_Fire.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  hardcore: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Lame_Drivers_-_02_-_Silent_Fire.ogg/Lame_Drivers_-_02_-_Silent_Fire.ogg.mp3", title: "Silent Fire", by: "Lame Drivers", page: "https://commons.wikimedia.org/wiki/File:Lame_Drivers_-_02_-_Silent_Fire.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/Punk_Rock_Opera_-_11_-_War_is_Won.ogg/Punk_Rock_Opera_-_11_-_War_is_Won.ogg.mp3", title: "War is Won", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_11_-_War_is_Won.ogg", licence: "CC BY 4.0", lufs: -15.5}
  ],
  radio: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/25/Punk_Rock_Opera_-_11_-_War_is_Won.ogg/Punk_Rock_Opera_-_11_-_War_is_Won.ogg.mp3", title: "War is Won", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_11_-_War_is_Won.ogg", licence: "CC BY 4.0", lufs: -15.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ac/Punk_Rock_Opera_-_14_-_1945.ogg/Punk_Rock_Opera_-_14_-_1945.ogg.mp3", title: "1945", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_14_-_1945.ogg", licence: "CC BY 4.0", lufs: -14.4}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ac/Punk_Rock_Opera_-_14_-_1945.ogg/Punk_Rock_Opera_-_14_-_1945.ogg.mp3", title: "1945", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_14_-_1945.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cd/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg.mp3", title: "Guitar Lessons", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg", licence: "CC BY 4.0", lufs: -11.7}
  ]
};
