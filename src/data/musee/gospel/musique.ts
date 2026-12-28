/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  spirituals: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Swing_Low%2C_Sweet_Chariot_-_Fisk_Jubilee_Singers.ogg/Swing_Low%2C_Sweet_Chariot_-_Fisk_Jubilee_Singers.ogg.mp3", title: "Swing Low, Sweet Chariot", by: "Fisk Jubilee Singers", year: 1915, to: 1920, page: "https://commons.wikimedia.org/wiki/File:Swing_Low,_Sweet_Chariot_-_Fisk_Jubilee_Singers.ogg", licence: "Public domain", lufs: -16.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg.mp3", title: "Roll, Jordan, Roll", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -21.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/The_Joy_Drops_-_07_-_RollJordanRoll-stem-GtrSolo.ogg/The_Joy_Drops_-_07_-_RollJordanRoll-stem-GtrSolo.ogg.mp3", title: "Roll, Jordan, Roll (guitare)", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_07_-_RollJordanRoll-stem-GtrSolo.ogg", licence: "CC BY 4.0", lufs: -24.3}
  ],
  dorsey: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/The_Joy_Drops_-_17_-_NotDrunk-stem-leadGtr-mando.ogg/The_Joy_Drops_-_17_-_NotDrunk-stem-leadGtr-mando.ogg.mp3", title: "Not Drunk (guitare et mandoline)", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_17_-_NotDrunk-stem-leadGtr-mando.ogg", licence: "CC BY 4.0", lufs: -21.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/Angel_Band_-_Autoharp.ogg/Angel_Band_-_Autoharp.ogg.mp3", title: "Angel Band", by: "Chiacomo", page: "https://commons.wikimedia.org/wiki/File:Angel_Band_-_Autoharp.ogg", licence: "CC BY 2.5", lufs: -18.9}
  ],
  electrique: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg.mp3", title: "Not Drunk", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -17.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d3/Blues_No3_by_Michael_Huber.ogg/Blues_No3_by_Michael_Huber.ogg.mp3", title: "Blues No 3", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_No3_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -19.7}
  ],
  mahalia: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4a/Ballade_of_July_Mikees_Blues_Express_Michael_Huber.ogg/Ballade_of_July_Mikees_Blues_Express_Michael_Huber.ogg.mp3", title: "Ballade of July", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Ballade_of_July_Mikees_Blues_Express_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -19.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/Lucas_Gonze_-_06_-_Talk_About_Suffering.ogg/Lucas_Gonze_-_06_-_Talk_About_Suffering.ogg.mp3", title: "Talk About Suffering", by: "Lucas Gonze", page: "https://commons.wikimedia.org/wiki/File:Lucas_Gonze_-_06_-_Talk_About_Suffering.ogg", licence: "CC0", lufs: -10.8}
  ],
  marche: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3c/Lucas_Gonze_-_Ghost_Solos.ogg/Lucas_Gonze_-_Ghost_Solos.ogg.mp3", title: "Ghost Solos", by: "Lucas Gonze", page: "https://commons.wikimedia.org/wiki/File:Lucas_Gonze_-_Ghost_Solos.ogg", licence: "CC0", lufs: -15.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg.mp3", title: "Lullaby For Democracy", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg", licence: "CC BY 4.0", lufs: -21.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/79/US_Army_Blues_-_07_-_Bayou_Farewell.ogg/US_Army_Blues_-_07_-_Bayou_Farewell.ogg.mp3", title: "Bayou Farewell", by: "U.S. Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_07_-_Bayou_Farewell.ogg", licence: "CC0", lufs: -18}
  ],
  joie: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/93/Timeless_Jesus_-_Joseph_LB.ogg/Timeless_Jesus_-_Joseph_LB.ogg.mp3", title: "Timeless Jesus", by: "Joseph LB", page: "https://commons.wikimedia.org/wiki/File:Timeless_Jesus_-_Joseph_LB.ogg", licence: "CC BY-SA 4.0", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/18/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg.mp3", title: "Nothing Like Captain Crunch", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg", licence: "CC BY 3.0", lufs: -8.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5b/Broke_For_Free_-_05_-_Hella.ogg/Broke_For_Free_-_05_-_Hella.ogg.mp3", title: "Hella", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_05_-_Hella.ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Broke_For_Free_-_07_-_At_The_Count.ogg/Broke_For_Free_-_07_-_At_The_Count.ogg.mp3", title: "At The Count", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_07_-_At_The_Count.ogg", licence: "CC BY 3.0", lufs: -11}
  ]
};
