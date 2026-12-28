/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  origines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/JCZA_-_JCzarnecki-Flamenco.ogg/JCZA_-_JCzarnecki-Flamenco.ogg.mp3", title: "Flamenco", by: "J. Czarnecki", page: "https://commons.wikimedia.org/wiki/File:JCZA_-_JCzarnecki-Flamenco.ogg", licence: "CC BY-SA 3.0", lufs: -22.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_ATO_00799_25_-_Sole%C3%A1.ogg/Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_ATO_00799_25_-_Sole%C3%A1.ogg.mp3", title: "ATO 00799 25 - Soleá", by: "Fundación Joaquín Díaz", page: "https://commons.wikimedia.org/wiki/File:Fundaci%C3%B3n_Joaqu%C3%ADn_D%C3%ADaz_-_ATO_00799_25_-_Sole%C3%A1.ogg", licence: "CC BY-SA 3.0", lufs: -16.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Farruca.ogg/Farruca.ogg.mp3", title: "Farruca", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Farruca.ogg", licence: "CC BY-SA 3.0", lufs: -13.9}
  ],
  grenade: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/%22La_Farruca%22_interpretada_por_El_Mochuelo_-_restaurado.wav/%22La_Farruca%22_interpretada_por_El_Mochuelo_-_restaurado.wav.mp3", title: "La Farruca", by: "El Mochuelo", year: 1910, page: "https://commons.wikimedia.org/wiki/File:%22La_Farruca%22_interpretada_por_El_Mochuelo_-_restaurado.wav", licence: "CC BY-SA 4.0", lufs: -29.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/46/Guajira.ogg/Guajira.ogg.mp3", title: "Guajira", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Guajira.ogg", licence: "CC BY-SA 3.0", lufs: -13.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Tango_de_triana.ogg/Tango_de_triana.ogg.mp3", title: "Tango de Triana", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Tango_de_triana.ogg", licence: "CC BY-SA 3.0", lufs: -13.7}
  ],
  exil: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a9/Alegrias_silencio.ogg/Alegrias_silencio.ogg.mp3", title: "Alegrías, silencio", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Alegrias_silencio.ogg", licence: "CC BY-SA 3.0", lufs: -14.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f5/Tango_del_titi_de_triana.ogg/Tango_del_titi_de_triana.ogg.mp3", title: "Tango del Titi de Triana", by: "Pachinko", page: "https://commons.wikimedia.org/wiki/File:Tango_del_titi_de_triana.ogg", licence: "CC BY-SA 3.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a3/Recuerdos_de_la_Alhambra.ogg/Recuerdos_de_la_Alhambra.ogg.mp3", title: "Recuerdos de la Alhambra (Francisco Tárrega)", by: "Carlo Alberto Boni", page: "https://commons.wikimedia.org/wiki/File:Recuerdos_de_la_Alhambra.ogg", licence: "CC BY-SA 3.0", lufs: -16.3}
  ],
  camaron: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ce/Flamenco.oga/Flamenco.oga.mp3", title: "Flamenco", by: "Copyright Libre", page: "https://commons.wikimedia.org/wiki/File:Flamenco.oga", licence: "CC BY 3.0", lufs: -19.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/33/Romance_An%C3%B3nimo_%28Jeux_interdits%29.ogg/Romance_An%C3%B3nimo_%28Jeux_interdits%29.ogg.mp3", title: "Romance anónimo", by: "Jim Greeninger", page: "https://commons.wikimedia.org/wiki/File:Romance_An%C3%B3nimo_(Jeux_interdits).ogg", licence: "CC0", lufs: -16.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Romanza_espa%C3%B1ola.ogg/Romanza_espa%C3%B1ola.ogg.mp3", title: "Romanza española", by: "Alisa Gladyseva", page: "https://commons.wikimedia.org/wiki/File:Romanza_espa%C3%B1ola.ogg", licence: "CC0", lufs: -29.3}
  ],
  nuevo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b1/Isaac_Albeniz_-_suite_espanola_op._47_-_leyenda.ogg/Isaac_Albeniz_-_suite_espanola_op._47_-_leyenda.ogg.mp3", title: "suite espanola op. 47 - leyenda", by: "Isaac Albeniz", page: "https://commons.wikimedia.org/wiki/File:Isaac_Albeniz_-_suite_espanola_op._47_-_leyenda.ogg", licence: "Public domain", lufs: -25.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b3/Enrique_Granados_-_danza_espanola%2C_op._37%2C_h._142_-_xii._arabesca.ogg/Enrique_Granados_-_danza_espanola%2C_op._37%2C_h._142_-_xii._arabesca.ogg.mp3", title: "danza espanola, op. 37, h. 142 - xii. arabesca", by: "Enrique Granados", page: "https://commons.wikimedia.org/wiki/File:Enrique_Granados_-_danza_espanola,_op._37,_h._142_-_xii._arabesca.ogg", licence: "Public domain", lufs: -27.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/12/VerdialesSerak.ogg/VerdialesSerak.ogg.mp3", title: "Verdiales", by: "Serak", page: "https://commons.wikimedia.org/wiki/File:VerdialesSerak.ogg", licence: "CC BY-SA 3.0", lufs: -27.1}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2f/Legend_%28Leyenda%29_performed_by_Michael_Laucke.flac/Legend_%28Leyenda%29_performed_by_Michael_Laucke.flac.mp3", title: "Legend (Leyenda)", by: "Michael Laucke", page: "https://commons.wikimedia.org/wiki/File:Legend_(Leyenda)_performed_by_Michael_Laucke.flac", licence: "Public domain", lufs: -18.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e2/Tic_Tac_Fado_Instrumental.ogg/Tic_Tac_Fado_Instrumental.ogg.mp3", title: "Tic Tac Fado", by: "Auteur non précisé", page: "https://commons.wikimedia.org/wiki/File:Tic_Tac_Fado_Instrumental.ogg", licence: "CC BY-SA 3.0", lufs: -22.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/El_Noi_de_la_Mare_%28guitar%29.ogg/El_Noi_de_la_Mare_%28guitar%29.ogg.mp3", title: "El Noi de la Mare", by: "Jujutacular", page: "https://commons.wikimedia.org/wiki/File:El_Noi_de_la_Mare_(guitar).ogg", licence: "Public domain", lufs: -21.4}
  ]
};
