/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  bronx: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/70/Fork_and_Spoon_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100226%29.oga/Fork_and_Spoon_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100226%29.oga.mp3", title: "Fork and Spoon", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Fork_and_Spoon_(MacLeod,_Kevin)_(ISRC_USUAN1100226).oga", licence: "CC BY 3.0 us", lufs: -17.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Kevin_MacLeod_-_Vibe_Ace.ogg/Kevin_MacLeod_-_Vibe_Ace.ogg.mp3", title: "Vibe Ace", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Vibe_Ace.ogg", licence: "CC BY 3.0", lufs: -16.7}
  ],
  disque: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga/Funkorama_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100474%29.oga.mp3", title: "Funkorama", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Funkorama_(MacLeod,_Kevin)_(ISRC_USUAN1100474).oga", licence: "CC BY 3.0 us", lufs: -15.8}
  ],
  agedor: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/26/Kevin_MacLeod_-_AcidJazz.ogg/Kevin_MacLeod_-_AcidJazz.ogg.mp3", title: "AcidJazz", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_AcidJazz.ogg", licence: "CC BY 3.0", lufs: -17.6}
  ],
  cotes: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/18/Offbeatninja_-_The_Hunt_Is_On_%28_Hunter_X_Hunter_Bump_%29.ogg/Offbeatninja_-_The_Hunt_Is_On_%28_Hunter_X_Hunter_Bump_%29.ogg.mp3", title: "The Hunt Is On", by: "Offbeatninja", page: "https://commons.wikimedia.org/wiki/File:Offbeatninja_-_The_Hunt_Is_On_(_Hunter_X_Hunter_Bump_).ogg", licence: "CC BY-SA 3.0", lufs: -12.2}
  ],
  monde: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c2/Purrple_Cat_-_Box_of_Kittens.ogg/Purrple_Cat_-_Box_of_Kittens.ogg.mp3", title: "Box of Kittens", by: "Purrple Cat", page: "https://commons.wikimedia.org/wiki/File:Purrple_Cat_-_Box_of_Kittens.ogg", licence: "CC BY 4.0", lufs: -12.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/15/Purrple_Cat_-_Loading_Screen.ogg/Purrple_Cat_-_Loading_Screen.ogg.mp3", title: "Loading Screen", by: "Purrple Cat", page: "https://commons.wikimedia.org/wiki/File:Purrple_Cat_-_Loading_Screen.ogg", licence: "CC BY 4.0", lufs: -14.5}
  ],
  ecrans: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d7/Soulker_-_Clouds_%28Cloud_Rap_Instrumental%29.opus/Soulker_-_Clouds_%28Cloud_Rap_Instrumental%29.opus.mp3", title: "Clouds", by: "Soulker", page: "https://commons.wikimedia.org/wiki/File:Soulker_-_Clouds_(Cloud_Rap_Instrumental).opus", licence: "CC BY-SA 3.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Soulker_-_Calm_%28Cloud_Rap_Instrumental%29.opus/Soulker_-_Calm_%28Cloud_Rap_Instrumental%29.opus.mp3", title: "Calm", by: "Soulker", page: "https://commons.wikimedia.org/wiki/File:Soulker_-_Calm_(Cloud_Rap_Instrumental).opus", licence: "CC BY-SA 3.0", lufs: -12}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Raspberrymusic_-_Lofi_Hip_Hop_Upbeat.ogg/Raspberrymusic_-_Lofi_Hip_Hop_Upbeat.ogg.mp3", title: "Lofi Hip Hop Upbeat", by: "Raspberrymusic", page: "https://commons.wikimedia.org/wiki/File:Raspberrymusic_-_Lofi_Hip_Hop_Upbeat.ogg", licence: "CC BY 4.0", lufs: -11.4}
  ]
};
