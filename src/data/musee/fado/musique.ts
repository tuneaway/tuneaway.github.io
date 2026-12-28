/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  severa: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/El_Noi_de_la_Mare_%28guitar%29.ogg/El_Noi_de_la_Mare_%28guitar%29.ogg.mp3", title: "El Noi de la Mare", by: "Jujutacular", page: "https://commons.wikimedia.org/wiki/File:El_Noi_de_la_Mare_(guitar).ogg", licence: "Public domain", lufs: -21.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a3/Recuerdos_de_la_Alhambra.ogg/Recuerdos_de_la_Alhambra.ogg.mp3", title: "Recuerdos de la Alhambra (Francisco Tárrega)", by: "Carlo Alberto Boni", page: "https://commons.wikimedia.org/wiki/File:Recuerdos_de_la_Alhambra.ogg", licence: "CC BY-SA 3.0", lufs: -16.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/33/Romance_An%C3%B3nimo_%28Jeux_interdits%29.ogg/Romance_An%C3%B3nimo_%28Jeux_interdits%29.ogg.mp3", title: "Romance anónimo", by: "Jim Greeninger", page: "https://commons.wikimedia.org/wiki/File:Romance_An%C3%B3nimo_(Jeux_interdits).ogg", licence: "CC0", lufs: -16.5}
  ],
  guitare: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e2/Tic_Tac_Fado_Instrumental.ogg/Tic_Tac_Fado_Instrumental.ogg.mp3", title: "Tic Tac Fado", by: "Auteur non précisé", page: "https://commons.wikimedia.org/wiki/File:Tic_Tac_Fado_Instrumental.ogg", licence: "CC BY-SA 3.0", lufs: -22.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Romanza_espa%C3%B1ola.ogg/Romanza_espa%C3%B1ola.ogg.mp3", title: "Romanza española", by: "Alisa Gladyseva", page: "https://commons.wikimedia.org/wiki/File:Romanza_espa%C3%B1ola.ogg", licence: "CC0", lufs: -29.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b3/Enrique_Granados_-_danza_espanola%2C_op._37%2C_h._142_-_xii._arabesca.ogg/Enrique_Granados_-_danza_espanola%2C_op._37%2C_h._142_-_xii._arabesca.ogg.mp3", title: "danza espanola, op. 37, h. 142 - xii. arabesca", by: "Enrique Granados", page: "https://commons.wikimedia.org/wiki/File:Enrique_Granados_-_danza_espanola,_op._37,_h._142_-_xii._arabesca.ogg", licence: "Public domain", lufs: -27.2}
  ],
  dictature: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ef/Luis_de_Narvaez_-_Diferencia_para_guitarra_sobre_Gu%C3%A1rdame_las_vacas.ogg/Luis_de_Narvaez_-_Diferencia_para_guitarra_sobre_Gu%C3%A1rdame_las_vacas.ogg.mp3", title: "Diferencia para guitarra sobre Guárdame las vacas", by: "Luis de Narvaez", page: "https://commons.wikimedia.org/wiki/File:Luis_de_Narvaez_-_Diferencia_para_guitarra_sobre_Gu%C3%A1rdame_las_vacas.ogg", licence: "Public domain", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f8/Schubert%27s_Daphne_am_Bach%2C_D.411_%28guitar%29_-_Bert_Alink.ogg/Schubert%27s_Daphne_am_Bach%2C_D.411_%28guitar%29_-_Bert_Alink.ogg.mp3", title: "Bert Alink", by: "Schubert's Daphne am Bach, D.411 (guitar)", page: "https://commons.wikimedia.org/wiki/File:Schubert%27s_Daphne_am_Bach,_D.411_(guitar)_-_Bert_Alink.ogg", licence: "CC BY 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Jesse_Spillane_-_08_-_Dreaming_with_Feedback.ogg/Jesse_Spillane_-_08_-_Dreaming_with_Feedback.ogg.mp3", title: "Dreaming with Feedback", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_08_-_Dreaming_with_Feedback.ogg", licence: "CC BY 4.0", lufs: -15.6}
  ],
  amalia: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg.mp3", title: "Lullaby For Democracy", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg", licence: "CC BY 4.0", lufs: -21.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Doctor_Turtle_-_05_-_Dorcas_Breaks_The_Surface.ogg/Doctor_Turtle_-_05_-_Dorcas_Breaks_The_Surface.ogg.mp3", title: "Dorcas Breaks The Surface", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_05_-_Dorcas_Breaks_The_Surface.ogg", licence: "CC BY 4.0", lufs: -21},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Doctor_Turtle_-_08_-_His_Last_Share_Of_The_Stars.ogg/Doctor_Turtle_-_08_-_His_Last_Share_Of_The_Stars.ogg.mp3", title: "His Last Share Of The Stars", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_08_-_His_Last_Share_Of_The_Stars.ogg", licence: "CC BY 4.0", lufs: -14.9}
  ],
  oeillets: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Doctor_Turtle_-_08_-_Jolenta_Clears_The_Table.ogg/Doctor_Turtle_-_08_-_Jolenta_Clears_The_Table.ogg.mp3", title: "Jolenta Clears The Table", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_08_-_Jolenta_Clears_The_Table.ogg", licence: "CC BY 4.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f2/Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg/Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg.mp3", title: "Ladies Take Me With You", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg", licence: "CC BY 4.0", lufs: -16.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Doctor_Turtle_-_10_-_Wherever_I_Lay_My_Hat_Thats_My_Wife.ogg/Doctor_Turtle_-_10_-_Wherever_I_Lay_My_Hat_Thats_My_Wife.ogg.mp3", title: "Wherever I Lay My Hat Thats My Wife", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_10_-_Wherever_I_Lay_My_Hat_Thats_My_Wife.ogg", licence: "CC BY 4.0", lufs: -19}
  ],
  nouvelles: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d4/Axletree_-_01_-_Window_Sparrows.ogg/Axletree_-_01_-_Window_Sparrows.ogg.mp3", title: "Window Sparrows", by: "Axletree", page: "https://commons.wikimedia.org/wiki/File:Axletree_-_01_-_Window_Sparrows.ogg", licence: "CC BY 4.0", lufs: -28},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Axletree_-_03_-_Stone_Galliard_For_Henry.ogg/Axletree_-_03_-_Stone_Galliard_For_Henry.ogg.mp3", title: "Stone Galliard For Henry", by: "Axletree", page: "https://commons.wikimedia.org/wiki/File:Axletree_-_03_-_Stone_Galliard_For_Henry.ogg", licence: "CC BY 4.0", lufs: -26.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/48/Axletree_-_03_-_Solitary_Bee.ogg/Axletree_-_03_-_Solitary_Bee.ogg.mp3", title: "Solitary Bee", by: "Axletree", page: "https://commons.wikimedia.org/wiki/File:Axletree_-_03_-_Solitary_Bee.ogg", licence: "CC BY 4.0", lufs: -22.8}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/29/Kevin_MacLeod_-_Long_Trail.ogg/Kevin_MacLeod_-_Long_Trail.ogg.mp3", title: "Long Trail", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Long_Trail.ogg", licence: "Public Domain", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3c/Lucas_Gonze_-_Ghost_Solos.ogg/Lucas_Gonze_-_Ghost_Solos.ogg.mp3", title: "Ghost Solos", by: "Lucas Gonze", page: "https://commons.wikimedia.org/wiki/File:Lucas_Gonze_-_Ghost_Solos.ogg", licence: "CC0", lufs: -15.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c6/Purrple_Cat_-_Alley_Cat.ogg/Purrple_Cat_-_Alley_Cat.ogg.mp3", title: "Alley Cat", by: "Purrple Cat", page: "https://commons.wikimedia.org/wiki/File:Purrple_Cat_-_Alley_Cat.ogg", licence: "CC BY 4.0", lufs: -12.7}
  ]
};
