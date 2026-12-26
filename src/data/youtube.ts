/* =====================================================================
   ALBUMS ÉCOUTABLES EN ENTIER, avec YouTube (demande de Tao, 26/12/2026 : « commence avec UN album »).
   Vidéos choisies À LA MAIN, sur la chaîne officielle de l'artiste ou de sa maison de disques, qui autorisent la lecture sur un autre site.
   Aucune recherche automatique. Un titre sans vidéo reste en extrait Apple Music.
   Ajouter un album : même clé que `akey` (artiste|titre, sans espaces ni accents), puis « titre du morceau » : « numéro de la vidéo ».
   ===================================================================== */
import {ukey} from "../core/util";

/** l'écoute entière n'existe que dans la version d'essai (/next/) et sur l'ordinateur, tant que Tao ne l'a pas validée pour le site principal (26/12) */
export const fullOn = (loc: {pathname: string; hostname: string} | null = typeof location === "undefined" ? null : location) => !!loc && (/\/next\//.test(loc.pathname) || /^(localhost|127\.0\.0\.1)$/.test(loc.hostname));

export interface FullAlbum { a: string; t: string; y: number; sc?: string; v: Record<string, string> }
export const FULL_ALBUMS: FullAlbum[] = [
  /* liste officielle « Getz/Gilberto » (chaîne vérifiée Stan Getz, Universal Music / Verve), relevée le 26/12/2026 */
  {a: "Stan Getz & João Gilberto", t: "Getz/Gilberto", y: 1964, sc: "bossa", v: {
    "The Girl from Ipanema": "N-TKOh0zsvU", "Doralice": "hU3IUUIZxEg", "Para Machuchar Meu Coração": "ezAn-HMakEs", "Desafinado": "fE4Ks8Aj934", "Corcovado": "QofIVxTtHYA",
    "Só Danço Samba": "YJMEu1oxLjA", "O Grande Amor": "ZXtRvSAQikc", "Vivo Sonhando": "Z_z2kZzjBQY"}}
];
const bare = (s: unknown) => ukey(String(s || "").replace(/\s*[([].*?[)\]]/g, "").replace(/\s+-\s+.*(remaster|version).*$/i, ""));
const key = (a: unknown, t: unknown) => ukey(a) + "|" + bare(t);
const MAP = new Map(FULL_ALBUMS.map(x => [key(x.a, x.t), new Map(Object.entries(x.v).map(([t, id]) => [bare(t), id]))]));

/** ce disque a-t-il des vidéos ? */
export const hasFull = (al: {a?: unknown; t?: unknown} | null | undefined) => fullOn() && !!al && MAP.has(key(al.a, al.t));
/** la vidéo d'un morceau (null : pas de vidéo, on reste sur l'extrait) */
export const videoOf = (al: {a?: unknown; t?: unknown}, title: string): string | null => !fullOn() ? null : MAP.get(key(al.a, al.t))?.get(bare(title)) || null;
