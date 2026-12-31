# Tuneaway VF : la direction visuelle

Tout l'habillage a été reconstruit de zéro le 29/12/2026. Les fonctions, les données et les sept onglets n'ont pas bougé.
Ce document dit comment l'appli se dessine, pour que chaque ajout reste dans la même pièce.

## L'idée : « La lumière du disque »

Une pièce d'écoute la nuit. La seule lampe, c'est le disque.

- Le fond est noir. La pochette qui compte à cet instant (devant dans le bac, posée sur la platine, avis sous les yeux) éclaire doucement la pièce de sa propre couleur.
- Les surfaces (cartes, réglages, boutons) sont **pleines** et portent un peu de la couleur du disque (30/12, retour de Tao : « tout est blanc / transparent, tout se ressemble »). Rien n'est gris neutre quand un disque éclaire.
- L'accent (orange, ou la couleur choisie dans les Réglages) ne sert qu'à deux choses : **l'action principale** et **ce qui est allumé**. Jamais pour décorer.
- Le verre ne sert qu'à **ce qui flotte** : barre d'onglets, mini-lecteur, boutons posés sur une image, petits menus, messages. Le contenu et les boutons d'action, eux, ne sont **jamais** en verre : l'action principale est une pilule orange pleine, avec du relief (`--raise-cop`).

## Les fichiers

| Fichier | Rôle |
|---|---|
| `src/design/tokens.css` | toutes les valeurs : couleurs, verre, ombres, rayons, tailles, courbes de mouvement |
| `src/design/style.css` | les composants partagés (boutons, choix, champs, listes, pochettes, états vides) |
| `src/design/shell.css` | la coque : barre flottante, mini-lecteur, fiches, messages, pleins écrans |
| `src/app/aura.ts` | la lumière du disque (`showLight`, `lamp` pour une fiche ou un plein écran, `paintLight` pour une image à partager) |
| `src/app/dock.ts` | la barre flottante : elle se resserre quand on descend, se rouvre quand on remonte, et se parcourt au doigt |
| `src/app/lens.ts` | la lentille qui glisse d'un choix à l'autre (`.seg`) |
| `src/shared/fit.ts` | un libellé trop long se resserre au lieu d'être coupé |
| `src/shared/typo.ts` | ni « : » ni « ? » seul en début de ligne, « veux-tu » jamais coupé en deux |
| `src/shared/poster.ts` | les images à partager |
| `src/features/*/*.css` | chaque écran, avec les seules valeurs de `tokens.css` |

## Matière

- **Trois surfaces pleines** : `--fill-1` (carte, ligne), `--fill-2` (bouton, champ), `--fill-3` (ce qui est choisi, la lentille). `aura.ts` (`surfaces`, `dress`) les teinte avec la couleur du disque en gardant leur contraste (testé). Un bouton qu'on peut enfoncer a son relief : `--raise`.
- **Verre** : `--glass`, `--glass-2`, `--glass-3` + `--blur-1/2/3`. Un liseré lumineux en haut (`inset 0 .5px 0`), un trait à peine visible autour. Jamais un verre clair posé sur un autre verre clair.
- **Le verre réagit** : la barre regarde ce qui passe dessous (`feel()` dans `dock.ts`). Du sombre : elle reste claire et prend la couleur. Une pochette claire ou un bouton plein : elle s'assombrit (`--dim`, 0 à 1), et ses noms restent lisibles. Recette : flou, puis couleur poussée (`saturate`), puis lumière baissée (`brightness`), dans cet ordre.
- **Verre posé sur une pochette** (note, bouton lecture) : `--glass-pic` + `--blur-pic`, plus sombre que les autres.
- **Verre et performances** : au plus trois surfaces floutées à l'écran. Rien ne flotte au-dessus d'un flou qui bouge. Une grande fiche (`.tall`, `.find`) est pleine, pas floutée.
- **Le bord** : en haut de l'écran, le contenu s'efface sous l'heure (`#edge`) au lieu d'être coupé par un trait.
- **Boîtes** : une boîte = quelque chose qui se touche, ou un groupe de réglages. Jamais une boîte dans une boîte, jamais une boîte pour ranger du texte.
- **Rayons** : pochette 10, champ et petite carte 18, panneau 26, fiche 38, bouton en pilule. Les pochettes du bac sont presque carrées (5) : ce sont des objets.

## Lettres

