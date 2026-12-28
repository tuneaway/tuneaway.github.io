/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  motor: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8}
  ],
  belleville: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Airglow_-_04_-_Blueshift.ogg/Airglow_-_04_-_Blueshift.ogg.mp3", title: "Blueshift", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_04_-_Blueshift.ogg", licence: "CC BY 4.0", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c5/Epsilon_not_-_05_-_space_funk_systems_199X.ogg/Epsilon_not_-_05_-_space_funk_systems_199X.ogg.mp3", title: "space funk systems 199X", by: "epsilon not", page: "https://commons.wikimedia.org/wiki/File:Epsilon_not_-_05_-_space_funk_systems_199X.ogg", licence: "CC BY 4.0", lufs: -11.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5}
  ],
  techno: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c7/Nctrnm_-_Golden.ogg/Nctrnm_-_Golden.ogg.mp3", title: "Golden", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Golden.ogg", licence: "CC BY 4.0", lufs: -11.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Nctrnm_-_Vert.ogg/Nctrnm_-_Vert.ogg.mp3", title: "Vert", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Vert.ogg", licence: "CC BY 4.0", lufs: -16},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Nctrnm_-_Cutting_It.ogg/Nctrnm_-_Cutting_It.ogg.mp3", title: "Cutting It", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Cutting_It.ogg", licence: "CC BY 4.0", lufs: -14.4}
  ],
  resistance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f0/Nctrnm_-_01_-_Workdaze.ogg/Nctrnm_-_01_-_Workdaze.ogg.mp3", title: "Workdaze", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_01_-_Workdaze.ogg", licence: "CC BY 4.0", lufs: -16.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7e/Nctrnm_-_01_-_Friction.ogg/Nctrnm_-_01_-_Friction.ogg.mp3", title: "Friction", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_01_-_Friction.ogg", licence: "CC BY 4.0", lufs: -17.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Nctrnm_-_04_-_Cool_It.ogg/Nctrnm_-_04_-_Cool_It.ogg.mp3", title: "Cool It", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_04_-_Cool_It.ogg", licence: "CC BY 4.0", lufs: -14.5}
  ],
  ruines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Soft_and_Furious_-_01_-_Rumbling_Roof.ogg/Soft_and_Furious_-_01_-_Rumbling_Roof.ogg.mp3", title: "Rumbling Roof", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_Rumbling_Roof.ogg", licence: "CC0", lufs: -12.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/08/Boris_Morozoff_-_03_-_UFO.ogg/Boris_Morozoff_-_03_-_UFO.ogg.mp3", title: "UFO", by: "Boris Morozoff", page: "https://commons.wikimedia.org/wiki/File:Boris_Morozoff_-_03_-_UFO.ogg", licence: "CC BY 4.0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Nctrnm_-_Lipid.ogg/Nctrnm_-_Lipid.ogg.mp3", title: "Lipid", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Lipid.ogg", licence: "CC BY 4.0", lufs: -14.8}
  ],
  festival: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/80/Nctrnm_-_01_-_Cactus.ogg/Nctrnm_-_01_-_Cactus.ogg.mp3", title: "Cactus", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_01_-_Cactus.ogg", licence: "CC BY 4.0", lufs: -13.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/16/Boris_Morozoff_-_02_-_Tundra.ogg/Boris_Morozoff_-_02_-_Tundra.ogg.mp3", title: "Tundra", by: "Boris Morozoff", page: "https://commons.wikimedia.org/wiki/File:Boris_Morozoff_-_02_-_Tundra.ogg", licence: "CC BY 4.0", lufs: -19.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1b/Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg/Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg.mp3", title: "Woken Up from a Cold", by: "Andrew Codeman", page: "https://commons.wikimedia.org/wiki/File:Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg", licence: "CC BY 3.0", lufs: -9.7}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg/Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg.mp3", title: "High Technologic Beat Explosion", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg", licence: "CC0", lufs: -20.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg.mp3", title: "The Berlin Jade", by: "Monkey Warhol", page: "https://commons.wikimedia.org/wiki/File:Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg", licence: "CC BY 4.0", lufs: -10.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg/Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg.mp3", title: "Tinnitus Dance", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg", licence: "CC BY 4.0", lufs: -11.3}
  ]
};
