/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  pionniers: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Himalayan_Atmosphere_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100204%29.oga/Himalayan_Atmosphere_%28MacLeod%2C_Kevin%29_%28ISRC_USUAN1100204%29.oga.mp3", title: "Himalayan Atmosphere", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Himalayan_Atmosphere_(MacLeod,_Kevin)_(ISRC_USUAN1100204).oga", licence: "CC BY 3.0 us", lufs: -22.6}
  ],
  synthes: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b9/Airglow_-_04_-_Blueshift.ogg/Airglow_-_04_-_Blueshift.ogg.mp3", title: "Blueshift", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_04_-_Blueshift.ogg", licence: "CC BY 4.0", lufs: -12.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/Airglow_-_01_-_Memory_Bank.ogg/Airglow_-_01_-_Memory_Bank.ogg.mp3", title: "Memory Bank", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_01_-_Memory_Bank.ogg", licence: "CC BY 4.0", lufs: -14.5}
  ],
  house: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg/Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg.mp3", title: "The Berlin Jade", by: "Monkey Warhol", page: "https://commons.wikimedia.org/wiki/File:Monkey_Warhol_-_01_-_The_Berlin_Jade.ogg", licence: "CC BY 4.0", lufs: -10.6}
  ],
  rave: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg/Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg.mp3", title: "Passion Unlimited", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Passion_Unlimited_Beat_to_the_Feeling_94_Version.ogg", licence: "CC BY 3.0", lufs: -9.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/House_Music_Demo.ogg/House_Music_Demo.ogg.mp3", title: "House Music Demo", by: "Wickethewok", page: "https://commons.wikimedia.org/wiki/File:House_Music_Demo.ogg", licence: "CC BY-SA 3.0", lufs: -15.7}
  ],
  stades: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ad/Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg/Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg.mp3", title: "High Technologic Beat Explosion", by: "Loyalty Freak Music", page: "https://commons.wikimedia.org/wiki/File:Loyalty_Freak_Music_-_02_-_High_Technologic_Beat_Explosion.ogg", licence: "CC0", lufs: -20.1}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/14/Nolan_%C4%8Capek_-_Radiant_Gift.ogg/Nolan_%C4%8Capek_-_Radiant_Gift.ogg.mp3", title: "Radiant Gift", by: "Nolan Čapek", page: "https://commons.wikimedia.org/wiki/File:Nolan_%C4%8Capek_-_Radiant_Gift.ogg", licence: "CC0", lufs: -8.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Nctrnm_-_Cutting_It.ogg/Nctrnm_-_Cutting_It.ogg.mp3", title: "Cutting It", by: "Nctrnm", page: "https://commons.wikimedia.org/wiki/File:Nctrnm_-_Cutting_It.ogg", licence: "CC BY 4.0", lufs: -14.4}
  ]
};
