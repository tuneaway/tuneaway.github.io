/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  kayo: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/07/Kevin_MacLeod_-_Faster_Does_It.ogg/Kevin_MacLeod_-_Faster_Does_It.ogg.mp3", title: "Faster Does It", by: "Kevin MacLeod", page: "https://commons.wikimedia.org/wiki/File:Kevin_MacLeod_-_Faster_Does_It.ogg", licence: "CC BY 3.0", lufs: -11.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5f/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus/MokkaMusic_-_Outlaws_%28Vintage_Surf_Rock%2C_Tarantino_Style%29.opus.mp3", title: "Outlaws", by: "MokkaMusic", page: "https://commons.wikimedia.org/wiki/File:MokkaMusic_-_Outlaws_(Vintage_Surf_Rock,_Tarantino_Style).opus", licence: "CC BY 3.0", lufs: -9.6}
  ],
  idoles: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Pierlo_-_05_-_San_Diego_Cruisin.ogg/Pierlo_-_05_-_San_Diego_Cruisin.ogg.mp3", title: "San Diego Cruisin'", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_05_-_San_Diego_Cruisin.ogg", licence: "CC BY 3.0", lufs: -10.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5c/Pierlo_-_02_-_Profi_70s.ogg/Pierlo_-_02_-_Profi_70s.ogg.mp3", title: "Profi 70s", by: "Pierlo", page: "https://commons.wikimedia.org/wiki/File:Pierlo_-_02_-_Profi_70s.ogg", licence: "CC BY 3.0", lufs: -9.2}
  ],
  naissance: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d1/Airglow_-_06_-_Lisa.ogg/Airglow_-_06_-_Lisa.ogg.mp3", title: "Lisa", by: "Airglow", page: "https://commons.wikimedia.org/wiki/File:Airglow_-_06_-_Lisa.ogg", licence: "CC BY 4.0", lufs: -9.3}
  ],
  million: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8}
  ],
  akiba: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/UltraCat_-_03_-_Unexpected_Little_Happenings.ogg/UltraCat_-_03_-_Unexpected_Little_Happenings.ogg.mp3", title: "Unexpected Little Happenings", by: "UltraCat", page: "https://commons.wikimedia.org/wiki/File:UltraCat_-_03_-_Unexpected_Little_Happenings.ogg", licence: "CC BY 3.0", lufs: -11.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/20/Soft_and_Furious_-_02_-_Beach_Run.ogg/Soft_and_Furious_-_02_-_Beach_Run.ogg.mp3", title: "Beach Run", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_02_-_Beach_Run.ogg", licence: "CC0", lufs: -8}
  ],
  dehors: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c5/Tri-Tachyon_-_02_-_The_Spellbreaker.ogg/Tri-Tachyon_-_02_-_The_Spellbreaker.ogg.mp3", title: "The Spellbreaker", by: "Tri-Tachyon", page: "https://commons.wikimedia.org/wiki/File:Tri-Tachyon_-_02_-_The_Spellbreaker.ogg", licence: "CC BY 4.0", lufs: -7.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b2/Soft_and_Furious_-_01_-_You_Are_Shining.ogg/Soft_and_Furious_-_01_-_You_Are_Shining.ogg.mp3", title: "You Are Shining", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_01_-_You_Are_Shining.ogg", licence: "CC0", lufs: -8.8}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e9/Soft_and_Furious_-_04_-_Next_Time.ogg/Soft_and_Furious_-_04_-_Next_Time.ogg.mp3", title: "Next Time", by: "Soft and Furious", page: "https://commons.wikimedia.org/wiki/File:Soft_and_Furious_-_04_-_Next_Time.ogg", licence: "CC0", lufs: -19.2},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/50/Ian_Alex_Mac_-_08_-_Neon_Koto.ogg/Ian_Alex_Mac_-_08_-_Neon_Koto.ogg.mp3", title: "Neon Koto", by: "Ian Alex Mac", page: "https://commons.wikimedia.org/wiki/File:Ian_Alex_Mac_-_08_-_Neon_Koto.ogg", licence: "CC BY 4.0", lufs: -10.2}
  ]
};
