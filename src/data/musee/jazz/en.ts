import type {RoomText} from "../types";
const t: RoomText = {
  name: "Jazz", title: "From Congo Square to bebop",
  eras: {origines: "The beginnings", swing: "Swing", bebop: "Bebop"},
  works: {
    congo: {
      place: "New Orleans", title: "Congo Square, the Sunday it all began", line: "A square, a Sunday, some drums.", event: "Sundays in Congo Square",
      story: "Picture a Sunday in the early 19th century. From 1817, the city allows enslaved people to gather in one place only: Congo Square. They sell, they dance, they play drums and violins. Rhythms that came from Africa stay alive here. Jazz will remember them.",
      back: "Look at the date: 1886. Kemble drew this dance some forty years after the scene it describes. It is an imagined picture, not a report. The square itself is still there: it is part of Louis Armstrong Park."
    },
    bolden: {
      place: "New Orleans", title: "Buddy Bolden, the king with no record", line: "You could hear him from afar. No one ever will again.",
      story: "Around 1900, a cornet player with a huge sound has New Orleans dancing. People call him “King” Bolden. He plays ragtime his own way, looser, improvising, and younger musicians listen closely. This damaged photo is one of the few traces of his band.",
      back: "His trombonist said they had recorded a cylinder. Nobody has ever found it. In 1907 Bolden was committed to an asylum, where he stayed until his death in 1931. His music only reached us through other people's memories."
    },
    disque: {
      place: "New York", title: "The first jazz record", line: "Jazz enters the living room, by a side door.", event: "The first jazz record",
      story: "26 February 1917, New York. Five white musicians from New Orleans record “Livery Stable Blues”. It will be the first jazz record ever released. A music born above all among Black musicians enters people's homes through a band that tells only part of its story.",
      back: "Listen closely: it's a farmyard! The clarinet plays the rooster, the cornet imitates the horse, the trombone the cow. In May 1917, an advert introduced the band as “a brass band gone crazy”."
    },
    bateau: {
      place: "On the Mississippi", title: "The floating school", line: "A boat, a dance floor, a pupil of genius.",
      story: "On the steamboat Sidney, people dance while the Mississippi drifts by. The bandleader, Fate Marable, hires a young cornet player and makes him work on reading music. Louis Armstrong would say it was like going to university. In 1922, King Oliver calls him to Chicago. Jazz is heading north.",
      spots: {
        dodds: "Baby Dodds, on drums. A few years later he would join Armstrong again in King Oliver's band, in Chicago.",
        armstrong: "Louis Armstrong, on cornet. In April 1923 he made his first records with King Oliver, in Indiana.",
        marable: "Fate Marable, at the piano. He wanted all his musicians to be able to sight-read."
      }
    },
    savoy: {
      place: "Harlem, New York", title: "The night Harlem beat the king of swing", line: "Two bands, one floor, a single winner.", event: "The battle of the Savoy",
      story: "At the Savoy, the dance floor is a block long. Black and white dancers share it, a rare thing in the America of 1937. Benny Goodman, the great star of swing, comes to challenge the house band, led by drummer Chick Webb. At the end a winner is declared: Chick Webb.",
      back: "In one corner of the floor, “Cats' Corner”, only the best dancers dared to step in. This is where the Lindy Hop became famous. In Harlem, the Savoy was nicknamed “the Track”."
    },
    minton: {
      place: "Harlem, New York", title: "Minton's, the night laboratory", line: "Close the sheet music, open your ears.",
      story: "At night, musicians meet at Minton's to play for each other. The owner, Henry Minton, is close to the union: here, no fines for these free sessions, forbidden elsewhere. Around 1941, Thelonious Monk, Kenny Clarke, Dizzy Gillespie and friends invent a faster, more surprising music there: bebop.",
      spots: {
        monk: "Thelonious Monk, pianist of the house band in the early 1940s.",
        mcghee: "Howard McGhee, a trumpeter of the new generation.",
        eldridge: "Roy Eldridge, a trumpet star of the swing years: the generation before.",
        hill: "Teddy Hill, a former bandleader. He had run the club since late 1940 and put the house band together."
      }
    },
    parker: {
      place: "New York", title: "Charlie Parker, faster than the dance", line: "Music you no longer dance to: you listen.", event: "“Ko-Ko”, by Charlie Parker",
      story: "26 November 1945. Charlie Parker records “Ko-Ko” at breakneck speed. Young Miles Davis, there that day, would admit he didn't feel ready for that tempo. Bebop is played by small groups and is no longer mainly meant for dancing: it asks you to listen.",
      back: "Why did this music seem to come out of nowhere? From August 1942 to 1944, the musicians' union went on strike against recording. Bebop grew up at night, in the clubs, leaving almost no records."
    }
  },
  quiz: {
    ville: {ask: "Why did New Orleans play a unique part in the birth of jazz?", options: ["African rhythms stayed alive there, played in public on Sundays", "It had the first recording studios", "The city opened a jazz school there in 1817"], why: "In Congo Square, the drums never fell silent. Nearly a century later, Buddy Bolden was improvising in the same city."},
    imaginee: {ask: "Which of these pictures was not made at the time?", why: "The Congo Square dance was drawn in 1886, some forty years after the scene. The other three are photos from the period."},
    ordre: {ask: "Put these moments in order.", why: "From a square to a record, from a dance floor to music you listen to: jazz changed places, then audiences."},
    ecole: {ask: "What did young Louis Armstrong work on aboard this boat?", options: ["Reading music", "Playing the clarinet", "Making records"], why: "Fate Marable wanted musicians who could read music. Armstrong compared those years to university."},
    greve: {ask: "Why did bebop seem to come out of nowhere?", options: ["A recording strike: hardly any record had announced it", "Its musicians refused to play in public", "It was invented in one night at the Savoy"], why: "From 1942 to 1944, musicians hardly recorded any more. Bebop was growing in the clubs, far from the microphones."},
    bolden: {ask: "You want to hear Buddy Bolden play. What will you find?", options: ["Nothing: no recording has ever been found", "A record made in New York in 1917", "A cylinder kept in a museum"], why: "A cylinder may have existed, but it is lost. What remains of Bolden is a photo and some memories."},
    trompeur: {ask: "The first jazz record comes out in 1917. What doesn't it tell you?", options: ["That this music was born above all among Black musicians", "That the band came from New Orleans", "That the instruments imitate animals"], why: "The first record is not the first jazz. In New Orleans, Bolden was already playing around 1900, though we can't hear him today."},
    piste: {ask: "What was rare about this dance floor in 1930s America?", options: ["Black and white dancers shared it", "Only records were played there", "Only musicians were let in"], why: "At the Savoy, dancing was what mattered. And on the night of the battle, Harlem won."},
    amende: {ask: "1941: you're a musician and want to improvise all night. Why go to Minton's?", options: ["You don't risk a fine from the union", "A record is made there every evening", "It has the biggest dance floor in Harlem"], why: "Henry Minton was close to the union. Safe from fines, musicians could try anything."}
  }
};
export default t;
