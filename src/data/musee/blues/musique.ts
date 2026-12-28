/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  racines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Hesitation_blues_-_Victor_Military_Band.ogg/Hesitation_blues_-_Victor_Military_Band.ogg.mp3", title: "Hesitation Blues", by: "Victor Military Band", year: 1916, page: "https://commons.wikimedia.org/wiki/File:Hesitation_blues_-_Victor_Military_Band.ogg", licence: "Public domain", lufs: -17.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Blues_No2_by_Michael_Huber.ogg/Blues_No2_by_Michael_Huber.ogg.mp3", title: "Blues No 2", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No2_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -18.8}
  ],
  carrefour: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Blues_No1_by_Michael_Huber.ogg/Blues_No1_by_Michael_Huber.ogg.mp3", title: "Blues No 1", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No1_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/aa/Blues_No_2_by_Michael_Huber_Trio.ogg/Blues_No_2_by_Michael_Huber_Trio.ogg.mp3", title: "Blues No 2 (en trio)", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No_2_by_Michael_Huber_Trio.ogg", licence: "CC BY-SA 3.0", lufs: -18.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4a/Ballade_of_July_Mikees_Blues_Express_Michael_Huber.ogg/Ballade_of_July_Mikees_Blues_Express_Michael_Huber.ogg.mp3", title: "Ballade of July", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Ballade_of_July_Mikees_Blues_Express_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -19.3}
  ],
  chicago: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d3/Blues_No3_by_Michael_Huber.ogg/Blues_No3_by_Michael_Huber.ogg.mp3", title: "Blues No 3", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No3_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -19.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/29/Kevin_MacLeod_-_Long_Trail.ogg/Kevin_MacLeod_-_Long_Trail.ogg.mp3", title: "Long Trail", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Long_Trail.ogg", licence: "Public Domain", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg.mp3", title: "Manly Nunn Steps Out", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg", licence: "CC BY 4.0", lufs: -17}
  ],
  europe: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/Arne_Huseby_-_Warm_Duck_Shuffle.ogg/Arne_Huseby_-_Warm_Duck_Shuffle.ogg.mp3", title: "Warm Duck Shuffle", by: "Arne Huseby", page: "https://commons.wikimedia.org/wiki/File:Arne_Huseby_-_Warm_Duck_Shuffle.ogg", licence: "CC BY 3.0", lufs: -10.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2e/Doctor_Turtle_-_05_-_New_Boots_Rag.ogg/Doctor_Turtle_-_05_-_New_Boots_Rag.ogg.mp3", title: "New Boots Rag", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_05_-_New_Boots_Rag.ogg", licence: "CC BY 4.0", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Doctor_Turtle_-_01_-_Flush_Your_Rolex.ogg/Doctor_Turtle_-_01_-_Flush_Your_Rolex.ogg.mp3", title: "Flush Your Rolex", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Flush_Your_Rolex.ogg", licence: "CC BY 4.0", lufs: -17.2}
  ],
  rois: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Kevin_MacLeod_-_04_-_DD_Groove.ogg/Kevin_MacLeod_-_04_-_DD_Groove.ogg.mp3", title: "DD Groove", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_DD_Groove.ogg", licence: "CC BY 3.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Doctor_Turtle_-_10_-_Wherever_I_Lay_My_Hat_Thats_My_Wife.ogg/Doctor_Turtle_-_10_-_Wherever_I_Lay_My_Hat_Thats_My_Wife.ogg.mp3", title: "Wherever I Lay My Hat Thats My Wife", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_10_-_Wherever_I_Lay_My_Hat_Thats_My_Wife.ogg", licence: "CC BY 4.0", lufs: -19}
  ],
  renouveau: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/Lucas_Gonze_-_06_-_Talk_About_Suffering.ogg/Lucas_Gonze_-_06_-_Talk_About_Suffering.ogg.mp3", title: "Talk About Suffering", by: "Lucas Gonze", page: "https://commons.wikimedia.org/wiki/File:Lucas_Gonze_-_06_-_Talk_About_Suffering.ogg", licence: "CC0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3c/Lucas_Gonze_-_Ghost_Solos.ogg/Lucas_Gonze_-_Ghost_Solos.ogg.mp3", title: "Ghost Solos", by: "Lucas Gonze", page: "https://commons.wikimedia.org/wiki/File:Lucas_Gonze_-_Ghost_Solos.ogg", licence: "CC0", lufs: -15.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg.mp3", title: "Dirt Rhodes", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg", licence: "CC BY 3.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fb/Kevin_MacLeod_-_06_-_Hustle.ogg/Kevin_MacLeod_-_06_-_Hustle.ogg.mp3", title: "Hustle", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_06_-_Hustle.ogg", licence: "CC BY 3.0", lufs: -9.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8}
  ]
};
