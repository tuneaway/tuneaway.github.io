/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  basse: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/CrookedCop.ogg/CrookedCop.ogg.mp3", title: "Crooked Cop", by: "The Seed", page: "https://commons.wikimedia.org/wiki/File:CrookedCop.ogg", licence: "CC BY 3.0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg.mp3", title: "Kaotik Ice Cream Truck Reggae", by: "Frederic Lardon", page: "https://commons.wikimedia.org/wiki/File:Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg", licence: "CC0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6d/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga/Tea_Roots_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100472%29.oga.mp3", title: "Tea Roots", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Tea_Roots_(MacLeod,_Kevin)_(ISRC_USUAN1100472).oga", licence: "CC BY 3.0 us", lufs: -18.4}
  ],
  jungle: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1b/Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg/Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg.mp3", title: "Woken Up from a Cold", by: "Andrew Codeman", page: "https://commons.wikimedia.org/wiki/File:Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Andrew_Codeman_-_06_-_Sunset.ogg/Andrew_Codeman_-_06_-_Sunset.ogg.mp3", title: "Sunset", by: "Andrew Codeman", page: "https://commons.wikimedia.org/wiki/File:Andrew_Codeman_-_06_-_Sunset.ogg", licence: "CC BY 3.0", lufs: -18.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c8/Moon_Veil_-_02_-_Snake_Charm.ogg/Moon_Veil_-_02_-_Snake_Charm.ogg.mp3", title: "Snake Charm", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_02_-_Snake_Charm.ogg", licence: "CC BY 3.0", lufs: -17.1}
  ],
  twostep: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg.mp3", title: "Everybody Dance (All Night Luv Garage Edit)", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg", licence: "CC BY 3.0", lufs: -9.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Lukas_-_Deep.ogg/Lukas_-_Deep.ogg.mp3", title: "Deep", by: "Lukas", page: "https://commons.wikimedia.org/wiki/File:Lukas_-_Deep.ogg", licence: "CC BY 3.0", lufs: -7.9}
  ],
  grime: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Moon_Veil_-_03_-_Slow_Moving.ogg/Moon_Veil_-_03_-_Slow_Moving.ogg.mp3", title: "Slow Moving", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_03_-_Slow_Moving.ogg", licence: "CC BY 3.0", lufs: -13.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Moon_Veil_-_04_-_Scorpio.ogg/Moon_Veil_-_04_-_Scorpio.ogg.mp3", title: "Scorpio", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_04_-_Scorpio.ogg", licence: "CC BY 3.0", lufs: -13.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e1/Moon_Veil_-_01_-_Mantilla.ogg/Moon_Veil_-_01_-_Mantilla.ogg.mp3", title: "Mantilla", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_01_-_Mantilla.ogg", licence: "CC BY 3.0", lufs: -17.7}
  ],
  retour: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/MokkaMusic_-_Infinity_Spin_%28Deep_Future_Garage%29.ogg/MokkaMusic_-_Infinity_Spin_%28Deep_Future_Garage%29.ogg.mp3", title: "Infinity Spin", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Infinity_Spin_(Deep_Future_Garage).ogg", licence: "CC BY 3.0", lufs: -12.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Nctrnm_-_02_-_Bubble.ogg/Nctrnm_-_02_-_Bubble.ogg.mp3", title: "Bubble", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_02_-_Bubble.ogg", licence: "CC BY 4.0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/23/Moon_Veil_-_05_-_Up_There.ogg/Moon_Veil_-_05_-_Up_There.ogg.mp3", title: "Up There", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_05_-_Up_There.ogg", licence: "CC BY 3.0", lufs: -16.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/KAZUUKO_-_Cherish_%28Future_Garage_Music%29.ogg/KAZUUKO_-_Cherish_%28Future_Garage_Music%29.ogg.mp3", title: "Cherish", by: "KAZUUKO", page: "https://commons.wikimedia.org/wiki/File:KAZUUKO_-_Cherish_(Future_Garage_Music).ogg", licence: "CC BY 3.0", lufs: -11.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/85/Moon_Veil_-_06_-_Ivory.ogg/Moon_Veil_-_06_-_Ivory.ogg.mp3", title: "Ivory", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_06_-_Ivory.ogg", licence: "CC BY 3.0", lufs: -16.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/75/KAZUUKO_-_Haze_%28Future_garage%29.opus/KAZUUKO_-_Haze_%28Future_garage%29.opus.mp3", title: "Haze (Future garage)", by: "KAZUUKO", page: "https://commons.wikimedia.org/wiki/File:KAZUUKO_-_Haze_(Future_garage).opus", licence: "CC BY 3.0", lufs: -11.8}
  ]
};
