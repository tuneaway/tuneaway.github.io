/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  ciata: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cf/Corta_jaca_1912.ogg/Corta_jaca_1912.ogg.mp3", title: "Corta-jaca", by: "Grupo Chiquinha Gonzaga", year: 1912, page: "https://commons.wikimedia.org/wiki/File:Corta_jaca_1912.ogg", licence: "Public domain", lufs: -14.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Chiquinha_gonzaga_-_sultana_1908.ogg/Chiquinha_gonzaga_-_sultana_1908.ogg.mp3", title: "Sultana", by: "Grupo Chiquinha Gonzaga", year: 1908, page: "https://commons.wikimedia.org/wiki/File:Chiquinha_gonzaga_-_sultana_1908.ogg", licence: "Public domain", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/52/Odeon.ogg/Odeon.ogg.mp3", title: "Odeon", by: "Ernesto Nazareth", year: 1913, page: "https://commons.wikimedia.org/wiki/File:Odeon.ogg", licence: "Public domain", lufs: -17.1}
  ],
  estacio: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Samba_de_novembre_avec_piano_%28exploration%29.flac/Samba_de_novembre_avec_piano_%28exploration%29.flac.mp3", title: "Samba de novembre", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Samba_de_novembre_avec_piano_(exploration).flac", licence: "CC BY-SA 4.0", lufs: -14.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0f/Bossa_nova_-_tempo_80_%C3%A0_160.ogg/Bossa_nova_-_tempo_80_%C3%A0_160.ogg.mp3", title: "Bossa nova, accompagnement", by: "Thierry613", page: "https://commons.wikimedia.org/wiki/File:Bossa_nova_-_tempo_80_%C3%A0_160.ogg", licence: "CC BY-SA 4.0", lufs: -14.7}
  ],
  radio: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Samba_de_novembre_avec_piano_%28exploration%29.flac/Samba_de_novembre_avec_piano_%28exploration%29.flac.mp3", title: "Samba de novembre", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Samba_de_novembre_avec_piano_(exploration).flac", licence: "CC BY-SA 4.0", lufs: -14.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12}
  ],
  zicartola: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0f/Bossa_nova_-_tempo_80_%C3%A0_160.ogg/Bossa_nova_-_tempo_80_%C3%A0_160.ogg.mp3", title: "Bossa nova, accompagnement", by: "Thierry613", page: "https://commons.wikimedia.org/wiki/File:Bossa_nova_-_tempo_80_%C3%A0_160.ogg", licence: "CC BY-SA 4.0", lufs: -14.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Samba_de_novembre_avec_piano_%28exploration%29.flac/Samba_de_novembre_avec_piano_%28exploration%29.flac.mp3", title: "Samba de novembre", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Samba_de_novembre_avec_piano_(exploration).flac", licence: "CC BY-SA 4.0", lufs: -14.1}
  ],
  voix: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Samba_de_novembre_avec_piano_%28exploration%29.flac/Samba_de_novembre_avec_piano_%28exploration%29.flac.mp3", title: "Samba de novembre", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Samba_de_novembre_avec_piano_(exploration).flac", licence: "CC BY-SA 4.0", lufs: -14.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  pagode: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fd/Samba_Rock_Samba.ogg/Samba_Rock_Samba.ogg.mp3", title: "Samba Rock Samba", by: "RuydoJB", page: "https://commons.wikimedia.org/wiki/File:Samba_Rock_Samba.ogg", licence: "CC BY-SA 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1a/Samba_de_novembre_avec_piano_%28exploration%29.flac/Samba_de_novembre_avec_piano_%28exploration%29.flac.mp3", title: "Samba de novembre", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Samba_de_novembre_avec_piano_(exploration).flac", licence: "CC BY-SA 4.0", lufs: -14.1}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/53704_reinsamba_samba-batucada1.wav/53704_reinsamba_samba-batucada1.wav.mp3", title: "Samba batucada", by: "reinsamba", page: "https://commons.wikimedia.org/wiki/File:53704_reinsamba_samba-batucada1.wav", licence: "CC BY 4.0", lufs: -19},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e2/Extrait_d%27une_Samba_Funk_jou%C3%A9e_par_une_batucada.ogg/Extrait_d%27une_Samba_Funk_jou%C3%A9e_par_une_batucada.ogg.mp3", title: "Samba funk", by: "Pulsabatouk", page: "https://commons.wikimedia.org/wiki/File:Extrait_d%27une_Samba_Funk_jou%C3%A9e_par_une_batucada.ogg", licence: "CC BY 3.0", lufs: -13}
  ]
};
