/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  newyork: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7a/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg/Sans_Nom_-_04_-_Tongue_in_Cheek.ogg.mp3", title: "Tongue in Cheek", by: "Sans Nom", page: "https://commons.wikimedia.org/wiki/File:Sans_Nom_-_04_-_Tongue_in_Cheek.ogg", licence: "CC BY 3.0", lufs: -11.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fa/Black_Math_-_01_-_This_Loves_Got_to_Change.ogg/Black_Math_-_01_-_This_Loves_Got_to_Change.ogg.mp3", title: "This Love's Got to Change", by: "Black Math", page: "https://commons.wikimedia.org/wiki/File:Black_Math_-_01_-_This_Loves_Got_to_Change.ogg", licence: "CC BY 3.0", lufs: -6.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cd/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg/Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg.mp3", title: "Guitar Lessons", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_02_-_Guitar_Lessons.ogg", licence: "CC BY 4.0", lufs: -11.7}
  ],
  londres: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fd/Portrayal_-_Lost_Souls.ogg/Portrayal_-_Lost_Souls.ogg.mp3", title: "Lost Souls", by: "Portrayal", page: "https://commons.wikimedia.org/wiki/File:Portrayal_-_Lost_Souls.ogg", licence: "CC BY 4.0", lufs: -8.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9e/Punk_Rock_Opera_-_03_-_Aftermath.ogg/Punk_Rock_Opera_-_03_-_Aftermath.ogg.mp3", title: "Aftermath", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_03_-_Aftermath.ogg", licence: "CC BY 4.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/37/Punk_Rock_Opera_-_05_-_In_the_Driving_Wheel.ogg/Punk_Rock_Opera_-_05_-_In_the_Driving_Wheel.ogg.mp3", title: "In the Driving Wheel", by: "Punk Rock Opera", page: "https://commons.wikimedia.org/wiki/File:Punk_Rock_Opera_-_05_-_In_the_Driving_Wheel.ogg", licence: "CC BY 4.0", lufs: -10.7}
  ],
  machines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Airglow_-_04_-_Blueshift.ogg/Airglow_-_04_-_Blueshift.ogg.mp3", title: "Blueshift", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_04_-_Blueshift.ogg", licence: "CC BY 4.0", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Airglow_-_02_-_Cepheid_Disk.ogg/Airglow_-_02_-_Cepheid_Disk.ogg.mp3", title: "Cepheid Disk", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_02_-_Cepheid_Disk.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ],
  blitz: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a0/Airglow_-_09_-_Innermission.ogg/Airglow_-_09_-_Innermission.ogg.mp3", title: "Innermission", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_09_-_Innermission.ogg", licence: "CC BY 4.0", lufs: -12.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/Airglow_-_03_-_Electrifying_Landscape.ogg/Airglow_-_03_-_Electrifying_Landscape.ogg.mp3", title: "Electrifying Landscape", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_03_-_Electrifying_Landscape.ogg", licence: "CC BY 4.0", lufs: -11.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Airglow_-_05_-_Far_Apart.ogg/Airglow_-_05_-_Far_Apart.ogg.mp3", title: "Far Apart", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_05_-_Far_Apart.ogg", licence: "CC BY 4.0", lufs: -15.7}
  ],
  clips: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/35/Soft_and_Furious_-_09_-_Horizon_Ending.ogg/Soft_and_Furious_-_09_-_Horizon_Ending.ogg.mp3", title: "Horizon Ending", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_09_-_Horizon_Ending.ogg", licence: "CC0", lufs: -12.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Airglow_-_06_-_Lisa.ogg/Airglow_-_06_-_Lisa.ogg.mp3", title: "Lisa", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_06_-_Lisa.ogg", licence: "CC BY 4.0", lufs: -9.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8}
  ],
  europe: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9b/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg/Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg.mp3", title: "Souvenir de La Boum", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_05_-_Souvenir_de_La_Boum_avec_Sophie_Marceau.ogg", licence: "CC BY 4.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg/Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg.mp3", title: "May the Chords Be with You", by: "Computer Music All-stars", page: "https://commons.wikimedia.org/wiki/File:Computer_Music_All-stars_-_May_the_Chords_Be_with_You.ogg", licence: "CC BY 4.0", lufs: -8.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Soft_and_Furious_-_04_-_Next_Time.ogg/Soft_and_Furious_-_04_-_Next_Time.ogg.mp3", title: "Next Time", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_04_-_Next_Time.ogg", licence: "CC0", lufs: -19.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg.mp3", title: "Dance", by: "Infraction", page: "https://commons.wikimedia.org/wiki/File:Infraction_-_Dance_(Upbeat_Creative_Future_Pop).ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7}
  ]
};
