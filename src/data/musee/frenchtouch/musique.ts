/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  disco: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Kevin_MacLeod_-_04_-_Presenterator.ogg/Kevin_MacLeod_-_04_-_Presenterator.ogg.mp3", title: "Presenterator", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_04_-_Presenterator.ogg", licence: "CC BY 3.0", lufs: -11.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg/Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg.mp3", title: "Roller Fever", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_01_-_Roller_Fever.ogg", licence: "CC0", lufs: -12.8}
  ],
  usa: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7}
  ],
  rave: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg.mp3", title: "Passion Unlimited", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg", licence: "CC BY 3.0", lufs: -9.8}
  ],
  filtre: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/Dream_french_house_track.ogg/Dream_french_house_track.ogg.mp3", title: "Dream French House", by: "Anatoliy6463", page: "https://commons.wikimedia.org/wiki/File:Dream_french_house_track.ogg", licence: "CC BY-SA 4.0", lufs: -25.9}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/UltraCat_-_01_-_Disco_High.ogg/UltraCat_-_01_-_Disco_High.ogg.mp3", title: "Disco High", by: "UltraCat", page: "https://commons.wikimedia.org/wiki/File:UltraCat_-_01_-_Disco_High.ogg", licence: "CC BY 3.0", lufs: -14.3}
  ],
  edbanger: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg/Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg.mp3", title: "Tinnitus Dance", by: "Dancefloor is Lava", page: "https://commons.wikimedia.org/wiki/File:Dancefloor_is_Lava_-_03_-_Tinnitus_Dance.ogg", licence: "CC BY 4.0", lufs: -11.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6e/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg/Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg.mp3", title: "Dance Robot Activate", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_Dance_Robot_ACTIVATE.ogg", licence: "CC0", lufs: -12.5}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7}
  ]
};
