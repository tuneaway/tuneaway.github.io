/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  moga: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/%22The_Japanese_Sandman%22_%281920%29%2C_by_Paul_Whiteman_and_His_Ambassador_Orchestra.oga/%22The_Japanese_Sandman%22_%281920%29%2C_by_Paul_Whiteman_and_His_Ambassador_Orchestra.oga.mp3", title: "The Japanese Sandman", by: "Paul Whiteman and His Ambassador Orchestra", year: 1920, page: "https://commons.wikimedia.org/wiki/File:%22The_Japanese_Sandman%22_(1920),_by_Paul_Whiteman_and_His_Ambassador_Orchestra.oga", licence: "Public domain", lufs: -15.5}
  ],
  occupation: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/07/Kevin_MacLeod_-_Faster_Does_It.ogg/Kevin_MacLeod_-_Faster_Does_It.ogg.mp3", title: "Faster Does It", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Faster_Does_It.ogg", licence: "CC BY 3.0", lufs: -11.8}
  ],
  funky: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/US_Army_Blues_-_09_-_Barbara.ogg/US_Army_Blues_-_09_-_Barbara.ogg.mp3", title: "Barbara", by: "U.S. Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_09_-_Barbara.ogg", licence: "CC0", lufs: -15.9}
  ],
  elan: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/79/US_Army_Blues_-_07_-_Bayou_Farewell.ogg/US_Army_Blues_-_07_-_Bayou_Farewell.ogg.mp3", title: "Bayou Farewell", by: "U.S. Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_07_-_Bayou_Farewell.ogg", licence: "CC0", lufs: -18}
  ],
  fusion: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c6/Purrple_Cat_-_Alley_Cat.ogg/Purrple_Cat_-_Alley_Cat.ogg.mp3", title: "Alley Cat", by: "Purrple Cat", page: "https://commons.wikimedia.org/wiki/File:Purrple_Cat_-_Alley_Cat.ogg", licence: "CC BY 4.0", lufs: -12.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3}
  ]
};