Une seule famille, **Mona Sans** (hébergée avec l'appli) : elle change de largeur, pas seulement de graisse.

- Très grand titre : large (112 %), serré (−0,058 em), interligne 0,96. Année, Musée, Mes goûts.
- Titre d'écran et de fiche : 28 à 36 px, à peine élargi (106 %), −0,04 em.
- Titre de section : 18 px, 720. Texte : 16 px. Détail : 13,5 px en blanc à 66 %.
- Libellé étroit (onglets, boutons trop longs) : la police se resserre (76 à 86 %) avant toute coupe.
- Un bouton n'a **jamais** de texte gris : un choix pas encore sélectionné est en `--ink-soft` (86 %), c'est la lentille qui montre le choisi. Le blanc à 66 % est réservé aux petites lignes d'info.
- `--ink-3` (40 %) n'est **jamais** du texte à lire. Pas de petites capitales espacées, pas de numéro décoratif, pas de point médian en cascade.

## Mouvement

- Une touche s'enfonce tout de suite (`scale(.97)`, 140 ms). Un changement d'état dure moins de 300 ms. Une fiche monte en 460 ms avec `--ease-drawer`.
- Ce qui glisse sous le doigt utilise un ressort (`--spring`, `--spring-2`, calculés par `tools/design/ressorts.mjs`).
- On n'anime que la position, la taille et l'opacité (`transform`, `opacity`). Jamais `transition: all`, jamais depuis `scale(0)`, jamais d'effet de survol sur un écran tactile.
- La platine garde ses propres temps (`--arm-swing`, `--cue-drop`, `--disc-flip`), partagés avec le moteur de lecture : testé.

## Composants à réutiliser

- `.big` (54 px, une action par écran en `.cop`), `.pill`, `.tog`, `.ib` / `.rb` (ronds), `.lnk` (texte souligné).
- `.seg` (et les décennies de l'Atlas) : choix côte à côte, avec la lentille. Trop large, la rangée défile et s'éteint au bord (`.roll`, posé par `lens.ts`) : jamais un mot coupé net. `.dchip` : filtres, **le choisi est blanc**, pas orange.
- `.lrow`, `.srow`, `.gs-row` : lignes. `.acard` + `.cov` : disque. `.es` : état vide (une icône fine, un titre, une phrase, une action).
- Un bouton posé sur une liste qui défile (`.bac-pick-go`, `.imp-go`) a un fondu derrière lui. Un champ de recherche collé en haut (`.stick`) aussi.
- **La fiche d'un genre** (30/12) : en-tête court (petite photo, nom, lieu et dates), puis TOUT DE SUITE « Sortir un disque » (orange) et « Remplir le bac », puis les disques en deux colonnes avec leur bouton lecture. L'histoire, la photo entière et les genres voisins viennent après. Règle testée par un robot : au moins deux pochettes entières et les deux gestes visibles sans faire défiler (`genre-disques`).
- Une fiche qui s'ouvre sur une photo (artiste) : la photo va jusqu'au bord de la fiche, sans bande au-dessus.
- **Le Musée** (31/12) : on entre dans un couloir où les 50 grands parcours sont accrochés, en vraies images d'archive. Celle du fond est de face sous sa lampe, avec son nom et le seul bouton plein de l'écran ; les autres filent sur les murs, leur châssis porte la couleur du courant, le sol les reflète. Jamais de tranches de couleur à plat (refusées par Tao). La galerie reste basse (un quart de l'écran) : dessous, les 50 noms de A à Z, en pastilles, tous visibles en un geste. Elle sert à flâner, les noms servent à choisir. Trois rangements (Époque, Courant, Région) juste au-dessus des salles.
- `lamp(boîte, écran)` éclaire un plein écran ou une fiche avec une pochette.

## Règles qui ne se discutent pas

1. **Rien par-dessus la vidéo YouTube.** Avec une vidéo, l'écran Platine s'arrête au bord de la barre et de l'heure (`#v-deck.hasvideo`).
2. **Le globe ne change jamais** (`src/features/atlas/globe.ts`).
3. Les platines, les disques et les logos ont été choisis par Tao : ce sont des contenus, pas de l'habillage.
4. Texte coloré sur noir : `--copt` ou `--cop2`, jamais `--cop`. Texte sur l'accent : `--on-cop`.
5. Toute zone à toucher fait au moins 44 px, même si on la voit plus petite (`::after`).
6. Champs de saisie à 16 px au moins (sinon l'iPhone zoome).
7. Titre et contenu suffisent : pas de phrase qui explique l'interface.

## Pour tout le monde

- Mouvement réduit, transparence réduite et contraste renforcé sont pris en compte dans `tokens.css`, `style.css` et `shell.css`.
- Trois tailles de texte, six langues, de 320 px à l'ordinateur. Au-delà de 1080 px, le contenu tient dans une colonne de 1000 px.

## Vérifier

- `node tools/audit/ecrans.mjs <dossier du site> <dossier des photos>` : les écrans en six langues et trois tailles (texte coupé, hors écran, trop petit).
- `node tools/audit/fiches.mjs …` : la même chose pour les fiches.
- `node tools/audit/parcours.mjs …` : des robots qui touchent l'appli comme une personne.

- **La page d'un artiste** (30/12) : même construction que la fiche d'un genre. Photo en bandeau (un tiers d'écran au plus), les deux gestes, l'étagère des albums, puis les titres. La biographie vient en dernier, repliée.

- **Une pochette posée au-dessus d'un titre** : le bloc du titre est en `position:relative`, sinon l'ombre de la pochette passe devant et le grise.
- **Avion** (30/12) : la carte d'abord, les pochettes posées sur leur ville avec leur année ; puis une ligne par escale. Pas d'explication : on voit le voyage.
- **La page d'un vinyle** (Shop, 30/12) : pochette avec ▶ et titre côte à côte, puis le prix, le plus grand mot de l'écran, et le seul bouton orange. Les trois sortes sont des disques qui sortent de leur pochette (étiquette or = original, crème = réédition, disque de couleur = collector). Les enseignes sont deux par ligne, un mot chacune. En attendant, des formes, jamais « … ». Aucun nom de service technique dans les messages d'attente.

## Le Mélangeur (31/12)
Deux disques de couleur qui se chevauchent, et une seule idée à comprendre : mélanger deux musiques, c'est mélanger deux couleurs. La partie commune a la couleur moyenne et les sillons des deux. Pendant qu'on choisit, les disques s'écartent ; ils se rejoignent quand c'est décidé, et la musique part. Les roues sont celles d'un réveil : le choix en grand au milieu, les voisins qui s'effacent.

## Remonter le temps (31/12)
L'année est le plus grand mot de l'écran, posée sur la planète. Les pochettes sont rondes comme des disques, posées sur leur pays ; trop serrées, elles deviennent un point. Celle qu'on entend est cerclée à la couleur de l'appli. La règle est sous le pouce : un trait par année, un grand trait par décennie.

## Le bas de l'Atlas (31/12)
Une seule barre de verre à trois mots pour voyager (Ailleurs, Avion, Remonter le temps). Les deux lieux à visiter, Musée et Défi, sont dans les coins que la planète laisse vides. Plus de rangée de ronds identiques. Quand un genre est visé, sa carte prend la place des deux coins.

## Sorties (30/12, en grand dans le Shop depuis le 31/12)
« À la une » : les derniers disques en très grand, la date dite comme on la dit (« Hier », « Vendredi », « Dans 5 jours »), la sorte à côté (Réédition, Remaster). Puis ce qui arrive, plus petit. Puis l'agenda : la date en gros à gauche, le disque à droite, un mois par titre. Le nouveau depuis la dernière visite porte un point de la couleur de l'appli.

## Mes vinyles (31/12)
Un vrai rayon de disquaire vu de trois quarts : la pochette du milieu est de face, le vinyle en dépasse ; les autres montrent leur tranche (la couleur de la pochette, l'artiste et le titre) et leur épaisseur. Rien n'est animé tout seul : c'est le doigt qui fait pivoter les disques. Dessous, une ligne : le disque, son édition, son prix.

## Passeport et pays (30/12)
- **Un objet, pas un tableau de bord** : le livret a un cuir (couleur de l'appli, foncée), un papier (dessiné par l'appli : dégradé irisé et guilloches), une encre qui manque par endroits. Les seules surfaces claires de l'appli : elles restent petites et ne servent qu'au passeport.
- Un timbre-poste par pays (31/12) : bord dentelé, silhouette du pays, deux ou trois couleurs de son drapeau, un motif de fond, et un emblème pour les pays les plus visités. Le nom et le genre d'entrée sont dans la marge blanche, toujours lisibles ; le jour est sur le cachet de la poste. Collés un peu de travers, jamais plus de 6°. Un nouveau timbre se pose d'un coup sec (0,3 s), jamais avec « mouvement réduit ».
- La semaine se lit en pochettes empilées, un succès en anneau qui se remplit : le chiffre est à côté, jamais seul.
- La page d'un pays commence par ce qu'on peut écouter ; pas de grande image.

## Le Profil : un disque à son nom (30/12)
- La photo est l'étiquette d'un vinyle, les sillons allumés disent où on en est : la progression se voit avant de se lire. Une seule jauge, jamais une barre en plus.
- Un seul grand titre, le pseudo ; ni « Profil », ni « Bonjour ». Les chiffres sont portés par des images (pochettes en éventail, dernière note, visages), jamais seuls dans une case.
- Une porte ne tient que sur une ligne ; au doigt, tout le carré répond.

## Les bilans : « Mes goûts » et « Ton année » (30/12)
- Une page = un objet, le plus grand possible : un disque qui sort de sa pochette, une page de passeport, une ville de pochettes. Jamais une barre de graphique : une décennie est haute parce que ses disques sont empilés.
- L'objet au milieu cède la place, jamais le titre ni les boutons : rien n'est coupé, de 320 × 568 à l'ordinateur.
- Ce qui tourne ou s'allume est ce qu'on entend, une seule chose à la fois. Le nom, la source et le bouton pause sont toujours au même endroit.
- Tes mots prennent toute la page, sans décor autour. Un zéro n'est pas écrit, un « 1 pays » non plus.
