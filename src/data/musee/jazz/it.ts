import type {RoomText} from "../types";
const t: RoomText = {
  name: "Jazz", title: "Da Congo Square al bebop",
  eras: {origines: "Le origini", swing: "Lo swing", bebop: "Il bebop"},
  works: {
    congo: {
      place: "New Orleans", title: "Congo Square, la domenica in cui tutto cominciò", line: "Una piazza, una domenica, dei tamburi.", event: "Le domeniche di Congo Square",
      story: "Immagina una domenica all'inizio dell'Ottocento. Dal 1817 la città permette alle persone schiavizzate di riunirsi in un solo luogo: Congo Square. Lì si vende, si balla, si suonano tamburi e violini. I ritmi arrivati dall'Africa restano vivi. Il jazz se ne ricorderà.",
      back: "Guarda la data: 1886. Kemble disegnò questa danza circa quarant'anni dopo la scena che racconta. È un'immagine immaginata, non un reportage. La piazza esiste ancora: fa parte del parco Louis Armstrong."
    },
    bolden: {
      place: "New Orleans", title: "Buddy Bolden, il re senza disco", line: "Lo si sentiva da lontano. Nessuno lo sentirà più.",
      story: "Verso il 1900 un cornettista dal suono immenso fa ballare New Orleans. Lo chiamano «King» Bolden. Suona il ragtime a modo suo, più libero, improvvisando, e i più giovani lo ascoltano con attenzione. Questa foto rovinata è una delle poche tracce della sua orchestra.",
      back: "Il suo trombonista raccontava che avevano inciso un cilindro. Nessuno l'ha mai ritrovato. Nel 1907 Bolden fu internato e lo rimase fino alla morte, nel 1931. La sua musica ci è arrivata solo attraverso i ricordi degli altri."
    },
    disque: {
      place: "New York", title: "Il primo disco di jazz", line: "Il jazz entra nei salotti, dalla porta di servizio.", event: "Il primo disco di jazz",
      story: "26 febbraio 1917, New York. Cinque musicisti bianchi di New Orleans incidono «Livery Stable Blues». Sarà il primo disco di jazz mai pubblicato. Una musica nata soprattutto tra i musicisti neri entra nelle case con un gruppo che ne racconta solo una parte.",
      back: "Ascolta bene: è un'aia! Il clarinetto fa il gallo, la cornetta imita il cavallo, il trombone la mucca. Nel maggio 1917 una pubblicità presentava il gruppo come «una banda impazzita»."
    },
    bateau: {
      place: "Sul Mississippi", title: "La scuola galleggiante", line: "Un battello, una pista da ballo, un allievo geniale.",
      story: "Sul battello a vapore Sidney si balla mentre scorre il Mississippi. Il direttore, Fate Marable, ingaggia un giovane cornettista e lo fa esercitare nella lettura della musica. Louis Armstrong dirà che era come andare all'università. Nel 1922 King Oliver lo chiama a Chicago. Il jazz risale verso nord.",
      spots: {
        dodds: "Baby Dodds, alla batteria. Qualche anno dopo ritroverà Armstrong con King Oliver, a Chicago.",
        armstrong: "Louis Armstrong, alla cornetta. Nell'aprile 1923 incide i suoi primi dischi con King Oliver, in Indiana.",
        marable: "Fate Marable, al pianoforte. Voleva che tutti i suoi musicisti sapessero leggere a prima vista."
      }
    },
    savoy: {
      place: "Harlem, New York", title: "La sera in cui Harlem batté il re dello swing", line: "Due orchestre, una pista, un solo vincitore.", event: "Il duello del Savoy",
      story: "Al Savoy la pista è lunga come un isolato. Neri e bianchi ballano insieme, cosa rara nell'America del 1937. Benny Goodman, grande stella dello swing, viene a sfidare l'orchestra di casa, quella del batterista Chick Webb. Alla fine viene proclamato un vincitore: Chick Webb.",
      back: "In un angolo della pista, il «Cats' Corner», osavano solo i ballerini migliori. È qui che il lindy hop è diventato famoso. Ad Harlem il Savoy era soprannominato «la Pista»."
    },
    minton: {
      place: "Harlem, New York", title: "Minton's, il laboratorio della notte", line: "Si chiudono gli spartiti, si aprono le orecchie.",
      story: "Di notte i musicisti si ritrovano da Minton's per suonare tra loro. Il proprietario, Henry Minton, è vicino al sindacato: qui niente multe per queste sessioni libere, vietate altrove. Verso il 1941 Thelonious Monk, Kenny Clarke, Dizzy Gillespie e i loro amici vi inventano una musica più veloce e sorprendente: il bebop.",
      spots: {
        monk: "Thelonious Monk, pianista dell'orchestra di casa all'inizio degli anni Quaranta.",
        mcghee: "Howard McGhee, trombettista della nuova generazione.",
        eldridge: "Roy Eldridge, stella della tromba negli anni dello swing: la generazione precedente.",
        hill: "Teddy Hill, ex direttore d'orchestra. Dirigeva il club dalla fine del 1940 e aveva formato l'orchestra di casa."
      }
    },
    parker: {
      place: "New York", title: "Charlie Parker, più veloce del ballo", line: "Una musica che non si balla più: si ascolta.", event: "«Ko-Ko», di Charlie Parker",
      story: "26 novembre 1945. Charlie Parker incide «Ko-Ko» a una velocità folle. Il giovane Miles Davis, presente quel giorno, confesserà che non si sentiva pronto per quel tempo. Il bebop si suona in piccoli gruppi e non cerca più prima di tutto di far ballare: chiede di essere ascoltato.",
      back: "Perché questa musica sembrò spuntare dal nulla? Dall'agosto 1942 al 1944 il sindacato dei musicisti scioperò contro le registrazioni. Il bebop è cresciuto di notte, nei club, quasi senza lasciare dischi."
    }
  },
  quiz: {
    ville: {ask: "Perché New Orleans ha avuto un ruolo unico nella nascita del jazz?", options: ["Lì i ritmi africani sono rimasti vivi, suonati in pubblico la domenica", "Lì c'erano i primi studi di registrazione", "La città vi aprì una scuola di jazz nel 1817"], why: "A Congo Square i tamburi non hanno taciuto. Quasi un secolo dopo, Buddy Bolden improvvisava nella stessa città."},
    imaginee: {ask: "Quale di queste immagini non è stata fatta sul momento?", why: "La danza di Congo Square è stata disegnata nel 1886, circa quarant'anni dopo la scena. Le altre tre sono foto dell'epoca."},
    ordre: {ask: "Rimetti in ordine questi momenti.", why: "Da una piazza a un disco, da una pista da ballo a una musica da ascoltare: il jazz ha cambiato luogo, poi pubblico."},
    ecole: {ask: "Su questo battello, in che cosa si esercitò il giovane Louis Armstrong?", options: ["Nella lettura della musica", "Nel clarinetto", "Nell'incisione dei dischi"], why: "Fate Marable voleva musicisti capaci di leggere la musica. Armstrong paragonava quegli anni all'università."},
    greve: {ask: "Perché il bebop sembrò spuntare dal nulla?", options: ["Uno sciopero delle registrazioni: quasi nessun disco l'aveva annunciato", "I suoi musicisti rifiutavano di suonare in pubblico", "Fu inventato in una sera al Savoy"], why: "Dal 1942 al 1944 i musicisti quasi non registravano più. Il bebop cresceva nei club, lontano dai microfoni."},
    bolden: {ask: "Vuoi sentire suonare Buddy Bolden. Che cosa troverai?", options: ["Niente: nessuna registrazione è stata ritrovata", "Un disco inciso a New York nel 1917", "Un cilindro conservato in un museo"], why: "Forse un cilindro è esistito, ma è scomparso. Di Bolden restano una foto e dei ricordi."},
    trompeur: {ask: "Il primo disco di jazz esce nel 1917. Che cosa non dice?", options: ["Che questa musica è nata soprattutto tra i musicisti neri", "Che il gruppo veniva da New Orleans", "Che gli strumenti imitano gli animali"], why: "Il primo disco non è il primo jazz. A New Orleans Bolden suonava già verso il 1900, anche se oggi non possiamo ascoltarlo."},
    piste: {ask: "Che cosa aveva di raro questa pista nell'America degli anni Trenta?", options: ["Neri e bianchi vi ballavano insieme", "Vi si suonavano solo dischi", "Potevano entrare solo i musicisti"], why: "Al Savoy contava il ballo. E la sera del duello ha vinto Harlem."},
    amende: {ask: "1941: sei un musicista e vuoi improvvisare tutta la notte. Perché andare da Minton's?", options: ["Non rischi la multa del sindacato", "Vi si incide un disco ogni sera", "È la pista da ballo più grande di Harlem"], why: "Henry Minton era vicino al sindacato. Al riparo dalle multe, i musicisti potevano provare di tutto."}
  }
};
export default t;
