/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  racines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/%22Echoes_from_the_Snowball_Club%22_by_Harry_P._Guy_%281898%29.oga/%22Echoes_from_the_Snowball_Club%22_by_Harry_P._Guy_%281898%29.oga.mp3", title: "Echoes from the Snowball Club", by: "Harry P. Guy", wrote: 1898, page: "https://commons.wikimedia.org/wiki/File:%22Echoes_from_the_Snowball_Club%22_by_Harry_P._Guy_(1898).oga", licence: "Public domain", lufs: -16.2}
  ],
  orleans: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/Maple_leaf_rag_-_played_by_Scott_Joplin_1916_V2.ogg/Maple_leaf_rag_-_played_by_Scott_Joplin_1916_V2.ogg.mp3", title: "Maple Leaf Rag", by: "Scott Joplin", year: 1916, page: "https://commons.wikimedia.org/wiki/File:Maple_leaf_rag_-_played_by_Scott_Joplin_1916_V2.ogg", licence: "Public domain", lufs: -21.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9a/Pleasant_Moments_Piano_Roll.ogg/Pleasant_Moments_Piano_Roll.ogg.mp3", title: "Pleasant Moments", by: "Scott Joplin", year: 1916, page: "https://commons.wikimedia.org/wiki/File:Pleasant_Moments_Piano_Roll.ogg", licence: "Public domain", lufs: -20.6}
  ],
  nord: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Vocalion-v1019-e2868.ogg/Vocalion-v1019-e2868.ogg.mp3", title: "Fat Meat and Greens", by: "Jelly Roll Morton", year: 1926, page: "https://commons.wikimedia.org/wiki/File:Vocalion-v1019-e2868.ogg", licence: "Public domain", lufs: -15.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fa/Vocalion-v1019-e2866.ogg/Vocalion-v1019-e2866.ogg.mp3", title: "Sweetheart o' Mine", by: "Jelly Roll Morton", year: 1926, page: "https://commons.wikimedia.org/wiki/File:Vocalion-v1019-e2866.ogg", licence: "Public domain", lufs: -13.5}
  ],
  swing: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Tri-Tachyon_-_01_-_Little_Lily_Swing.ogg/Tri-Tachyon_-_01_-_Little_Lily_Swing.ogg.mp3", title: "Little Lily Swing", by: "Tri-Tachyon", page: "https://commons.wikimedia.org/wiki/File:Tri-Tachyon_-_01_-_Little_Lily_Swing.ogg", licence: "CC BY 4.0", lufs: -9.6}
  ],
  bebop: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/07/Kevin_MacLeod_-_Faster_Does_It.ogg/Kevin_MacLeod_-_Faster_Does_It.ogg.mp3", title: "Faster Does It", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Faster_Does_It.ogg", licence: "CC BY 3.0", lufs: -11.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/52/Kevin_MacLeod_-_Off_to_Osaka.ogg/Kevin_MacLeod_-_Off_to_Osaka.ogg.mp3", title: "Off to Osaka", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Off_to_Osaka.ogg", licence: "CC BY 3.0", lufs: -18.9}
  ],
  peuple: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Kevin_MacLeod_-_As_I_Figure.ogg/Kevin_MacLeod_-_As_I_Figure.ogg.mp3", title: "As I Figure", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_As_I_Figure.ogg", licence: "CC BY 3.0", lufs: -18.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Kevin_MacLeod_-_Backed_Vibes_Clean.ogg/Kevin_MacLeod_-_Backed_Vibes_Clean.ogg.mp3", title: "Backed Vibes Clean", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Backed_Vibes_Clean.ogg", licence: "CC BY 3.0", lufs: -13.9}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6}
  ]
};
