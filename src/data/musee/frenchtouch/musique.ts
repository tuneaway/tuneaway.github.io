/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  disco: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Kevin_MacLeod_-_04_-_Presenterator.ogg/Kevin_MacLeod_-_04_-_Presenterator.ogg.mp3", title: "Presenterator", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_Presenterator.ogg", licence: "CC BY 3.0", lufs: -11.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg.mp3", title: "Roller Fever", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg", licence: "CC0", lufs: -12.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Loyalty_Freak_Music_-_03_-_IM_ON_FIRE.ogg/Loyalty_Freak_Music_-_03_-_IM_ON_FIRE.ogg.mp3", title: "I'M ON FIRE", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_03_-_IM_ON_FIRE.ogg", licence: "CC0", lufs: -13}
  ],
  usa: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Lukas_-_Deep.ogg/Lukas_-_Deep.ogg.mp3", title: "Deep", by: "Lukas", page: "https://commons.wikimedia.org/wiki/File:Lukas_-_Deep.ogg", licence: "CC BY 3.0", lufs: -7.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/ba/Stoto_-_Still_Can%27t_Sleep.opus/Stoto_-_Still_Can%27t_Sleep.opus.mp3", title: "Still Can't Sleep", by: "Stoto", page: "https://commons.wikimedia.org/wiki/File:Stoto_-_Still_Can%27t_Sleep.opus", licence: "CC BY 3.0", lufs: -10.3}
  ],
  rave: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg.mp3", title: "Passion Unlimited", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c7/Nctrnm_-_Golden.ogg/Nctrnm_-_Golden.ogg.mp3", title: "Golden", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Golden.ogg", licence: "CC BY 4.0", lufs: -11.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Nctrnm_-_Vert.ogg/Nctrnm_-_Vert.ogg.mp3", title: "Vert", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Vert.ogg", licence: "CC BY 4.0", lufs: -16}
  ],
  filtre: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/Dream_french_house_track.ogg/Dream_french_house_track.ogg.mp3", title: "Dream French House", by: "Anatoliy6463", page: "https://commons.wikimedia.org/wiki/File:Dream_french_house_track.ogg", licence: "CC BY-SA 4.0", lufs: -25.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg/Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg.mp3", title: "Promo Mix", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg", licence: "CC BY 3.0", lufs: -9.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg.mp3", title: "Everybody Dance (All Night Luv Garage Edit)", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg", licence: "CC BY 3.0", lufs: -9.6}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/UltraCat_-_01_-_Disco_High.ogg/UltraCat_-_01_-_Disco_High.ogg.mp3", title: "Disco High", by: "UltraCat", page: "https://commons.wikimedia.org/wiki/File:UltraCat_-_01_-_Disco_High.ogg", licence: "CC BY 3.0", lufs: -14.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ef/D_SMILEZ_-_03_-_Hit_The_Dance_Floor.ogg/D_SMILEZ_-_03_-_Hit_The_Dance_Floor.ogg.mp3", title: "Hit The Dance Floor", by: "D SMILEZ", page: "https://commons.wikimedia.org/wiki/File:D_SMILEZ_-_03_-_Hit_The_Dance_Floor.ogg", licence: "CC BY 4.0", lufs: -8.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/46/D_SMILEZ_-_04_-_Lost_In_The_Music.ogg/D_SMILEZ_-_04_-_Lost_In_The_Music.ogg.mp3", title: "Lost In The Music", by: "D SMILEZ", page: "https://commons.wikimedia.org/wiki/File:D_SMILEZ_-_04_-_Lost_In_The_Music.ogg", licence: "CC BY 4.0", lufs: -14.4}
  ],
  edbanger: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg/Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg.mp3", title: "Tinnitus Dance", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg", licence: "CC BY 4.0", lufs: -11.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg.mp3", title: "Dance Robot ACTIVATE", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg", licence: "CC0", lufs: -12.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f0/Nctrnm_-_01_-_Workdaze.ogg/Nctrnm_-_01_-_Workdaze.ogg.mp3", title: "Workdaze", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_01_-_Workdaze.ogg", licence: "CC BY 4.0", lufs: -16.4}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg.mp3", title: "The Berlin Jade", by: "Monkey Warhol", page: "https://commons.wikimedia.org/wiki/File:Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg", licence: "CC BY 4.0", lufs: -10.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/80/Nctrnm_-_01_-_Cactus.ogg/Nctrnm_-_01_-_Cactus.ogg.mp3", title: "Cactus", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_01_-_Cactus.ogg", licence: "CC BY 4.0", lufs: -13.4}
  ]
};
