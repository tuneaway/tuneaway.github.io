import type {RoomText} from "../types";
const t: RoomText = {
  name: "Jazz", title: "Vom Congo Square zum Bebop",
  eras: {origines: "Die Anfänge", swing: "Der Swing", bebop: "Der Bebop"},
  works: {
    congo: {
      place: "New Orleans", title: "Congo Square, der Sonntag, an dem alles begann", line: "Ein Platz, ein Sonntag, Trommeln.", event: "Die Sonntage auf dem Congo Square",
      story: "Stell dir einen Sonntag im frühen 19. Jahrhundert vor. Ab 1817 erlaubt die Stadt versklavten Menschen nur noch an einem Ort, sich zu versammeln: auf dem Congo Square. Dort wird verkauft, getanzt, getrommelt und Geige gespielt. Rhythmen aus Afrika bleiben lebendig. Der Jazz wird sich daran erinnern.",
      back: "Sieh dir das Datum an: 1886. Kemble zeichnete diesen Tanz etwa vierzig Jahre nach der Szene, die er zeigt. Es ist ein erdachtes Bild, keine Reportage. Den Platz gibt es noch: Er gehört zum Louis-Armstrong-Park."
    },
    bolden: {
      place: "New Orleans", title: "Buddy Bolden, der König ohne Platte", line: "Man hörte ihn von Weitem. Nie wieder wird man ihn hören.",
      story: "Um 1900 bringt ein Kornettist mit riesigem Ton New Orleans zum Tanzen. Man nennt ihn „King“ Bolden. Er spielt Ragtime auf seine Art, freier, improvisierend, und die Jüngeren hören genau zu. Dieses beschädigte Foto ist eine der wenigen Spuren seiner Band.",
      back: "Sein Posaunist erzählte, sie hätten eine Walze aufgenommen. Niemand hat sie je gefunden. 1907 kam Bolden in eine Anstalt und blieb dort bis zu seinem Tod 1931. Seine Musik kennen wir nur aus den Erinnerungen anderer."
    },
    disque: {
      place: "New York", title: "Die erste Jazzplatte", line: "Der Jazz kommt ins Wohnzimmer, durch die Hintertür.", event: "Die erste Jazzplatte",
      story: "26. Februar 1917, New York. Fünf weiße Musiker aus New Orleans nehmen „Livery Stable Blues“ auf. Es wird die erste Jazzplatte, die je erschienen ist. Eine Musik, die vor allem unter Schwarzen Musikern entstand, kommt mit einer Band in die Wohnzimmer, die nur einen Teil ihrer Geschichte erzählt.",
      back: "Hör genau hin: Das ist ein Bauernhof! Die Klarinette spielt den Hahn, das Kornett das Pferd, die Posaune die Kuh. Im Mai 1917 stellte eine Anzeige die Band als „verrückt gewordene Blaskapelle“ vor."
    },
    bateau: {
      place: "Auf dem Mississippi", title: "Die schwimmende Schule", line: "Ein Schiff, eine Tanzfläche, ein genialer Schüler.",
      story: "Auf dem Dampfer Sidney wird getanzt, während der Mississippi vorbeizieht. Der Bandleader Fate Marable engagiert einen jungen Kornettisten und lässt ihn das Notenlesen üben. Louis Armstrong wird sagen, es sei wie auf der Universität gewesen. 1922 ruft ihn King Oliver nach Chicago. Der Jazz zieht nach Norden.",
      spots: {
        dodds: "Baby Dodds, am Schlagzeug. Einige Jahre später spielt er mit Armstrong bei King Oliver in Chicago.",
        armstrong: "Louis Armstrong, am Kornett. Im April 1923 macht er mit King Oliver in Indiana seine ersten Platten.",
        marable: "Fate Marable, am Klavier. Er wollte, dass alle seine Musiker vom Blatt spielen können."
      }
    },
    savoy: {
      place: "Harlem, New York", title: "Der Abend, an dem Harlem den König des Swing schlug", line: "Zwei Bands, eine Tanzfläche, ein Sieger.", event: "Das Duell im Savoy",
      story: "Im Savoy ist die Tanzfläche so lang wie ein Häuserblock. Schwarze und Weiße tanzen hier zusammen, eine Seltenheit im Amerika von 1937. Benny Goodman, der große Star des Swing, fordert die Hausband des Schlagzeugers Chick Webb heraus. Am Ende wird ein Sieger ausgerufen: Chick Webb.",
      back: "In einer Ecke der Tanzfläche, der „Cats' Corner“, trauten sich nur die Besten. Hier wurde der Lindy Hop berühmt. In Harlem hieß das Savoy „the Track“, die Rennbahn."
    },
    minton: {
      place: "Harlem, New York", title: "Minton's, das Labor der Nacht", line: "Noten zu, Ohren auf.",
      story: "Nachts treffen sich Musiker im Minton's, um miteinander zu spielen. Der Besitzer Henry Minton steht der Gewerkschaft nahe: Hier gibt es keine Strafen für diese freien Sessions, die anderswo verboten sind. Um 1941 erfinden Thelonious Monk, Kenny Clarke, Dizzy Gillespie und Freunde dort eine schnellere, überraschendere Musik: den Bebop.",
      spots: {
        monk: "Thelonious Monk, Pianist der Hausband Anfang der 1940er-Jahre.",
        mcghee: "Howard McGhee, Trompeter der neuen Generation.",
        eldridge: "Roy Eldridge, Trompetenstar der Swing-Zeit: die Generation davor.",
        hill: "Teddy Hill, früher Bandleader. Er leitete den Club seit Ende 1940 und stellte die Hausband zusammen."
      }
    },
    parker: {
      place: "New York", title: "Charlie Parker, schneller als der Tanz", line: "Eine Musik, zu der man nicht mehr tanzt: Man hört zu.", event: "„Ko-Ko“ von Charlie Parker",
      story: "26. November 1945. Charlie Parker nimmt „Ko-Ko“ in rasendem Tempo auf. Der junge Miles Davis, an diesem Tag dabei, wird zugeben, dass er sich für dieses Tempo nicht bereit fühlte. Bebop spielt man in kleinen Gruppen, und er will nicht mehr vor allem zum Tanzen bringen: Er will gehört werden.",
      back: "Warum schien diese Musik aus dem Nichts zu kommen? Von August 1942 bis 1944 bestreikte die Musikergewerkschaft die Plattenaufnahmen. Der Bebop wuchs nachts in den Clubs heran, fast ohne Platten zu hinterlassen."
    }
  },
  quiz: {
    ville: {ask: "Warum spielte New Orleans bei der Geburt des Jazz eine einzigartige Rolle?", options: ["Rhythmen aus Afrika blieben dort lebendig, sonntags öffentlich gespielt", "Dort standen die ersten Tonstudios", "Die Stadt eröffnete dort 1817 eine Jazzschule"], why: "Auf dem Congo Square verstummten die Trommeln nicht. Fast ein Jahrhundert später improvisierte Buddy Bolden in derselben Stadt."},
    imaginee: {ask: "Welches dieser Bilder entstand nicht zu seiner Zeit?", why: "Der Tanz auf dem Congo Square wurde 1886 gezeichnet, etwa vierzig Jahre nach der Szene. Die anderen drei sind Fotos aus der Zeit."},
    ordre: {ask: "Bring diese Momente in die richtige Reihenfolge.", why: "Vom Platz zur Platte, von der Tanzfläche zur Musik, der man zuhört: Der Jazz wechselte den Ort, dann das Publikum."},
    ecole: {ask: "Was übte der junge Louis Armstrong auf diesem Schiff?", options: ["Notenlesen", "Klarinette spielen", "Platten aufnehmen"], why: "Fate Marable wollte Musiker, die Noten lesen. Armstrong verglich diese Jahre mit der Universität."},
    greve: {ask: "Warum schien der Bebop aus dem Nichts zu kommen?", options: ["Ein Aufnahmestreik: Kaum eine Platte hatte ihn angekündigt", "Seine Musiker wollten nicht öffentlich spielen", "Er wurde an einem Abend im Savoy erfunden"], why: "Von 1942 bis 1944 nahmen die Musiker kaum noch auf. Der Bebop wuchs in den Clubs, weit weg von den Mikrofonen."},
    bolden: {ask: "Du möchtest Buddy Bolden spielen hören. Was findest du?", options: ["Nichts: Keine Aufnahme wurde je gefunden", "Eine Platte, 1917 in New York aufgenommen", "Eine Walze in einem Museum"], why: "Eine Walze gab es vielleicht, doch sie ist verschwunden. Von Bolden bleiben ein Foto und Erinnerungen."},
    trompeur: {ask: "Die erste Jazzplatte erscheint 1917. Was verschweigt sie?", options: ["Dass diese Musik vor allem unter Schwarzen Musikern entstand", "Dass die Band aus New Orleans kam", "Dass die Instrumente Tiere nachahmen"], why: "Die erste Platte ist nicht der erste Jazz. In New Orleans spielte Bolden schon um 1900, auch wenn wir ihn heute nicht hören können."},
    piste: {ask: "Was war im Amerika der 1930er an dieser Tanzfläche selten?", options: ["Schwarze und Weiße tanzten dort zusammen", "Dort liefen nur Platten", "Nur Musiker durften hinein"], why: "Im Savoy zählte das Tanzen. Und am Abend des Duells gewann Harlem."},
    amende: {ask: "1941: Du bist Musiker und willst die ganze Nacht improvisieren. Warum ins Minton's?", options: ["Dort droht keine Strafe der Gewerkschaft", "Dort wird jeden Abend eine Platte aufgenommen", "Es hat die größte Tanzfläche in Harlem"], why: "Henry Minton stand der Gewerkschaft nahe. Sicher vor Strafen konnten die Musiker alles ausprobieren."}
  }
};
export default t;
