/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  rock: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2}
  ],
  groove: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5c/Pierlo_-_02_-_Profi_70s.ogg/Pierlo_-_02_-_Profi_70s.ogg.mp3", title: "Profi 70s", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Profi_70s.ogg", licence: "CC BY 3.0", lufs: -9.2}
  ],
  walkman: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Pierlo_-_05_-_San_Diego_Cruisin.ogg/Pierlo_-_05_-_San_Diego_Cruisin.ogg.mp3", title: "San Diego Cruisin'", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_05_-_San_Diego_Cruisin.ogg", licence: "CC BY 3.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg.mp3", title: "Roller Fever", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg", licence: "CC0", lufs: -12.8}
  ],
  bulle: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Airglow_-_06_-_Lisa.ogg/Airglow_-_06_-_Lisa.ogg.mp3", title: "Lisa", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_06_-_Lisa.ogg", licence: "CC BY 4.0", lufs: -9.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a0/Airglow_-_09_-_Innermission.ogg/Airglow_-_09_-_Innermission.ogg.mp3", title: "Innermission", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_09_-_Innermission.ogg", licence: "CC BY 4.0", lufs: -12.4}
  ],
  oubli: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/28/Epsilon_not_-_02_-_shmoove.ogg/Epsilon_not_-_02_-_shmoove.ogg.mp3", title: "shmoove", by: "epsilon not", page: "https://commons.wikimedia.org/wiki/File:Epsilon_not_-_02_-_shmoove.ogg", licence: "CC BY 4.0", lufs: -9.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Pierlo_-_05_-_San_Diego_Cruisin.ogg/Pierlo_-_05_-_San_Diego_Cruisin.ogg.mp3", title: "San Diego Cruisin'", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_05_-_San_Diego_Cruisin.ogg", licence: "CC BY 3.0", lufs: -10.2}
  ]
};
