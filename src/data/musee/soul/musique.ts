/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  gospel: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Kevin_MacLeod_-_08_-_Slow_Burn.ogg/Kevin_MacLeod_-_08_-_Slow_Burn.ogg.mp3", title: "Slow Burn", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_08_-_Slow_Burn.ogg", licence: "CC BY 3.0", lufs: -11.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg/The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg.mp3", title: "Roll, Jordan, Roll", by: "The Joy Drops", page: "https://commons.wikimedia.org/wiki/File:The_Joy_Drops_-_09_-_RollJordanRoll-mix-full-band-no-vocal.ogg", licence: "CC BY 4.0", lufs: -21.5}
  ],
  motown: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9f/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga/Kool_Kats_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100601%29.oga.mp3", title: "Kool Kats", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kool_Kats_(MacLeod,_Kevin)_(ISRC_USUAN1100601).oga", licence: "CC BY 3.0 us", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8}
  ],
  stax: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Kevin_MacLeod_-_04_-_DD_Groove.ogg/Kevin_MacLeod_-_04_-_DD_Groove.ogg.mp3", title: "DD Groove", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_DD_Groove.ogg", licence: "CC BY 3.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fb/Kevin_MacLeod_-_06_-_Hustle.ogg/Kevin_MacLeod_-_06_-_Hustle.ogg.mp3", title: "Hustle", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_06_-_Hustle.ogg", licence: "CC BY 3.0", lufs: -9.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg/Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg.mp3", title: "Dirt Rhodes", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_07_-_Dirt_Rhodes.ogg", licence: "CC BY 3.0", lufs: -14.7}
  ],
  conscience: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Spiedkiks_-_12_-_Freckles_Hairslides.ogg/Spiedkiks_-_12_-_Freckles_Hairslides.ogg.mp3", title: "Freckles & Hairslides", by: "Spiedkiks", page: "https://commons.wikimedia.org/wiki/File:Spiedkiks_-_12_-_Freckles_Hairslides.ogg", licence: "CC BY-SA 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Jesse_Spillane_-_05_-_Cityscape_Backdrop.ogg/Jesse_Spillane_-_05_-_Cityscape_Backdrop.ogg.mp3", title: "Cityscape Backdrop", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_05_-_Cityscape_Backdrop.ogg", licence: "CC BY 4.0", lufs: -15.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga.mp3", title: "Funkorama", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Funkorama_(MacLeod,_Kevin)_(ISRC_USUAN1100474).oga", licence: "CC BY 3.0 us", lufs: -15.8}
  ],
  pop: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg/Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg.mp3", title: "Alive (Doing It Right)", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_02_-_Alive_Doing_It_Right_Instrumental.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Airglow_-_06_-_Lisa.ogg/Airglow_-_06_-_Lisa.ogg.mp3", title: "Lisa", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_06_-_Lisa.ogg", licence: "CC BY 4.0", lufs: -9.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5}
  ],
  neo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/28/Epsilon_not_-_02_-_shmoove.ogg/Epsilon_not_-_02_-_shmoove.ogg.mp3", title: "shmoove", by: "epsilon not", page: "https://commons.wikimedia.org/wiki/File:Epsilon_not_-_02_-_shmoove.ogg", licence: "CC BY 4.0", lufs: -9.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/70/Fork_and_Spoon_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100226%29.oga/Fork_and_Spoon_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100226%29.oga.mp3", title: "Fork and Spoon", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Fork_and_Spoon_(MacLeod,_Kevin)_(ISRC_USUAN1100226).oga", licence: "CC BY 3.0 us", lufs: -17.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Mise_-_04_-_Its_Not_Me_Instrumental.ogg/Mise_-_04_-_Its_Not_Me_Instrumental.ogg.mp3", title: "It's Not Me!", by: "Mise Darling", page: "https://commons.wikimedia.org/wiki/File:Mise_-_04_-_Its_Not_Me_Instrumental.ogg", licence: "CC BY 4.0", lufs: -20.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c6/Purrple_Cat_-_Alley_Cat.ogg/Purrple_Cat_-_Alley_Cat.ogg.mp3", title: "Alley Cat", by: "Purrple Cat", page: "https://commons.wikimedia.org/wiki/File:Purrple_Cat_-_Alley_Cat.ogg", licence: "CC BY 4.0", lufs: -12.7}
  ]
};
