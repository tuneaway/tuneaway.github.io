/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  samba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Samba_de_novembre_avec_piano_%28exploration%29.flac/Samba_de_novembre_avec_piano_%28exploration%29.flac.mp3", title: "Samba de novembre", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Samba_de_novembre_avec_piano_(exploration).flac", licence: "CC BY-SA 4.0", lufs: -14.1}
  ],
  chambre: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/609562_migfus20_background-music.ogg/609562_migfus20_background-music.ogg.mp3", title: "Bossa nova", by: "Migfus20", page: "https://commons.wikimedia.org/wiki/File:609562_migfus20_background-music.ogg", licence: "CC BY 4.0", lufs: -15.2}
  ],
  ipanema: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0f/Bossa_nova_-_tempo_80_%C3%A0_160.ogg/Bossa_nova_-_tempo_80_%C3%A0_160.ogg.mp3", title: "Bossa nova, accompagnement", by: "Thierry613", page: "https://commons.wikimedia.org/wiki/File:Bossa_nova_-_tempo_80_%C3%A0_160.ogg", licence: "CC BY-SA 4.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/609562_migfus20_background-music.ogg/609562_migfus20_background-music.ogg.mp3", title: "Bossa nova", by: "Migfus20", page: "https://commons.wikimedia.org/wiki/File:609562_migfus20_background-music.ogg", licence: "CC BY 4.0", lufs: -15.2}
  ],
  dictature: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  retour: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0f/Bossa_nova_-_tempo_80_%C3%A0_160.ogg/Bossa_nova_-_tempo_80_%C3%A0_160.ogg.mp3", title: "Bossa nova, accompagnement", by: "Thierry613", page: "https://commons.wikimedia.org/wiki/File:Bossa_nova_-_tempo_80_%C3%A0_160.ogg", licence: "CC BY-SA 4.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/609562_migfus20_background-music.ogg/609562_migfus20_background-music.ogg.mp3", title: "Bossa nova", by: "Migfus20", page: "https://commons.wikimedia.org/wiki/File:609562_migfus20_background-music.ogg", licence: "CC BY 4.0", lufs: -15.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Study_And_Relax_by_Kevin_MacLeod.ogg/Study_And_Relax_by_Kevin_MacLeod.ogg.mp3", title: "Study and Relax", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Study_And_Relax_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -18.3}
  ]
};
