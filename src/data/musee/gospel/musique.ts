/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  spirituals: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Swing_Low%2C_Sweet_Chariot_-_Fisk_Jubilee_Singers.ogg/Swing_Low%2C_Sweet_Chariot_-_Fisk_Jubilee_Singers.ogg.mp3", title: "Swing Low, Sweet Chariot", by: "Fisk Jubilee Singers", year: 1915, to: 1920, page: "https://commons.wikimedia.org/wiki/File:Swing_Low,_Sweet_Chariot_-_Fisk_Jubilee_Singers.ogg", licence: "Public domain", lufs: -16.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg.mp3", title: "Roll, Jordan, Roll", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -21.5}
  ],
  dorsey: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg.mp3", title: "Roll, Jordan, Roll", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -21.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4}
  ],
  electrique: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg.mp3", title: "Not Drunk", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -17.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg.mp3", title: "Roll, Jordan, Roll", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -21.5}
  ],
  mahalia: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg.mp3", title: "Not Drunk", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -17.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1}
  ],
  marche: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg.mp3", title: "Roll, Jordan, Roll", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -21.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg.mp3", title: "Not Drunk", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_23_-_NotDrunk-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -17.8}
  ],
  joie: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/93/Timeless_Jesus_-_Joseph_LB.ogg/Timeless_Jesus_-_Joseph_LB.ogg.mp3", title: "Timeless Jesus", by: "Joseph LB", page: "https://commons.wikimedia.org/wiki/File:Timeless_Jesus_-_Joseph_LB.ogg", licence: "CC BY-SA 4.0", lufs: -12}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/93/Timeless_Jesus_-_Joseph_LB.ogg/Timeless_Jesus_-_Joseph_LB.ogg.mp3", title: "Timeless Jesus", by: "Joseph LB", page: "https://commons.wikimedia.org/wiki/File:Timeless_Jesus_-_Joseph_LB.ogg", licence: "CC BY-SA 4.0", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4}
  ]
};
