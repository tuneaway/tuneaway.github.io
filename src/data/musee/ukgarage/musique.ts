/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  basse: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/CrookedCop.ogg/CrookedCop.ogg.mp3", title: "Crooked Cop", by: "The Seed", page: "https://commons.wikimedia.org/wiki/File:CrookedCop.ogg", licence: "CC BY 3.0", lufs: -16.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg/Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg.mp3", title: "Kaotik Ice Cream Truck Reggae", by: "Frederic Lardon", page: "https://commons.wikimedia.org/wiki/File:Frederic_Lardon_-_30_-_Kaotik_ice_cream_truck_reggae.ogg", licence: "CC0", lufs: -16.8}
  ],
  jungle: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1b/Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg/Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg.mp3", title: "Woken Up from a Cold", by: "Andrew Codeman", page: "https://commons.wikimedia.org/wiki/File:Andrew_Codeman_-_01_-_Woken_up_from_a_cold.ogg", licence: "CC BY 3.0", lufs: -9.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Andrew_Codeman_-_06_-_Sunset.ogg/Andrew_Codeman_-_06_-_Sunset.ogg.mp3", title: "Sunset", by: "Andrew Codeman", page: "https://commons.wikimedia.org/wiki/File:Andrew_Codeman_-_06_-_Sunset.ogg", licence: "CC BY 3.0", lufs: -18.6}
  ],
  twostep: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg.mp3", title: "Everybody Dance (All Night Luv Garage Edit)", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg", licence: "CC BY 3.0", lufs: -9.6}
  ],
  grime: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Moon_Veil_-_03_-_Slow_Moving.ogg/Moon_Veil_-_03_-_Slow_Moving.ogg.mp3", title: "Slow Moving", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_03_-_Slow_Moving.ogg", licence: "CC BY 3.0", lufs: -13.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Moon_Veil_-_04_-_Scorpio.ogg/Moon_Veil_-_04_-_Scorpio.ogg.mp3", title: "Scorpio", by: "Moon Veil", page: "https://commons.wikimedia.org/wiki/File:Moon_Veil_-_04_-_Scorpio.ogg", licence: "CC BY 3.0", lufs: -13.9}
  ],
  retour: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/MokkaMusic_-_Infinity_Spin_%28Deep_Future_Garage%29.ogg/MokkaMusic_-_Infinity_Spin_%28Deep_Future_Garage%29.ogg.mp3", title: "Infinity Spin", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Infinity_Spin_(Deep_Future_Garage).ogg", licence: "CC BY 3.0", lufs: -12.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Nctrnm_-_02_-_Bubble.ogg/Nctrnm_-_02_-_Bubble.ogg.mp3", title: "Bubble", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_02_-_Bubble.ogg", licence: "CC BY 4.0", lufs: -18.3}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/56/KAZUUKO_-_Cherish_%28Future_Garage_Music%29.ogg/KAZUUKO_-_Cherish_%28Future_Garage_Music%29.ogg.mp3", title: "Cherish", by: "KAZUUKO", page: "https://commons.wikimedia.org/wiki/File:KAZUUKO_-_Cherish_(Future_Garage_Music).ogg", licence: "CC BY 3.0", lufs: -11.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Andrew_Codeman_-_06_-_Sunset.ogg/Andrew_Codeman_-_06_-_Sunset.ogg.mp3", title: "Sunset", by: "Andrew Codeman", page: "https://commons.wikimedia.org/wiki/File:Andrew_Codeman_-_06_-_Sunset.ogg", licence: "CC BY 3.0", lufs: -18.6}
  ]
};
