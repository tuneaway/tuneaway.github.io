/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  gospel: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1}
  ],
  motown: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5}
  ],
  stax: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Kevin_MacLeod_-_04_-_DD_Groove.ogg/Kevin_MacLeod_-_04_-_DD_Groove.ogg.mp3", title: "DD Groove", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_DD_Groove.ogg", licence: "CC BY 3.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4}
  ],
  conscience: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Spiedkiks_-_12_-_Freckles_Hairslides.ogg/Spiedkiks_-_12_-_Freckles_Hairslides.ogg.mp3", title: "Freckles & Hairslides", by: "Spiedkiks", page: "https://commons.wikimedia.org/wiki/File:Spiedkiks_-_12_-_Freckles_Hairslides.ogg", licence: "CC BY-SA 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Jesse_Spillane_-_05_-_Cityscape_Backdrop.ogg/Jesse_Spillane_-_05_-_Cityscape_Backdrop.ogg.mp3", title: "Cityscape Backdrop", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_05_-_Cityscape_Backdrop.ogg", licence: "CC BY 4.0", lufs: -15.1}
  ],
  pop: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg.mp3", title: "Alive (Doing It Right)", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Airglow_-_06_-_Lisa.ogg/Airglow_-_06_-_Lisa.ogg.mp3", title: "Lisa", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_06_-_Lisa.ogg", licence: "CC BY 4.0", lufs: -9.3}
  ],
  neo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/28/Epsilon_not_-_02_-_shmoove.ogg/Epsilon_not_-_02_-_shmoove.ogg.mp3", title: "shmoove", by: "epsilon not", page: "https://commons.wikimedia.org/wiki/File:Epsilon_not_-_02_-_shmoove.ogg", licence: "CC BY 4.0", lufs: -9.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Mise_-_04_-_Its_Not_Me_Instrumental.ogg/Mise_-_04_-_Its_Not_Me_Instrumental.ogg.mp3", title: "It's Not Me!", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_04_-_Its_Not_Me_Instrumental.ogg", licence: "CC BY 4.0", lufs: -20.8}
  ]
};
