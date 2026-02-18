/**
 * RAG Step 1: Document store
 *
 * This is the "corpus" for RAG: the raw text we will embed and search over.
 * Each document has an id, title, and text. For movies we use one chunk per film.
 * In larger systems you might split long documents into smaller chunks (e.g. by paragraph).
 */

export interface MovieDocument {
  id: string;
  title: string;
  text: string;
}

export const MOVIE_SYNOPSES: MovieDocument[] = [
  {
    id: "ep1",
    title: "Episode I – The Phantom Menace",
    text: "The Galactic Republic is threatened by a trade dispute. Jedi Qui-Gon Jinn and Obi-Wan Kenobi escort Queen Amidala of Naboo. On Tatooine they discover young Anakin Skywalker, who is strong in the Force. Anakin wins a pod race and gains his freedom; the Jedi take him to Coruscant. The Sith Lord Darth Maul battles the Jedi; Qui-Gon is killed and Obi-Wan defeats Maul. The Naboo and Gungans defeat the Trade Federation. Anakin begins Jedi training with Obi-Wan.",
  },
  {
    id: "ep2",
    title: "Episode II – Attack of the Clones",
    text: "Ten years later, Senator Amidala is targeted by assassins. Obi-Wan investigates and discovers a clone army being built on Kamino for the Republic. Anakin, now Obi-Wan's padawan, falls in love with Padmé on Naboo. Obi-Wan tracks bounty hunter Jango Fett to Geonosis, where Count Dooku leads the Separatists and a droid army. Anakin and Padmé are captured; Jedi and clones rescue them in a large battle. Yoda leads the clone army. Anakin and Padmé marry in secret. The Clone Wars begin.",
  },
  {
    id: "ep3",
    title: "Episode III – Revenge of the Sith",
    text: "The Clone Wars rage. Anakin has visions of Padmé dying in childbirth. Chancellor Palpatine reveals he is the Sith Lord Darth Sidious and offers power to save her. Anakin turns to the dark side, becomes Darth Vader, and helps purge the Jedi. He confronts Obi-Wan on Mustafar and is severely wounded. Padmé dies after giving birth to Luke and Leia. Sidious rebuilds Vader in armor and establishes the Galactic Empire. The twins are hidden; Obi-Wan and Yoda go into exile.",
  },
  {
    id: "ep4",
    title: "Episode IV – A New Hope",
    text: "The Empire rules the galaxy with the Death Star. Princess Leia hides plans for the battle station in droid R2-D2, who ends up on Tatooine with C-3PO. Luke Skywalker meets Obi-Wan Kenobi, who tells him of the Force and his father. They hire Han Solo and the Millennium Falcon. The group rescues Leia from the Death Star; Obi-Wan sacrifices himself in a duel with Darth Vader. Luke joins the Rebel attack and, guided by the Force, destroys the Death Star. Leia awards the heroes.",
  },
  {
    id: "ep5",
    title: "Episode V – The Empire Strikes Back",
    text: "The Empire attacks the Rebel base on Hoth; the Rebels evacuate. Luke goes to Dagobah and trains with Yoda while Han and Leia flee to Cloud City. Darth Vader sets a trap; Han is frozen in carbonite and given to bounty hunter Boba Fett. Vader reveals to Luke that he is his father and asks him to join the dark side. Luke refuses and falls from a gantry; Leia and Lando rescue him. Luke gets a prosthetic hand; the Rebels regroup. Yoda and Obi-Wan's spirit tell Luke there is another hope: his sister.",
  },
  {
    id: "ep6",
    title: "Episode VI – Return of the Jedi",
    text: "The Rebels learn the Empire is building a second Death Star. Luke, Leia, Han, and the team go to Tatooine to free Han from Jabba the Hutt. Luke returns to Dagobah where Yoda confirms Vader is his father and that Leia is his sister; Yoda dies. The Rebels attack the new Death Star and the moon of Endor. Luke confronts Vader and the Emperor; the Emperor tortures Luke to goad Vader. Vader turns on the Emperor and saves Luke, then dies. The Death Star is destroyed; the Empire falls. The galaxy celebrates.",
  },
  {
    id: "ep7",
    title: "Episode VII – The Force Awakens",
    text: "The First Order has risen from the Empire. Resistance pilot Poe Dameron hides a map to Luke Skywalker in droid BB-8. BB-8 is found on Jakku by scavenger Rey. Rey, former stormtrooper Finn, and Han Solo seek the Resistance; they meet Han's estranged daughter Leia, now a general. The First Order uses Starkiller Base to destroy Republic worlds. Rey discovers she is strong in the Force. Kylo Ren, Leia and Han's son turned dark side, kills Han. Rey and Finn help destroy Starkiller Base. Rey finds Luke on a remote island and offers him his lightsaber.",
  },
  {
    id: "ep8",
    title: "Episode VIII – The Last Jedi",
    text: "The Resistance evacuates under First Order pursuit. Poe's bold attack costs bombers; Leia is injured. Rey trains with Luke on the island; he fears her power and the failure with Kylo. Kylo and Rey connect through the Force; Snoke claims he forged the bond. Rey goes to turn Kylo; Snoke is killed by Kylo, who asks Rey to join him; she refuses. The Resistance escapes to Crait. Luke projects himself across the galaxy and faces Kylo so the Resistance can flee; he then dies peacefully. Rey has the ancient Jedi texts; the Resistance is reduced to a handful.",
  },
  {
    id: "ep9",
    title: "Episode IX – The Rise of Skywalker",
    text: "The Emperor Palpatine returns and commands the Final Order fleet. Rey trains with Leia; she learns she is Palpatine's granddaughter. Kylo finds Palpatine on Exegol. Rey, Finn, Poe, and Chewie seek a wayfinder; they confront Kylo and Rey accidentally heals him with the Force. Rey and Kylo fight; Leia dies reaching out to Kylo. Rey goes to Exegol and is tempted by Palpatine. Ben Solo (redeemed Kylo) helps her; they defeat the Emperor and he dies. Ben dies saving Rey. Rey takes the name Skywalker on Tatooine. The galaxy is freed.",
  },
];
