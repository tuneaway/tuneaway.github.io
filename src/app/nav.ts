/* Aiguillage entre écrans (rempli par app.js) : évite les dépendances circulaires. */
import type {Album} from "../core/types";

export type View = "atlas" | "bac" | "deck" | "heart" | "shop" | "comm" | "coll" | "prof";
/** at = commencer à ce morceau (numéro dans l'album) */
export interface PlayOpts { queue?: Album[]; ctx?: unknown; autoplay?: boolean; at?: {i: number; t?: number; /** titre du morceau : retrouvé par son nom si l'ordre des pistes a changé */ n?: string} }

export const NAV = {
  back: "atlas" as string,
  go: (_v: View | string) => {},
  view: (): string => "atlas",
  /** charge le disque sur la platine */
  play: (_al: Album, _o?: PlayOpts) => {},
  /** la musique part à l'instant, l'écran ne change pas encore (le disque sort du bac) ; puis go("deck") */
  start: (_al: Album, _o?: PlayOpts) => {},
  /** fait entendre le disque sans changer d'écran (extraits Apple ; la vidéo, elle, doit rester visible) */
  listen: (_al: Album, _o?: PlayOpts) => {},
  /** éditions et prix du vinyle */
  shop: (_al?: Album | null) => {},
  /** ouvre une scène dans l'Atlas */
  scene: (_id: string, _o?: {dec?: number | null}) => {},
  /** la page d'un artiste ; shop = ses albums ouvrent leur fiche vinyle */
  artist: (_n: string, _o?: {dz?: number; am?: number; shop?: boolean}) => {},
  /** remplit le bac avec une scène */
  bac: (_id: string, _dec?: number | null) => {},
  /** redessine les écrans qui dépendent de la collection */
  refresh: () => {}
};
