/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  racines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Hesitation_blues_-_Victor_Military_Band.ogg/Hesitation_blues_-_Victor_Military_Band.ogg.mp3", title: "Hesitation Blues", by: "Victor Military Band", year: 1916, page: "https://commons.wikimedia.org/wiki/File:Hesitation_blues_-_Victor_Military_Band.ogg", licence: "Public domain", lufs: -17.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4}
  ],
  carrefour: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Blues_No1_by_Michael_Huber.ogg/Blues_No1_by_Michael_Huber.ogg.mp3", title: "Blues No 1", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No1_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.9}
  ],
  chicago: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Blues_No1_by_Michael_Huber.ogg/Blues_No1_by_Michael_Huber.ogg.mp3", title: "Blues No 1", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No1_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d3/Blues_No3_by_Michael_Huber.ogg/Blues_No3_by_Michael_Huber.ogg.mp3", title: "Blues No 3", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No3_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -19.7}
  ],
  europe: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d3/Blues_No3_by_Michael_Huber.ogg/Blues_No3_by_Michael_Huber.ogg.mp3", title: "Blues No 3", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No3_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -19.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/Arne_Huseby_-_Warm_Duck_Shuffle.ogg/Arne_Huseby_-_Warm_Duck_Shuffle.ogg.mp3", title: "Warm Duck Shuffle", by: "Arne Huseby", page: "https://commons.wikimedia.org/wiki/File:Arne_Huseby_-_Warm_Duck_Shuffle.ogg", licence: "CC BY 3.0", lufs: -10.7}
  ],
  rois: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Kevin_MacLeod_-_04_-_DD_Groove.ogg/Kevin_MacLeod_-_04_-_DD_Groove.ogg.mp3", title: "DD Groove", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_DD_Groove.ogg", licence: "CC BY 3.0", lufs: -13.7}
  ],
  renouveau: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/Arne_Huseby_-_Warm_Duck_Shuffle.ogg/Arne_Huseby_-_Warm_Duck_Shuffle.ogg.mp3", title: "Warm Duck Shuffle", by: "Arne Huseby", page: "https://commons.wikimedia.org/wiki/File:Arne_Huseby_-_Warm_Duck_Shuffle.ogg", licence: "CC BY 3.0", lufs: -10.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Blues_No1_by_Michael_Huber.ogg/Blues_No1_by_Michael_Huber.ogg.mp3", title: "Blues No 1", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No1_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.9}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg.mp3", title: "Dirt Rhodes", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg", licence: "CC BY 3.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fb/Kevin_MacLeod_-_06_-_Hustle.ogg/Kevin_MacLeod_-_06_-_Hustle.ogg.mp3", title: "Hustle", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_06_-_Hustle.ogg", licence: "CC BY 3.0", lufs: -9.3}
  ]
};
