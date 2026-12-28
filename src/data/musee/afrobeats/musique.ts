/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  racines: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/68/Kevin_MacLeod_-_01_-_Aces_High.ogg/Kevin_MacLeod_-_01_-_Aces_High.ogg.mp3", title: "Aces High", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_01_-_Aces_High.ogg", licence: "CC BY 3.0", lufs: -10.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1f/Kevin_MacLeod_-_Tikopia.ogg/Kevin_MacLeod_-_Tikopia.ogg.mp3", title: "Tikopia", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Tikopia.ogg", licence: "CC BY 3.0", lufs: -17.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/82/17_-_Cinus_Laurent_-_Kora.ogg/17_-_Cinus_Laurent_-_Kora.ogg.mp3", title: "Kora", by: "Laurent Cinus", page: "https://commons.wikimedia.org/wiki/File:17_-_Cinus_Laurent_-_Kora.ogg", licence: "FAL", lufs: -12.7}
  ],
  naissance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Nctrnm_-_02_-_Bubble.ogg/Nctrnm_-_02_-_Bubble.ogg.mp3", title: "Bubble", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_02_-_Bubble.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/16/Nangdo_-_Rattan_Joint.ogg/Nangdo_-_Rattan_Joint.ogg.mp3", title: "Rattan Joint", by: "Nangdo", page: "https://commons.wikimedia.org/wiki/File:Nangdo_-_Rattan_Joint.ogg", licence: "CC BY 4.0", lufs: -13.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/18/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg/Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg.mp3", title: "Nothing Like Captain Crunch", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_01_-_Nothing_Like_Captain_Crunch.ogg", licence: "CC BY 3.0", lufs: -8.6}
  ],
  azonto: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg/Infraction_-_Dance_%28Upbeat_Creative_Future_Pop%29.ogg.mp3", title: "Dance", by: "Infraction", page: "https://commons.wikimedia.org/wiki/File:Infraction_-_Dance_(Upbeat_Creative_Future_Pop).ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Lukas_-_Deep.ogg/Lukas_-_Deep.ogg.mp3", title: "Deep", by: "Lukas", page: "https://commons.wikimedia.org/wiki/File:Lukas_-_Deep.ogg", licence: "CC BY 3.0", lufs: -7.9}
  ],
  etoiles: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Moon_Veil_-_03_-_Slow_Moving.ogg/Moon_Veil_-_03_-_Slow_Moving.ogg.mp3", title: "Slow Moving", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_03_-_Slow_Moving.ogg", licence: "CC BY 3.0", lufs: -13.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5b/Broke_For_Free_-_05_-_Hella.ogg/Broke_For_Free_-_05_-_Hella.ogg.mp3", title: "Hella", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_05_-_Hella.ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Broke_For_Free_-_07_-_At_The_Count.ogg/Broke_For_Free_-_07_-_At_The_Count.ogg.mp3", title: "At The Count", by: "Broke For Free", page: "https://commons.wikimedia.org/wiki/File:Broke_For_Free_-_07_-_At_The_Count.ogg", licence: "CC BY 3.0", lufs: -11}
  ],
  geant: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f9/Nangdo_-_Skaffa_Flute.ogg/Nangdo_-_Skaffa_Flute.ogg.mp3", title: "Skaffa Flute", by: "Nangdo", page: "https://commons.wikimedia.org/wiki/File:Nangdo_-_Skaffa_Flute.ogg", licence: "CC BY 4.0", lufs: -13.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Moon_Veil_-_04_-_Scorpio.ogg/Moon_Veil_-_04_-_Scorpio.ogg.mp3", title: "Scorpio", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_04_-_Scorpio.ogg", licence: "CC BY 3.0", lufs: -13.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c8/Moon_Veil_-_02_-_Snake_Charm.ogg/Moon_Veil_-_02_-_Snake_Charm.ogg.mp3", title: "Snake Charm", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_02_-_Snake_Charm.ogg", licence: "CC BY 3.0", lufs: -17.1}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/ba/Stoto_-_Still_Can%27t_Sleep.opus/Stoto_-_Still_Can%27t_Sleep.opus.mp3", title: "Still Can't Sleep", by: "Stoto", page: "https://commons.wikimedia.org/wiki/File:Stoto_-_Still_Can%27t_Sleep.opus", licence: "CC BY 3.0", lufs: -10.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg/Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg.mp3", title: "Promo Mix", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg", licence: "CC BY 3.0", lufs: -9.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg.mp3", title: "Passion Unlimited", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ]
};
