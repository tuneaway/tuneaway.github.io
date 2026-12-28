/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  highlife: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12}
  ],
  lagos: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/82/17_-_Cinus_Laurent_-_Kora.ogg/17_-_Cinus_Laurent_-_Kora.ogg.mp3", title: "Kora", by: "Laurent Cinus", page: "https://commons.wikimedia.org/wiki/File:17_-_Cinus_Laurent_-_Kora.ogg", licence: "FAL", lufs: -12.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Kevin_MacLeod_-_Danse_Morialta.ogg/Kevin_MacLeod_-_Danse_Morialta.ogg.mp3", title: "Danse Morialta", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Danse_Morialta.ogg", licence: "CC BY 3.0", lufs: -15.9}
  ],
  kalakuta: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Spiedkiks_-_12_-_Freckles_Hairslides.ogg/Spiedkiks_-_12_-_Freckles_Hairslides.ogg.mp3", title: "Freckles & Hairslides", by: "Spiedkiks", page: "https://commons.wikimedia.org/wiki/File:Spiedkiks_-_12_-_Freckles_Hairslides.ogg", licence: "CC BY-SA 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Kevin_MacLeod_-_04_-_DD_Groove.ogg/Kevin_MacLeod_-_04_-_DD_Groove.ogg.mp3", title: "DD Groove", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_DD_Groove.ogg", licence: "CC BY 3.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fb/Kevin_MacLeod_-_06_-_Hustle.ogg/Kevin_MacLeod_-_06_-_Hustle.ogg.mp3", title: "Hustle", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_06_-_Hustle.ogg", licence: "CC BY 3.0", lufs: -9.3}
  ],
  combat: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/98/Juanitos_-_03_-_Black_Samba.ogg/Juanitos_-_03_-_Black_Samba.ogg.mp3", title: "Black Samba", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_03_-_Black_Samba.ogg", licence: "CC BY-SA 2.0 fr", lufs: -6.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg.mp3", title: "Dirt Rhodes", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg", licence: "CC BY 3.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/70/Fork_and_Spoon_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100226%29.oga/Fork_and_Spoon_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100226%29.oga.mp3", title: "Fork and Spoon", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Fork_and_Spoon_(MacLeod,_Kevin)_(ISRC_USUAN1100226).oga", licence: "CC BY 3.0 us", lufs: -17.6}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga.mp3", title: "Funkorama", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Funkorama_(MacLeod,_Kevin)_(ISRC_USUAN1100474).oga", licence: "CC BY 3.0 us", lufs: -15.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/69/Infraction_-_Sax_Beat_%28Funk_Retro_Upbeat%29.opus/Infraction_-_Sax_Beat_%28Funk_Retro_Upbeat%29.opus.mp3", title: "Sax Beat", by: "Infraction", page: "https://commons.wikimedia.org/wiki/File:Infraction_-_Sax_Beat_(Funk_Retro_Upbeat).opus", licence: "CC BY 3.0", lufs: -8.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/81/US_Army_Blues_-_02_-_Main_Stem.ogg/US_Army_Blues_-_02_-_Main_Stem.ogg.mp3", title: "Main Stem", by: "US Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_02_-_Main_Stem.ogg", licence: "CC0", lufs: -13.1}
  ]
};
