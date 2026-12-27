/* écrit par tools/musee/images.mjs, vérifié sur Wikimedia Commons le 2026-12-27 : ne pas modifier à la main */
import type {Picture} from "../types";
export const PICS = {
  congo: {status: "ok", src: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Dancing_in_Congo_Square_-_Edward_Winsor_Kemble%2C_1886.jpg", w: 960, h: 473,
    page: "https://commons.wikimedia.org/wiki/File:Dancing_in_Congo_Square_-_Edward_Winsor_Kemble,_1886.jpg", author: "Edward Winsor Kemble", date: {"y":1886}, licence: "Public domain"},
  bolden: {status: "ok", src: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Bolden_band.gif", w: 960, h: 649,
    page: "https://commons.wikimedia.org/wiki/File:Bolden_band.gif", author: null, date: {"y":1900,"to":1906,"circa":true}, licence: "Public domain"},
  disque: {status: "ok", src: "https://upload.wikimedia.org/wikipedia/commons/9/90/ODJBcard.JPG", w: 960, h: 590,
    page: "https://commons.wikimedia.org/wiki/File:ODJBcard.JPG", author: null, date: {"y":1918}, licence: "Public domain"},
  bateau: {status: "ok", src: "https://upload.wikimedia.org/wikipedia/commons/1/10/Fate_Marable%27s_New_Orleans_Band_on_the_S._S._Sidney.jpg", w: 960, h: 747,
    page: "https://commons.wikimedia.org/wiki/File:Fate_Marable%27s_New_Orleans_Band_on_the_S._S._Sidney.jpg", author: null, date: {"y":1918,"circa":true}, licence: "Public domain"},
  savoy: {status: "ok", src: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Dancing_at_the_Savoy_Ballroom_1936.jpg", w: 960, h: 753,
    page: "https://commons.wikimedia.org/wiki/File:Dancing_at_the_Savoy_Ballroom_1936.jpg", author: null, date: {"y":1936}, licence: "Public domain"},
  minton: {status: "ok", src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Thelonious_Monk%2C_Howard_McGhee%2C_Roy_Eldridge%2C_and_Teddy_Hill%2C_Minton%27s_Playhouse%2C_New_York%2C_N.Y.%2C_ca._Sept._1947_%28William_P._Gottlieb_06281%29.jpg/960px-Thelonious_Monk%2C_Howard_McGhee%2C_Roy_Eldridge%2C_and_Teddy_Hill%2C_Minton%27s_Playhouse%2C_New_York%2C_N.Y.%2C_ca._Sept._1947_%28William_P._Gottlieb_06281%29.jpg", w: 960, h: 991,
    page: "https://commons.wikimedia.org/wiki/File:Thelonious_Monk,_Howard_McGhee,_Roy_Eldridge,_and_Teddy_Hill,_Minton%27s_Playhouse,_New_York,_N.Y.,_ca._Sept._1947_(William_P._Gottlieb_06281).jpg", author: "William P. Gottlieb", date: {"y":1947,"circa":true}, licence: "Public domain"},
  parker: {status: "ok", src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Charlie_Parker%2C_Tommy_Potter%2C_Miles_Davis%2C_Duke_Jordan%2C_Max_Roach_%28Gottlieb_06851%29.jpg/960px-Charlie_Parker%2C_Tommy_Potter%2C_Miles_Davis%2C_Duke_Jordan%2C_Max_Roach_%28Gottlieb_06851%29.jpg", w: 960, h: 721,
    page: "https://commons.wikimedia.org/wiki/File:Charlie_Parker,_Tommy_Potter,_Miles_Davis,_Duke_Jordan,_Max_Roach_(Gottlieb_06851).jpg", author: "William P. Gottlieb", date: {"y":1947,"circa":true}, licence: "Public domain"}
} satisfies Record<string, Picture>;
