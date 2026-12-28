/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  racines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Juanitos_-_06_-_Exotica.ogg/Juanitos_-_06_-_Exotica.ogg.mp3", title: "Exotica", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_06_-_Exotica.ogg", licence: "CC BY 2.0 fr", lufs: -12},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/82/17_-_Cinus_Laurent_-_Kora.ogg/17_-_Cinus_Laurent_-_Kora.ogg.mp3", title: "Kora", by: "Laurent Cinus", page: "https://commons.wikimedia.org/wiki/File:17_-_Cinus_Laurent_-_Kora.ogg", licence: "FAL", lufs: -12.7}
  ],
  independance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Kevin_MacLeod_-_Quasi_Motion.ogg/Kevin_MacLeod_-_Quasi_Motion.ogg.mp3", title: "Quasi Motion", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Quasi_Motion.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/98/Juanitos_-_03_-_Black_Samba.ogg/Juanitos_-_03_-_Black_Samba.ogg.mp3", title: "Black Samba", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_03_-_Black_Samba.ogg", licence: "CC BY-SA 2.0 fr", lufs: -6.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/PRINCE_BARRETO_-_LA_CUENTA.wav/PRINCE_BARRETO_-_LA_CUENTA.wav.mp3", title: "La Cuenta", by: "Prince Barreto", page: "https://commons.wikimedia.org/wiki/File:PRINCE_BARRETO_-_LA_CUENTA.wav", licence: "CC BY-SA 4.0", lufs: -7}
  ],
  guitares: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg/Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg.mp3", title: "Manly Nunn Steps Out", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Manly_Nunn_Steps_Out.ogg", licence: "CC BY 4.0", lufs: -17},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg/Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg.mp3", title: "Tiki Bar Mixer", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tiki_Bar_Mixer_by_Kevin_MacLeod.ogg", licence: "CC BY 4.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/92/Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg/Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg.mp3", title: "Torchlight Tango Main Theme", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_04_-_Torchlight_Tango_Main_Theme.ogg", licence: "CC BY 4.0", lufs: -16.4}
  ],
  zaire: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/05/Spiedkiks_-_12_-_Freckles_Hairslides.ogg/Spiedkiks_-_12_-_Freckles_Hairslides.ogg.mp3", title: "Freckles & Hairslides", by: "Spiedkiks", page: "https://commons.wikimedia.org/wiki/File:Spiedkiks_-_12_-_Freckles_Hairslides.ogg", licence: "CC BY-SA 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/95/Kevin_MacLeod_-_Danse_Morialta.ogg/Kevin_MacLeod_-_Danse_Morialta.ogg.mp3", title: "Danse Morialta", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Danse_Morialta.ogg", licence: "CC BY 3.0", lufs: -15.9}
  ],
  reines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/Kevin_MacLeod_-_Beach_Party.ogg/Kevin_MacLeod_-_Beach_Party.ogg.mp3", title: "Beach Party", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Beach_Party.ogg", licence: "CC BY 3.0", lufs: -10.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c1/Juanitos_-_Del_Carnaval.ogg/Juanitos_-_Del_Carnaval.ogg.mp3", title: "Del Carnaval", by: "Juanitos", page: "https://commons.wikimedia.org/wiki/File:Juanitos_-_Del_Carnaval.ogg", licence: "CC BY 2.0 fr", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga.mp3", title: "Funkorama", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Funkorama_(MacLeod,_Kevin)_(ISRC_USUAN1100474).oga", licence: "CC BY 3.0 us", lufs: -15.8}
  ],
  ndombolo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg/US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg.mp3", title: "Dance Of The Stargazer", by: "US Army Blues", page: "https://commons.wikimedia.org/wiki/File:US_Army_Blues_-_03_-_Dance_Of_The_Stargazer.ogg", licence: "CC0", lufs: -17.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f2/Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg/Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg.mp3", title: "Ladies Take Me With You", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_02_-_Ladies_Take_Me_With_You.ogg", licence: "CC BY 4.0", lufs: -16.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg/Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg.mp3", title: "Lullaby For Democracy", by: "Doctor Turtle", page: "https://commons.wikimedia.org/wiki/File:Doctor_Turtle_-_01_-_Lullaby_For_Democracy.ogg", licence: "CC BY 4.0", lufs: -21.6}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/16/Nangdo_-_Rattan_Joint.ogg/Nangdo_-_Rattan_Joint.ogg.mp3", title: "Rattan Joint", by: "Nangdo", page: "https://commons.wikimedia.org/wiki/File:Nangdo_-_Rattan_Joint.ogg", licence: "CC BY 4.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f9/Nangdo_-_Skaffa_Flute.ogg/Nangdo_-_Skaffa_Flute.ogg.mp3", title: "Skaffa Flute", by: "Nangdo", page: "https://commons.wikimedia.org/wiki/File:Nangdo_-_Skaffa_Flute.ogg", licence: "CC BY 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/Loyalty_Freak_Music_-_06_-_Take_A_Break.ogg/Loyalty_Freak_Music_-_06_-_Take_A_Break.ogg.mp3", title: "Take A Break", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_06_-_Take_A_Break.ogg", licence: "CC0", lufs: -11.8}
  ]
};
