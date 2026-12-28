/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  pionniers: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Himalayan_Atmosphere_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100204%29.oga/Himalayan_Atmosphere_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100204%29.oga.mp3", title: "Himalayan Atmosphere", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Himalayan_Atmosphere_(MacLeod,_Kevin)_(ISRC_USUAN1100204).oga", licence: "CC BY 3.0 us", lufs: -22.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Airglow_-_02_-_Cepheid_Disk.ogg/Airglow_-_02_-_Cepheid_Disk.ogg.mp3", title: "Cepheid Disk", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_02_-_Cepheid_Disk.ogg", licence: "CC BY 4.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dc/Airglow_-_03_-_Electrifying_Landscape.ogg/Airglow_-_03_-_Electrifying_Landscape.ogg.mp3", title: "Electrifying Landscape", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_03_-_Electrifying_Landscape.ogg", licence: "CC BY 4.0", lufs: -11.7}
  ],
  synthes: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Airglow_-_04_-_Blueshift.ogg/Airglow_-_04_-_Blueshift.ogg.mp3", title: "Blueshift", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_04_-_Blueshift.ogg", licence: "CC BY 4.0", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Airglow_-_05_-_Far_Apart.ogg/Airglow_-_05_-_Far_Apart.ogg.mp3", title: "Far Apart", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_05_-_Far_Apart.ogg", licence: "CC BY 4.0", lufs: -15.7}
  ],
  house: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg.mp3", title: "The Berlin Jade", by: "Monkey Warhol", page: "https://commons.wikimedia.org/wiki/File:Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg", licence: "CC BY 4.0", lufs: -10.6},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Lukas_-_Deep.ogg/Lukas_-_Deep.ogg.mp3", title: "Deep", by: "Lukas", page: "https://commons.wikimedia.org/wiki/File:Lukas_-_Deep.ogg", licence: "CC BY 3.0", lufs: -7.9}
  ],
  rave: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg.mp3", title: "Passion Unlimited", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/ba/Stoto_-_Still_Can%27t_Sleep.opus/Stoto_-_Still_Can%27t_Sleep.opus.mp3", title: "Still Can't Sleep", by: "Stoto", page: "https://commons.wikimedia.org/wiki/File:Stoto_-_Still_Can%27t_Sleep.opus", licence: "CC BY 3.0", lufs: -10.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6f/Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg/Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg.mp3", title: "Promo Mix", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_01_-_Promo_Mix_Vocal_Edit_Luv_Dub_Mix.ogg", licence: "CC BY 3.0", lufs: -9.2}
  ],
  stades: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg/Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg.mp3", title: "High Technologic Beat Explosion", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg", licence: "CC0", lufs: -20.1},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c7/Nctrnm_-_Golden.ogg/Nctrnm_-_Golden.ogg.mp3", title: "Golden", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Golden.ogg", licence: "CC BY 4.0", lufs: -11.9},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0e/Nctrnm_-_Vert.ogg/Nctrnm_-_Vert.ogg.mp3", title: "Vert", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Vert.ogg", licence: "CC BY 4.0", lufs: -16}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Nctrnm_-_Cutting_It.ogg/Nctrnm_-_Cutting_It.ogg.mp3", title: "Cutting It", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Cutting_It.ogg", licence: "CC BY 4.0", lufs: -14.4},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg/Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg.mp3", title: "Everybody Dance (All Night Luv Garage Edit)", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_04_-_Everybody_Dance_All_Night_Luv_Garage_Edit_feat_Alexia_Dees.ogg", licence: "CC BY 3.0", lufs: -9.6}
  ]
};
