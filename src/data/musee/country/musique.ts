/* écrit par tools/musee/musique.mjs, vérifié sur Wikimedia Commons le 2026-12-28 : ne pas modifier à la main */
import type {Tune} from "../types";
export const MUSIC: Record<string, Tune[]> = {
  bristol: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/55/SallieJohnson%26BillyInTheLowground.ogg/SallieJohnson%26BillyInTheLowground.ogg.mp3", title: "Sallie Johnson / Billy in the Low Ground", by: "Eck Robertson", year: 1922, page: "https://commons.wikimedia.org/wiki/File:SallieJohnson%26BillyInTheLowground.ogg", licence: "Public domain", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/WhenTheWorksAllDoneThisFall%28Carl_T._Sprague%29.ogg/WhenTheWorksAllDoneThisFall%28Carl_T._Sprague%29.ogg.mp3", title: "When the Work's All Done This Fall", by: "Carl T. Sprague", year: 1925, page: "https://commons.wikimedia.org/wiki/File:WhenTheWorksAllDoneThisFall(Carl_T._Sprague).ogg", licence: "Public domain", lufs: -18.2}
  ],
  cowboys: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/46/Lucas_Gonze_-_01_-_Death_Valley_Waltz.ogg/Lucas_Gonze_-_01_-_Death_Valley_Waltz.ogg.mp3", title: "Death Valley Waltz", by: "Lucas Gonze", page: "https://commons.wikimedia.org/wiki/File:Lucas_Gonze_-_01_-_Death_Valley_Waltz.ogg", licence: "CC0", lufs: -18.3},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/ab/Rp_cherokeeshuffle_vbr.ogg/Rp_cherokeeshuffle_vbr.ogg.mp3", title: "Cherokee Shuffle", by: "The Rogue Bluegrass Band", page: "https://commons.wikimedia.org/wiki/File:Rp_cherokeeshuffle_vbr.ogg", licence: "Public domain", lufs: -13.7}
  ],
  honkytonk: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/Rockabilly_labo_%28exploration%29-en_wav.wav/Rockabilly_labo_%28exploration%29-en_wav.wav.mp3", title: "Rockabilly labo", by: "Claude Reid", page: "https://commons.wikimedia.org/wiki/File:Rockabilly_labo_(exploration)-en_wav.wav", licence: "CC BY-SA 4.0", lufs: -14.8},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5e/Mahogany_Marie_-_Kick_Back.ogg/Mahogany_Marie_-_Kick_Back.ogg.mp3", title: "Kick Back", by: "Mahogany Marie", page: "https://commons.wikimedia.org/wiki/File:Mahogany_Marie_-_Kick_Back.ogg", licence: "CC BY 4.0", lufs: -20}
  ],
  nashville: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5e/Mahogany_Marie_-_Kick_Back.ogg/Mahogany_Marie_-_Kick_Back.ogg.mp3", title: "Kick Back", by: "Mahogany Marie", page: "https://commons.wikimedia.org/wiki/File:Mahogany_Marie_-_Kick_Back.ogg", licence: "CC BY 4.0", lufs: -20},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Bryan_Mathys_-_02_-_Hard_Miles.ogg/Bryan_Mathys_-_02_-_Hard_Miles.ogg.mp3", title: "Hard Miles", by: "Bryan Mathys", page: "https://commons.wikimedia.org/wiki/File:Bryan_Mathys_-_02_-_Hard_Miles.ogg", licence: "CC BY 4.0", lufs: -15.2}
  ],
  outlaws: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/50/Papa_B_Blu_-_01_-_Backwards_Country_Song.ogg/Papa_B_Blu_-_01_-_Backwards_Country_Song.ogg.mp3", title: "Backwards Country Song", by: "Papa B Blu", page: "https://commons.wikimedia.org/wiki/File:Papa_B_Blu_-_01_-_Backwards_Country_Song.ogg", licence: "CC BY 4.0", lufs: -11.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5e/Mahogany_Marie_-_Kick_Back.ogg/Mahogany_Marie_-_Kick_Back.ogg.mp3", title: "Kick Back", by: "Mahogany Marie", page: "https://commons.wikimedia.org/wiki/File:Mahogany_Marie_-_Kick_Back.ogg", licence: "CC BY 4.0", lufs: -20}
  ],
  stades: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bf/Bryan_Mathys_-_01_-_Daydreaming_of_The_South.ogg/Bryan_Mathys_-_01_-_Daydreaming_of_The_South.ogg.mp3", title: "Daydreaming of The South", by: "Bryan Mathys", page: "https://commons.wikimedia.org/wiki/File:Bryan_Mathys_-_01_-_Daydreaming_of_The_South.ogg", licence: "CC BY 4.0", lufs: -8.7},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Bryan_Mathys_-_02_-_Hard_Miles.ogg/Bryan_Mathys_-_02_-_Hard_Miles.ogg.mp3", title: "Hard Miles", by: "Bryan Mathys", page: "https://commons.wikimedia.org/wiki/File:Bryan_Mathys_-_02_-_Hard_Miles.ogg", licence: "CC BY 4.0", lufs: -15.2}
  ],
  aujourdhui: [
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/af/Papa_B_Blu_-_10_-_Lost_on_the_Mountain.ogg/Papa_B_Blu_-_10_-_Lost_on_the_Mountain.ogg.mp3", title: "Lost on the Mountain", by: "Papa B Blu", page: "https://commons.wikimedia.org/wiki/File:Papa_B_Blu_-_10_-_Lost_on_the_Mountain.ogg", licence: "CC BY 4.0", lufs: -12.5},
    {src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Salt_Creek_vbr.ogg/Salt_Creek_vbr.ogg.mp3", title: "Salt Creek", by: "The Rogue Bluegrass Band", page: "https://commons.wikimedia.org/wiki/File:Salt_Creek_vbr.ogg", licence: "Public domain", lufs: -10.6}
  ]
};
