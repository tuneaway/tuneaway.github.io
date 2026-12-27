/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  cafconc: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/06/Je_te_Veux.ogg/Je_te_Veux.ogg.mp3", title: "Je te veux (Erik Satie)", by: "Yvonne George", wrote: 1902, page: "https://commons.wikimedia.org/wiki/File:Je_te_Veux.ogg", licence: "Public domain", lufs: -15.6}
  ],
  radio: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d4/Kevin_MacLeod_-_Parisian.ogg/Kevin_MacLeod_-_Parisian.ogg.mp3", title: "Parisian", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Parisian.ogg", licence: "CC BY 3.0", lufs: -17}
  ],
  rivegauche: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d4/Kevin_MacLeod_-_Parisian.ogg/Kevin_MacLeod_-_Parisian.ogg.mp3", title: "Parisian", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Parisian.ogg", licence: "CC BY 3.0", lufs: -17},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Kevin_MacLeod_-_As_I_Figure.ogg/Kevin_MacLeod_-_As_I_Figure.ogg.mp3", title: "As I Figure", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_As_I_Figure.ogg", licence: "CC BY 3.0", lufs: -18.6}
  ],
  yeye: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6}
  ],
  annees70: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12}
  ],
  variete: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9b/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg.mp3", title: "Souvenir de La Boum", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/04/Monplaisir_-_02_-_Sunset_Pink_Clouds.ogg/Monplaisir_-_02_-_Sunset_Pink_Clouds.ogg.mp3", title: "Sunset Pink Clouds", by: "Monplaisir", page: "https://commons.wikimedia.org/wiki/File:Monplaisir_-_02_-_Sunset_Pink_Clouds.ogg", licence: "CC0", lufs: -8.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c6/Purrple_Cat_-_Alley_Cat.ogg/Purrple_Cat_-_Alley_Cat.ogg.mp3", title: "Alley Cat", by: "Purrple Cat", page: "https://commons.wikimedia.org/wiki/File:Purrple_Cat_-_Alley_Cat.ogg", licence: "CC BY 4.0", lufs: -12.7}
  ]
};
