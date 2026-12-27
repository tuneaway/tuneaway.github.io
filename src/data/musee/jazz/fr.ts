import type {RoomText} from "../types";
const t: RoomText = {
  name: "Jazz", title: "De Congo Square au bebop",
  eras: {origines: "Les origines", swing: "Le swing", bebop: "Le bebop"},
  works: {
    congo: {
      place: "La Nouvelle-Orléans", title: "Congo Square, le dimanche où tout a commencé", line: "Une place, un dimanche, des tambours.", event: "Les dimanches de Congo Square",
      story: "Imagine un dimanche au début du XIXe siècle. En 1817, la ville n'autorise plus les personnes réduites en esclavage à se réunir que sur une seule place : Congo Square. On y vend, on y danse, on y joue du tambour et du violon. Des rythmes venus d'Afrique y survivent. Le jazz s'en souviendra.",
      back: "Regarde la date : 1886. Kemble a dessiné cette danse une quarantaine d'années après la scène qu'il raconte. C'est une image imaginée, pas un reportage. La place, elle, existe toujours : elle fait partie du parc Louis-Armstrong."
    },
    bolden: {
      place: "La Nouvelle-Orléans", title: "Buddy Bolden, le roi sans disque", line: "On l'entendait de loin. On ne l'entendra plus.",
      story: "Vers 1900, un cornettiste au son immense fait danser La Nouvelle-Orléans. On l'appelle « King » Bolden. Il joue le ragtime à sa façon, plus libre, en improvisant, et les plus jeunes l'écoutent de près. Cette photo abîmée est l'une des rares traces de son orchestre.",
      back: "Son tromboniste racontait qu'ils avaient enregistré un cylindre. Personne ne l'a jamais retrouvé. En 1907, Bolden est interné ; il le restera jusqu'à sa mort, en 1931. Sa musique ne nous est parvenue que par les souvenirs des autres."
    },
    disque: {
      place: "New York", title: "Le premier disque de jazz", line: "Le jazz entre dans les salons, par une porte dérobée.", event: "Le premier disque de jazz",
      story: "26 février 1917, New York. Cinq musiciens blancs venus de La Nouvelle-Orléans enregistrent « Livery Stable Blues ». Ce sera le premier disque de jazz jamais sorti. Une musique née avant tout chez les musiciens noirs entre dans les salons par un groupe qui n'en raconte qu'une partie.",
      back: "Tends l'oreille : c'est une basse-cour ! La clarinette fait le coq, le cornet imite le cheval, le trombone la vache. En mai 1917, une publicité présente le groupe comme « une fanfare devenue folle »."
    },
    bateau: {
      place: "Sur le Mississippi", title: "L'école flottante", line: "Un bateau, une piste de danse, un élève de génie.",
      story: "Sur le bateau à vapeur Sidney, on danse pendant que le Mississippi défile. Le chef, Fate Marable, engage un jeune cornettiste et lui fait travailler la lecture des partitions. Louis Armstrong dira que c'était comme aller à l'université. En 1922, King Oliver l'appelle à Chicago. Le jazz remonte vers le nord.",
      spots: {
        dodds: "Baby Dodds, à la batterie. Quelques années plus tard, il retrouvera Armstrong chez King Oliver, à Chicago.",
        armstrong: "Louis Armstrong, au cornet. En avril 1923, il grave ses premiers disques avec King Oliver, dans l'Indiana.",
        marable: "Fate Marable, au piano. Il voulait que tous ses musiciens sachent lire la musique à vue."
      }
    },
    savoy: {
      place: "Harlem, New York", title: "Le soir où Harlem a battu le roi du swing", line: "Deux orchestres, une piste, un seul vainqueur.", event: "Le duel du Savoy",
      story: "Au Savoy, la piste est longue comme un pâté de maisons. Noirs et Blancs y dansent ensemble, chose rare dans l'Amérique de 1937. Benny Goodman, grande vedette du swing, vient y défier l'orchestre maison, celui du batteur Chick Webb. À la fin, un vainqueur est proclamé : Chick Webb.",
      back: "Dans un coin de la piste, le « Cats' Corner », seuls les meilleurs danseurs osaient se lancer. C'est ici que le lindy hop est devenu célèbre. À Harlem, on surnommait le Savoy « la Piste »."
    },
    minton: {
      place: "Harlem, New York", title: "Minton's, le laboratoire de la nuit", line: "On ferme les cahiers, on ouvre les oreilles.",
      story: "La nuit, des musiciens se retrouvent chez Minton's pour jouer entre eux. Le patron, Henry Minton, est proche du syndicat : ici, pas d'amende pour ces séances libres, interdites ailleurs. Vers 1941, Thelonious Monk, Kenny Clarke, Dizzy Gillespie et leurs amis y inventent une musique plus rapide et plus surprenante : le bebop.",
      spots: {
        monk: "Thelonious Monk, le pianiste de l'orchestre maison au début des années 1940.",
        mcghee: "Howard McGhee, trompettiste de la nouvelle génération.",
        eldridge: "Roy Eldridge, vedette de la trompette à l'époque du swing : la génération d'avant.",
        hill: "Teddy Hill, ancien chef d'orchestre. Il dirige le club depuis la fin de 1940 et a réuni l'orchestre maison."
      }
    },
    parker: {
      place: "New York", title: "Charlie Parker, plus vite que la danse", line: "Une musique qu'on ne danse plus : on l'écoute.", event: "« Ko-Ko », de Charlie Parker",
      story: "26 novembre 1945. Charlie Parker enregistre « Ko-Ko » à une vitesse folle. Le jeune Miles Davis, présent ce jour-là, avouera qu'il ne se sentait pas prêt pour ce tempo. Le bebop se joue en petit groupe et ne cherche plus d'abord à faire danser : il demande qu'on l'écoute.",
      back: "Pourquoi cette musique a-t-elle semblé surgir de nulle part ? D'août 1942 à 1944, le syndicat des musiciens fait la grève des enregistrements. Le bebop a grandi la nuit, dans les clubs, presque sans laisser de disques."
    }
  },
  quiz: {
    ville: {ask: "Pourquoi La Nouvelle-Orléans a-t-elle joué un rôle unique dans la naissance du jazz ?",
      options: ["Des rythmes d'Afrique y sont restés vivants, joués en public le dimanche", "On y trouvait les premiers studios d'enregistrement", "La ville y a ouvert une école de jazz en 1817"],
      why: "À Congo Square, les tambours ne se sont pas tus. Près d'un siècle plus tard, Buddy Bolden improvise dans la même ville."},
    imaginee: {ask: "Laquelle de ces images n'a pas été faite sur le moment ?", why: "La danse de Congo Square a été dessinée en 1886, une quarantaine d'années après la scène. Les trois autres sont des photos d'époque."},
    ordre: {ask: "Remets ces moments dans l'ordre.", why: "D'une place à un disque, d'une piste de danse à une musique qu'on écoute : le jazz a changé de lieu, puis de public."},
    ecole: {ask: "Qu'a travaillé le jeune Louis Armstrong sur ce bateau ?",
      options: ["La lecture des partitions", "La clarinette", "L'enregistrement des disques"],
      why: "Fate Marable voulait des musiciens qui lisent la musique. Armstrong comparait ces années à l'université."},
    greve: {ask: "Pourquoi le bebop a-t-il semblé surgir de nulle part ?",
      options: ["Une grève des enregistrements : presque aucun disque ne l'avait annoncé", "Ses musiciens refusaient de jouer en public", "Il a été inventé en un soir au Savoy"],
      why: "De 1942 à 1944, les musiciens n'enregistraient presque plus. Le bebop grandissait dans les clubs, loin des micros."},
    bolden: {ask: "Tu veux entendre jouer Buddy Bolden. Que vas-tu trouver ?",
      options: ["Rien : aucun enregistrement n'a été retrouvé", "Un disque gravé à New York en 1917", "Un cylindre conservé dans un musée"],
      why: "Un cylindre aurait existé, mais il a disparu. De Bolden, il reste une photo et des souvenirs."},
    trompeur: {ask: "Le premier disque de jazz sort en 1917. Qu'est-ce qu'il ne dit pas ?",
      options: ["Que cette musique est née avant tout chez des musiciens noirs", "Que le groupe venait de La Nouvelle-Orléans", "Que les instruments imitent des animaux"],
      why: "Le premier disque n'est pas le premier jazz. À La Nouvelle-Orléans, Bolden jouait déjà vers 1900, sans qu'on puisse l'entendre aujourd'hui."},
    piste: {ask: "Qu'avait de rare cette piste de danse, dans l'Amérique des années 1930 ?",
      options: ["Noirs et Blancs y dansaient ensemble", "On n'y jouait que des disques", "Seuls les musiciens pouvaient y entrer"],
      why: "Au Savoy, c'est la danse qui comptait. Et le soir du duel, Harlem a gagné."},
    amende: {ask: "1941 : tu es musicien et tu veux improviser toute la nuit. Pourquoi aller chez Minton's ?",
      options: ["On n'y risque pas l'amende du syndicat", "On y enregistre un disque chaque soir", "C'est la plus grande piste de danse de Harlem"],
      why: "Henry Minton était proche du syndicat. À l'abri des amendes, les musiciens pouvaient tout essayer."}
  }
};
export default t;
