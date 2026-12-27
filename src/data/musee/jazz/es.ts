import type {RoomText} from "../types";
const t: RoomText = {
  name: "Jazz", title: "De Congo Square al bebop",
  eras: {origines: "Los orígenes", swing: "El swing", bebop: "El bebop"},
  works: {
    congo: {
      place: "Nueva Orleans", title: "Congo Square, el domingo en que empezó todo", line: "Una plaza, un domingo, unos tambores.", event: "Los domingos de Congo Square",
      story: "Imagina un domingo a principios del siglo XIX. Desde 1817, la ciudad solo permite que las personas esclavizadas se reúnan en una única plaza: Congo Square. Allí se vende, se baila, se tocan tambores y violines. Los ritmos llegados de África siguen vivos. El jazz los recordará.",
      back: "Mira la fecha: 1886. Kemble dibujó este baile unos cuarenta años después de la escena que cuenta. Es una imagen imaginada, no un reportaje. La plaza sigue existiendo: forma parte del parque Louis Armstrong."
    },
    bolden: {
      place: "Nueva Orleans", title: "Buddy Bolden, el rey sin disco", line: "Se le oía desde lejos. Ya nadie lo oirá.",
      story: "Hacia 1900, un cornetista de sonido inmenso hace bailar a Nueva Orleans. Lo llaman «King» Bolden. Toca el ragtime a su manera, más libre, improvisando, y los más jóvenes lo escuchan con atención. Esta foto dañada es una de las pocas huellas de su orquesta.",
      back: "Su trombonista contaba que habían grabado un cilindro. Nadie lo ha encontrado nunca. En 1907 Bolden fue internado, y así siguió hasta su muerte, en 1931. Su música solo nos ha llegado por los recuerdos de otros."
    },
    disque: {
      place: "Nueva York", title: "El primer disco de jazz", line: "El jazz entra en los salones, por la puerta de atrás.", event: "El primer disco de jazz",
      story: "26 de febrero de 1917, Nueva York. Cinco músicos blancos de Nueva Orleans graban «Livery Stable Blues». Será el primer disco de jazz publicado. Una música nacida sobre todo entre músicos negros entra en los hogares con un grupo que solo cuenta una parte de su historia.",
      back: "Escucha bien: ¡es un corral! El clarinete hace de gallo, la corneta imita al caballo y el trombón a la vaca. En mayo de 1917, un anuncio presentaba al grupo como «una banda que se ha vuelto loca»."
    },
    bateau: {
      place: "En el Misisipi", title: "La escuela flotante", line: "Un barco, una pista de baile, un alumno genial.",
      story: "En el barco de vapor Sidney se baila mientras pasa el Misisipi. El director, Fate Marable, contrata a un joven cornetista y le hace practicar la lectura de partituras. Louis Armstrong dirá que era como ir a la universidad. En 1922, King Oliver lo llama a Chicago. El jazz sube hacia el norte.",
      spots: {
        dodds: "Baby Dodds, a la batería. Unos años después volverá a tocar con Armstrong en la banda de King Oliver, en Chicago.",
        armstrong: "Louis Armstrong, a la corneta. En abril de 1923 graba sus primeros discos con King Oliver, en Indiana.",
        marable: "Fate Marable, al piano. Quería que todos sus músicos supieran leer música a primera vista."
      }
    },
    savoy: {
      place: "Harlem, Nueva York", title: "La noche en que Harlem venció al rey del swing", line: "Dos orquestas, una pista, un solo ganador.", event: "El duelo del Savoy",
      story: "En el Savoy, la pista es tan larga como una manzana. Negros y blancos bailan juntos, algo raro en los Estados Unidos de 1937. Benny Goodman, gran estrella del swing, viene a retar a la orquesta de la casa, la del batería Chick Webb. Al final se proclama un ganador: Chick Webb.",
      back: "En un rincón de la pista, el «Cats' Corner», solo se atrevían los mejores bailarines. Aquí se hizo famoso el lindy hop. En Harlem, al Savoy lo llamaban «la Pista»."
    },
    minton: {
      place: "Harlem, Nueva York", title: "Minton's, el laboratorio de la noche", line: "Se cierran las partituras, se abren los oídos.",
      story: "De noche, los músicos se reúnen en Minton's para tocar entre ellos. El dueño, Henry Minton, está cerca del sindicato: aquí no hay multas por estas sesiones libres, prohibidas en otros sitios. Hacia 1941, Thelonious Monk, Kenny Clarke, Dizzy Gillespie y sus amigos inventan allí una música más rápida y sorprendente: el bebop.",
      spots: {
        monk: "Thelonious Monk, pianista de la orquesta de la casa a principios de los años cuarenta.",
        mcghee: "Howard McGhee, trompetista de la nueva generación.",
        eldridge: "Roy Eldridge, estrella de la trompeta en la época del swing: la generación anterior.",
        hill: "Teddy Hill, antiguo director de orquesta. Dirigía el club desde finales de 1940 y formó la orquesta de la casa."
      }
    },
    parker: {
      place: "Nueva York", title: "Charlie Parker, más rápido que el baile", line: "Una música que ya no se baila: se escucha.", event: "«Ko-Ko», de Charlie Parker",
      story: "26 de noviembre de 1945. Charlie Parker graba «Ko-Ko» a una velocidad de vértigo. El joven Miles Davis, presente aquel día, confesará que no se sentía preparado para ese tempo. El bebop se toca en grupos pequeños y ya no busca ante todo hacer bailar: pide que lo escuchen.",
      back: "¿Por qué esta música pareció surgir de la nada? De agosto de 1942 a 1944, el sindicato de músicos hizo huelga de grabaciones. El bebop creció de noche, en los clubes, casi sin dejar discos."
    }
  },
  quiz: {
    ville: {ask: "¿Por qué Nueva Orleans tuvo un papel único en el nacimiento del jazz?", options: ["Allí siguieron vivos ritmos de África, tocados en público los domingos", "Allí estaban los primeros estudios de grabación", "La ciudad abrió una escuela de jazz en 1817"], why: "En Congo Square los tambores no callaron. Casi un siglo después, Buddy Bolden improvisaba en la misma ciudad."},
    imaginee: {ask: "¿Cuál de estas imágenes no se hizo en el momento?", why: "El baile de Congo Square se dibujó en 1886, unos cuarenta años después de la escena. Las otras tres son fotos de la época."},
    ordre: {ask: "Pon estos momentos en orden.", why: "De una plaza a un disco, de una pista de baile a una música que se escucha: el jazz cambió de lugar y luego de público."},
    ecole: {ask: "¿Qué practicó el joven Louis Armstrong en este barco?", options: ["La lectura de partituras", "El clarinete", "La grabación de discos"], why: "Fate Marable quería músicos que leyeran música. Armstrong comparaba aquellos años con la universidad."},
    greve: {ask: "¿Por qué el bebop pareció surgir de la nada?", options: ["Una huelga de grabaciones: casi ningún disco lo había anunciado", "Sus músicos se negaban a tocar en público", "Se inventó en una noche en el Savoy"], why: "De 1942 a 1944, los músicos casi no grababan. El bebop crecía en los clubes, lejos de los micrófonos."},
    bolden: {ask: "Quieres oír tocar a Buddy Bolden. ¿Qué vas a encontrar?", options: ["Nada: no se ha encontrado ninguna grabación", "Un disco grabado en Nueva York en 1917", "Un cilindro conservado en un museo"], why: "Quizá existió un cilindro, pero se ha perdido. De Bolden quedan una foto y recuerdos."},
    trompeur: {ask: "El primer disco de jazz sale en 1917. ¿Qué es lo que no cuenta?", options: ["Que esta música nació sobre todo entre músicos negros", "Que el grupo venía de Nueva Orleans", "Que los instrumentos imitan animales"], why: "El primer disco no es el primer jazz. En Nueva Orleans, Bolden ya tocaba hacia 1900, aunque hoy no podamos oírlo."},
    piste: {ask: "¿Qué tenía de raro esta pista en los Estados Unidos de los años treinta?", options: ["Negros y blancos bailaban juntos", "Solo se ponían discos", "Solo podían entrar músicos"], why: "En el Savoy lo que importaba era bailar. Y la noche del duelo ganó Harlem."},
    amende: {ask: "1941: eres músico y quieres improvisar toda la noche. ¿Por qué ir a Minton's?", options: ["No te arriesgas a una multa del sindicato", "Allí se graba un disco cada noche", "Es la pista de baile más grande de Harlem"], why: "Henry Minton estaba cerca del sindicato. A salvo de las multas, los músicos podían probarlo todo."}
  }
};
export default t;
