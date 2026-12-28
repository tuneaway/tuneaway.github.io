/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  griots: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/82/17_-_Cinus_Laurent_-_Kora.ogg/17_-_Cinus_Laurent_-_Kora.ogg.mp3", title: "Kora", by: "Laurent Cinus", page: "https://commons.wikimedia.org/wiki/File:17_-_Cinus_Laurent_-_Kora.ogg", licence: "FAL", lufs: -12.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8}
  ],
  independance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Kevin_MacLeod_-_Danse_Morialta.ogg/Kevin_MacLeod_-_Danse_Morialta.ogg.mp3", title: "Danse Morialta", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Danse_Morialta.ogg", licence: "CC BY 3.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga.mp3", title: "Funkorama", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Funkorama_(MacLeod,_Kevin)_(ISRC_USUAN1100474).oga", licence: "CC BY 3.0 us", lufs: -15.8}
  ],
  orchestres: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Spiedkiks_-_12_-_Freckles_Hairslides.ogg/Spiedkiks_-_12_-_Freckles_Hairslides.ogg.mp3", title: "Freckles & Hairslides", by: "Spiedkiks", page: "https://commons.wikimedia.org/wiki/File:Spiedkiks_-_12_-_Freckles_Hairslides.ogg", licence: "CC BY-SA 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Kevin_MacLeod_-_Beach_Party.ogg/Kevin_MacLeod_-_Beach_Party.ogg.mp3", title: "Beach Party", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Beach_Party.ogg", licence: "CC BY 3.0", lufs: -10.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/98/Juanitos_-_03_-_Black_Samba.ogg/Juanitos_-_03_-_Black_Samba.ogg.mp3", title: "Black Samba", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_03_-_Black_Samba.ogg", licence: "CC BY-SA 2.0 fr", lufs: -6.8}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg.mp3", title: "Manly Nunn Steps Out", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg", licence: "CC BY 4.0", lufs: -17},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12}
  ],
  desert: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/Blues_Slow_by_Michael_Huber.ogg/Blues_Slow_by_Michael_Huber.ogg.mp3", title: "Blues Slow", by: "Michael Huber", page: "https://commons.wikimedia.org/wiki/File:Blues_Slow_by_Michael_Huber.ogg", licence: "CC BY-SA 3.0", lufs: -17.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/Doctor_Turtle_-_01_-_Always_The_Teasmade_Never_The_Tease.ogg/Doctor_Turtle_-_01_-_Always_The_Teasmade_Never_The_Tease.ogg.mp3", title: "Always The Teasmade Never The Tease", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Always_The_Teasmade_Never_The_Tease.ogg", licence: "CC BY 4.0", lufs: -19.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg.mp3", title: "Lullaby For Democracy", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg", licence: "CC BY 4.0", lufs: -21.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e0/Arne_Huseby_-_Warm_Duck_Shuffle.ogg/Arne_Huseby_-_Warm_Duck_Shuffle.ogg.mp3", title: "Warm Duck Shuffle", by: "Arne Huseby", page: "https://commons.wikimedia.org/wiki/File:Arne_Huseby_-_Warm_Duck_Shuffle.ogg", licence: "CC BY 3.0", lufs: -10.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg.mp3", title: "Dance Of The Stargazer", by: "US Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg", licence: "CC0", lufs: -17.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f2/Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg/Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg.mp3", title: "Ladies Take Me With You", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg", licence: "CC BY 4.0", lufs: -16.9}
  ]
};
