/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  naissance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Rockabilly_labo_%28exploration%29-en_wav.wav/Rockabilly_labo_%28exploration%29-en_wav.wav.mp3", title: "Rockabilly labo", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Rockabilly_labo_(exploration)-en_wav.wav", licence: "CC BY-SA 4.0", lufs: -14.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Jon_Worthy_and_the_Bends_-_03_-_Have_It_Your_Way.ogg/Jon_Worthy_and_the_Bends_-_03_-_Have_It_Your_Way.ogg.mp3", title: "Have It Your Way", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_03_-_Have_It_Your_Way.ogg", licence: "CC BY 4.0", lufs: -9}
  ],
  invasion: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Jon_Worthy_and_the_Bends_-_06_-_A_Life_I_Believe.ogg/Jon_Worthy_and_the_Bends_-_06_-_A_Life_I_Believe.ogg.mp3", title: "A Life I Believe", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_06_-_A_Life_I_Believe.ogg", licence: "CC BY 4.0", lufs: -6.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Jon_Worthy_and_the_Bends_-_01_-_You_Drive_Me_Insane.ogg/Jon_Worthy_and_the_Bends_-_01_-_You_Drive_Me_Insane.ogg.mp3", title: "You Drive Me Insane", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_01_-_You_Drive_Me_Insane.ogg", licence: "CC BY 4.0", lufs: -6.7}
  ],
  revolution: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9c/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg/MokkaMusic_-_Exotic_Jam_%28Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam%29.ogg.mp3", title: "Exotic Jam", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Exotic_Jam_(Psychedelic_70s_Rock_-_Exotic_Psychedelic_Rock_Jam).ogg", licence: "CC BY 3.0", lufs: -14},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/11/TeknoAXE_-_Heavy_Psychedelic_Espionage_%28Retro-Rock-Funk%2C_psychedelic_rock%29.opus/TeknoAXE_-_Heavy_Psychedelic_Espionage_%28Retro-Rock-Funk%2C_psychedelic_rock%29.opus.mp3", title: "Heavy Psychedelic Espionage", by: "TeknoAXE", page: "https://commons.wikimedia.org/wiki/File:TeknoAXE_-_Heavy_Psychedelic_Espionage_(Retro-Rock-Funk,_psychedelic_rock).opus", licence: "CC BY 3.0", lufs: -12.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Demoiselle_D%C3%B6ner_-_06_-_300.oga/Demoiselle_D%C3%B6ner_-_06_-_300.oga.mp3", title: "300", by: "Demoiselle Döner", page: "https://commons.wikimedia.org/wiki/File:Demoiselle_D%C3%B6ner_-_06_-_300.oga", licence: "CC0", lufs: -13.1}
  ],
  punk: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg.mp3", title: "Tongue in Cheek", by: "Sans Nom", page: "https://commons.wikimedia.org/wiki/File:Sans_Nom_-_04_-_Tongue_in_Cheek.ogg", licence: "CC BY 3.0", lufs: -11.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cd/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg.mp3", title: "Guitar Lessons", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg", licence: "CC BY 4.0", lufs: -11.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9e/Punk_Rock_Opera_-_03_-_Aftermath.ogg/Punk_Rock_Opera_-_03_-_Aftermath.ogg.mp3", title: "Aftermath", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_03_-_Aftermath.ogg", licence: "CC BY 4.0", lufs: -17.9}
  ],
  stades: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg/Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg.mp3", title: "So Alive", by: "Jon Worthy and the Bends", page: "https://commons.wikimedia.org/wiki/File:Jon_Worthy_and_the_Bends_-_09_-_So_Alive.ogg", licence: "CC BY 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4e/Mild_Wild_-_See_Through_.ogg/Mild_Wild_-_See_Through_.ogg.mp3", title: "See Through", by: "Mild Wild", page: "https://commons.wikimedia.org/wiki/File:Mild_Wild_-_See_Through_.ogg", licence: "CC BY 4.0", lufs: -16.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4e/Mild_Wild_-_01_-_Chain-Link_Fence_.ogg/Mild_Wild_-_01_-_Chain-Link_Fence_.ogg.mp3", title: "Chain-Link Fence", by: "Mild Wild", page: "https://commons.wikimedia.org/wiki/File:Mild_Wild_-_01_-_Chain-Link_Fence_.ogg", licence: "CC BY 4.0", lufs: -21.1}
  ],
  grunge: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Mild_Wild_-_Alright_Okay.ogg/Mild_Wild_-_Alright_Okay.ogg.mp3", title: "Alright Okay", by: "Mild Wild", page: "https://commons.wikimedia.org/wiki/File:Mild_Wild_-_Alright_Okay.ogg", licence: "CC BY 4.0", lufs: -19.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Mild_Wild_-_01_-_Line_Spacing.ogg/Mild_Wild_-_01_-_Line_Spacing.ogg.mp3", title: "Line Spacing", by: "Mild Wild", page: "https://commons.wikimedia.org/wiki/File:Mild_Wild_-_01_-_Line_Spacing.ogg", licence: "CC BY 4.0", lufs: -15.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/01/Mild_Wild_-_02_-_Crooked_Straight.ogg/Mild_Wild_-_02_-_Crooked_Straight.ogg.mp3", title: "Crooked Straight", by: "Mild Wild", page: "https://commons.wikimedia.org/wiki/File:Mild_Wild_-_02_-_Crooked_Straight.ogg", licence: "CC BY 4.0", lufs: -16.1}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/ff/Portrayal_-_02_-_Sea.ogg/Portrayal_-_02_-_Sea.ogg.mp3", title: "Sea", by: "Portrayal", page: "https://commons.wikimedia.org/wiki/File:Portrayal_-_02_-_Sea.ogg", licence: "CC BY 4.0", lufs: -11.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/be/Mild_Wild_-_02_-_Neighbors_Yard.ogg/Mild_Wild_-_02_-_Neighbors_Yard.ogg.mp3", title: "Neighbors Yard", by: "Mild Wild", page: "https://commons.wikimedia.org/wiki/File:Mild_Wild_-_02_-_Neighbors_Yard.ogg", licence: "CC BY 4.0", lufs: -19.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fd/Portrayal_-_Lost_Souls.ogg/Portrayal_-_Lost_Souls.ogg.mp3", title: "Lost Souls", by: "Portrayal", page: "https://commons.wikimedia.org/wiki/File:Portrayal_-_Lost_Souls.ogg", licence: "CC BY 4.0", lufs: -8.9}
  ]
};
