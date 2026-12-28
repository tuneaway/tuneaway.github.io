/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  racines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/%22The_Japanese_Sandman%22_%281920%29%2C_by_Paul_Whiteman_and_His_Ambassador_Orchestra.oga/%22The_Japanese_Sandman%22_%281920%29%2C_by_Paul_Whiteman_and_His_Ambassador_Orchestra.oga.mp3", title: "The Japanese Sandman", by: "Paul Whiteman and His Ambassador Orchestra", year: 1920, page: "https://commons.wikimedia.org/wiki/File:%22The_Japanese_Sandman%22_(1920),_by_Paul_Whiteman_and_His_Ambassador_Orchestra.oga", licence: "Public domain", lufs: -15.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2e/Koto_performance.ogg/Koto_performance.ogg.mp3", title: "Koto", by: "Torsodog", page: "https://commons.wikimedia.org/wiki/File:Koto_performance.ogg", licence: "CC BY 3.0", lufs: -13.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/31/Shamisenwithvocals_2006.ogg/Shamisenwithvocals_2006.ogg.mp3", title: "Shamisen et voix", by: "Nesnad", page: "https://commons.wikimedia.org/wiki/File:Shamisenwithvocals_2006.ogg", licence: "CC BY 3.0", lufs: -20}
  ],
  kayo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/07/Kevin_MacLeod_-_Faster_Does_It.ogg/Kevin_MacLeod_-_Faster_Does_It.ogg.mp3", title: "Faster Does It", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Faster_Does_It.ogg", licence: "CC BY 3.0", lufs: -11.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0c/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg/Kevin_MacLeod_-_Sax%2C_Rock%2C_and_Roll.ogg.mp3", title: "Sax, Rock, and Roll", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Sax,_Rock,_and_Roll.ogg", licence: "CC BY-SA 3.0", lufs: -15.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6}
  ],
  idoles: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Pierlo_-_05_-_San_Diego_Cruisin.ogg/Pierlo_-_05_-_San_Diego_Cruisin.ogg.mp3", title: "San Diego Cruisin'", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_05_-_San_Diego_Cruisin.ogg", licence: "CC BY 3.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5c/Pierlo_-_02_-_Profi_70s.ogg/Pierlo_-_02_-_Profi_70s.ogg.mp3", title: "Profi 70s", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Profi_70s.ogg", licence: "CC BY 3.0", lufs: -9.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/43/Kevin_MacLeod_-_Clean_Soul.ogg/Kevin_MacLeod_-_Clean_Soul.ogg.mp3", title: "Clean Soul", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Clean_Soul.ogg", licence: "CC BY 3.0", lufs: -30.4}
  ],
  machines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/50/Ian_Alex_Mac_-_08_-_Neon_Koto.ogg/Ian_Alex_Mac_-_08_-_Neon_Koto.ogg.mp3", title: "Neon Koto", by: "Ian Alex Mac", page: "https://commons.wikimedia.org/wiki/File:Ian_Alex_Mac_-_08_-_Neon_Koto.ogg", licence: "CC BY 4.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e8/Drozerix_-_Computer_Adventures.wav/Drozerix_-_Computer_Adventures.wav.mp3", title: "Computer Adventures", by: "Drozerix", page: "https://commons.wikimedia.org/wiki/File:Drozerix_-_Computer_Adventures.wav", licence: "Public Domain", lufs: -9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/27/Tri-Tachyon_-_03_-_Digital_Mk_2.ogg/Tri-Tachyon_-_03_-_Digital_Mk_2.ogg.mp3", title: "Digital Mk. 2", by: "Tri-Tachyon", page: "https://commons.wikimedia.org/wiki/File:Tri-Tachyon_-_03_-_Digital_Mk_2.ogg", licence: "CC BY 4.0", lufs: -6.5}
  ],
  naissance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Airglow_-_06_-_Lisa.ogg/Airglow_-_06_-_Lisa.ogg.mp3", title: "Lisa", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_06_-_Lisa.ogg", licence: "CC BY 4.0", lufs: -9.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/10/Jesse_Spillane_-_01_-_Super_Bubbly.ogg/Jesse_Spillane_-_01_-_Super_Bubbly.ogg.mp3", title: "Super Bubbly", by: "Jesse Spillane", page: "https://commons.wikimedia.org/wiki/File:Jesse_Spillane_-_01_-_Super_Bubbly.ogg", licence: "CC BY 4.0", lufs: -13.5}
  ],
  million: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/46/D_SMILEZ_-_04_-_Lost_In_The_Music.ogg/D_SMILEZ_-_04_-_Lost_In_The_Music.ogg.mp3", title: "Lost In The Music", by: "D SMILEZ", page: "https://commons.wikimedia.org/wiki/File:D_SMILEZ_-_04_-_Lost_In_The_Music.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ef/D_SMILEZ_-_03_-_Hit_The_Dance_Floor.ogg/D_SMILEZ_-_03_-_Hit_The_Dance_Floor.ogg.mp3", title: "Hit The Dance Floor", by: "D SMILEZ", page: "https://commons.wikimedia.org/wiki/File:D_SMILEZ_-_03_-_Hit_The_Dance_Floor.ogg", licence: "CC BY 4.0", lufs: -8.1}
  ],
  akiba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/UltraCat_-_03_-_Unexpected_Little_Happenings.ogg/UltraCat_-_03_-_Unexpected_Little_Happenings.ogg.mp3", title: "Unexpected Little Happenings", by: "UltraCat", page: "https://commons.wikimedia.org/wiki/File:UltraCat_-_03_-_Unexpected_Little_Happenings.ogg", licence: "CC BY 3.0", lufs: -11.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/24/Freely_Tomorrow.ogg/Freely_Tomorrow.ogg.mp3", title: "Freely Tomorrow", by: "Mitchie M, chanté par Hatsune Miku", page: "https://commons.wikimedia.org/wiki/File:Freely_Tomorrow.ogg", licence: "CC BY 3.0", lufs: -4.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg/Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg.mp3", title: "May the Chords Be with You", by: "Computer Music All-stars", page: "https://commons.wikimedia.org/wiki/File:Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg", licence: "CC BY 4.0", lufs: -8.4}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Soft_and_Furious_-_04_-_Next_Time.ogg/Soft_and_Furious_-_04_-_Next_Time.ogg.mp3", title: "Next Time", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_04_-_Next_Time.ogg", licence: "CC0", lufs: -19.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg.mp3", title: "Dance", by: "Infraction", page: "https://commons.wikimedia.org/wiki/File:Infraction_-_Dance_(Upbeat_Creative_Future_Pop).ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Soft_and_Furious_-_09_-_Horizon_Ending.ogg/Soft_and_Furious_-_09_-_Horizon_Ending.ogg.mp3", title: "Horizon Ending", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_09_-_Horizon_Ending.ogg", licence: "CC0", lufs: -12.6}
  ]
};
