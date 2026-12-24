/**
 * Culture articles. Body text uses the site's inline markup:
 * {riječ} renders as Bosnian text, **x** as bold.
 */
import type { Exercise } from "@/lib/types";

export interface Article {
  id: string;
  title: string;
  bsTitle: string;
  /** One sentence. */
  blurb: string;
  /** Reading time. */
  minutes: number;
  sections: { heading: string; body: string[]; list?: { term: string; text: string }[] }[];
  /** Key Bosnian words from the article: [Bosnian, English]. */
  words: [string, string][];
  /** Comprehension questions. */
  quiz: Exercise[];
}

export const articles: Article[] = [
  {
    id: "history",
    title: "A short history",
    bsTitle: "Historija",
    blurb: "From the medieval kingdom to the present day, in six steps.",
    minutes: 5,
    sections: [
      {
        heading: "The medieval state",
        body: [
          "Bosnia appears as a state of its own in the Middle Ages, ruled first by a {ban} and later by a king. The best-remembered early ruler is Ban Kulin. His charter of 1189, a trade agreement with Dubrovnik, is one of the oldest documents written in the language of the country. People still say {od Kulina bana} (since the days of Ban Kulin) to mean a very long time ago.",
          "In 1377 Tvrtko I was crowned king, and under him Bosnia was at its largest. The period left behind the {stećci}: thousands of carved stone tombstones scattered across the hills, now on the UNESCO World Heritage list.",
        ],
      },
      {
        heading: "Four Ottoman centuries",
        body: [
          "The kingdom fell to the Ottoman Empire in 1463, and Bosnia stayed under Ottoman rule until 1878. Towns grew around a mosque, a market and a bridge. Many people accepted Islam, and words of Turkish, Arabic and Persian origin entered everyday speech, where they remain: {čaršija}, {komšija}, {jastuk}, {kafa}.",
          "Sarajevo dates from these years. In the 1460s the governor Isa-beg Isaković built a market and a residence beside the Miljacka, and a city grew around them. Its name comes from the Turkish {saray}, a palace or court. Sephardic Jews expelled from Spain settled here in the 16th century, and with Orthodox and Catholic Christians already present, the city became known for four faiths living side by side.",
        ],
      },
      {
        heading: "The bridge on the Drina",
        body: [
          "The stone bridge at Višegrad was built in the 1570s for the grand vizier Mehmed-paša Sokolović, who was born nearby, to a design by the architect Sinan. Its eleven arches cross the green Drina.",
          "Ivo Andrić made it the main character of his novel {Na Drini ćuprija}, which follows the town through four centuries of its history. The bridge has been a UNESCO World Heritage site since 2007.",
        ],
      },
      {
        heading: "Austria-Hungary and the shot in Sarajevo",
        body: [
          "In 1878 Austria-Hungary took over the administration of Bosnia and Herzegovina, and in 1908 annexed it. The new rulers brought railways, trams, schools and a Central European style of building that still stands next to the Ottoman quarters.",
          "On 28 June 1914 Gavrilo Princip shot Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, near the Latin Bridge in Sarajevo. The assassination set off the First World War.",
        ],
      },
      {
        heading: "Yugoslavia",
        body: [
          "After 1918 Bosnia and Herzegovina was part of the first Yugoslavia. During the Second World War the Partisan leadership met in Jajce in 1943 and decided that a new, federal Yugoslavia would be created, with Bosnia and Herzegovina as one of its six republics.",
          "The decades that followed brought industry, new towns and mass education. In 1984 Sarajevo hosted the Winter Olympic Games, which many people still remember as the city's proudest moment.",
        ],
      },
      {
        heading: "War and the country today",
        body: [
          "Bosnia and Herzegovina declared independence in 1992 as Yugoslavia broke apart. The war that followed lasted until 1995. Sarajevo was under siege for nearly four years, the Old Bridge in Mostar was destroyed, and in July 1995 the genocide in Srebrenica took place. The Dayton Peace Agreement ended the war at the end of 1995.",
          "Today the country is made up of two entities, the Federation of Bosnia and Herzegovina and Republika Srpska, together with the Brčko District. It has three official languages, Bosnian, Croatian and Serbian, which are mutually intelligible, and uses both the Latin and the Cyrillic alphabet.",
        ],
      },
    ],
    words: [
      ["historija", "history"],
      ["kralj", "king"],
      ["kraljevstvo", "kingdom"],
      ["stećak", "medieval tombstone"],
      ["most", "bridge"],
      ["grad", "city, town"],
      ["rat", "war"],
      ["mir", "peace"],
      ["država", "state, country"],
      ["jezik", "language"],
    ],
    quiz: [
      {
        t: "choice", optLang: "en", q: "What is the Charter of Ban Kulin?",
        options: ["A trade agreement from 1189", "A peace treaty from 1995", "A novel by Ivo Andrić", "A carved tombstone"], a: 0,
        why: "The charter of 1189 gave merchants from Dubrovnik the right to trade in Bosnia.",
      },
      {
        t: "choice", optLang: "en", q: "How long did Ottoman rule in Bosnia last?",
        options: ["About 40 years", "About 100 years", "About 400 years", "About 800 years"], a: 2,
        why: "From the fall of the kingdom in 1463 until 1878.",
      },
      {
        t: "choice", optLang: "en", q: "What happened in Sarajevo on 28 June 1914?",
        options: ["The Winter Olympics opened", "Archduke Franz Ferdinand was assassinated", "The city was founded", "The Dayton Agreement was signed"], a: 1,
        why: "Gavrilo Princip shot the archduke near the Latin Bridge; the First World War followed.",
      },
      {
        t: "choice", optLang: "en", q: "Which event did Sarajevo host in 1984?",
        options: ["The Winter Olympic Games", "The first Sarajevo Film Festival", "The second session of AVNOJ", "The football World Cup"], a: 0,
      },
    ],
  },
  {
    id: "traditions",
    title: "Customs and everyday traditions",
    bsTitle: "Običaji",
    blurb: "Coffee that takes an hour, neighbours who count as family, and holidays shared across faiths.",
    minutes: 5,
    sections: [
      {
        heading: "Bosnian coffee",
        body: [
          "Coffee in Bosnia is a reason to sit down together more than it is a drink. It arrived in Ottoman times and the way it is made and served has changed little since.",
          "The coffee is ground very fine and cooked in a {džezva}, a small long-handled pot, usually of copper. Water is heated first, the coffee goes in, and the pot is returned to the heat until foam rises. It comes to the table on a round tray with a {fildžan}, a small cup without a handle, a glass of water, sugar cubes and often a piece of {rahat-lokum}.",
          "You pour your own, a little at a time, leaving the grounds in the pot. Many people dip a corner of a sugar cube in the coffee, bite it and then sip. Nobody hurries. An invitation {na kafu} can mean an hour or a whole afternoon.",
        ],
        list: [
          { term: "ćejf", text: "the pleasure of doing something slowly and exactly the way you like it" },
          { term: "muhabet", text: "relaxed, friendly conversation" },
          { term: "sijelo", text: "an evening gathering of family, friends and neighbours" },
        ],
      },
      {
        heading: "Guests and neighbours",
        body: [
          "A guest is offered coffee and something sweet before anything else, and it is polite to accept. Shoes come off at the door, and the host will usually hand you a pair of slippers. You will hear {bujrum}, which means both “come in” and “help yourself”.",
          "The word {komšija} means neighbour, and {komšiluk} is the neighbourhood and the bond that goes with it. Neighbours look after each other's children, bring food when someone is ill and turn up without calling first.",
        ],
      },
      {
        heading: "Holidays",
        body: [
          "Bosnia and Herzegovina has Muslim, Orthodox, Catholic and Jewish communities, so the calendar is full. Muslims celebrate {Bajram} twice a year. Catholics celebrate {Božić} on 25 December and Orthodox Christians on 7 January. It is an old custom to visit neighbours of another faith on their holiday and wish them well.",
          "During Ramadan in Sarajevo, a cannon fired from the Yellow Fortress above the old town marks sunset and the end of the day's fast. Families then sit down to {iftar}, the evening meal, with warm {somun} bread from the bakery.",
        ],
      },
      {
        heading: "Local customs",
        body: [
          "In Mostar, young men have jumped from the Old Bridge into the Neretva for centuries, and a diving competition is held there every summer. In Zenica, people welcome the first day of spring with {Čimburijada}, a breakfast of scrambled eggs cooked outdoors by the river Bosna.",
        ],
      },
    ],
    words: [
      ["kafa", "coffee"],
      ["džezva", "small coffee pot"],
      ["fildžan", "small cup without a handle"],
      ["šećer", "sugar"],
      ["gost", "guest"],
      ["komšija", "neighbour"],
      ["papuče", "slippers"],
      ["praznik", "holiday"],
      ["običaj", "custom"],
      ["bujrum", "come in, help yourself"],
    ],
    quiz: [
      {
        t: "choice", optLang: "en", q: "What is a džezva?",
        options: ["A small pot for making coffee", "A cup without a handle", "A sweet served with coffee", "An evening gathering"], a: 0,
        why: "The coffee is cooked in the džezva and drunk from a fildžan.",
      },
      {
        t: "choice", optLang: "en", q: "What should you expect when you enter a Bosnian home?",
        options: ["To keep your shoes on", "To take off your shoes and be offered slippers", "To bring your own cup", "To be asked to come back later"], a: 1,
      },
      {
        t: "choice", optLang: "en", q: "What does komšija mean?",
        options: ["Guest", "Holiday", "Neighbour", "Coffee house"], a: 2,
      },
      {
        t: "choice", optLang: "en", q: "What marks the end of the daily fast in Sarajevo during Ramadan?",
        options: ["Church bells", "A cannon fired from the Yellow Fortress", "A jump from the Old Bridge", "A breakfast of eggs by the river"], a: 1,
      },
    ],
  },
  {
    id: "cuisine",
    title: "Food and drink",
    bsTitle: "Kuhinja",
    blurb: "What to order, what it is called, and why burek is only ever made with meat.",
    minutes: 4,
    sections: [
      {
        heading: "Ćevapi",
        body: [
          "{Ćevapi} are small grilled fingers of minced meat, served in a warm flatbread called {somun} with chopped raw onion. Many people add {kajmak}, a rich, slightly salty cream. You order by number: {petica} is five pieces, {desetka} is ten.",
          "Towns argue about whose are best. Sarajevo, Travnik and Banja Luka each have their own style; in Banja Luka the ćevapi are grilled joined together in blocks of four. The place that serves them is a {ćevabdžinica}.",
        ],
      },
      {
        heading: "Pita, and the burek question",
        body: [
          "{Pita} is thin hand-stretched pastry rolled around a filling and baked, traditionally under a {sač}, a metal lid covered with hot coals. In Bosnia the name depends on the filling, and {burek} means the meat one and nothing else. Asking for “cheese burek” will get you corrected, usually with a smile.",
        ],
        list: [
          { term: "burek", text: "with minced meat" },
          { term: "sirnica", text: "with fresh cheese" },
          { term: "zeljanica", text: "with spinach or other greens and cheese" },
          { term: "krompiruša", text: "with potato" },
          { term: "tikvenica", text: "with squash" },
        ],
      },
      {
        heading: "Cooked dishes",
        body: [
          "Slow-cooked food is served in an {aščinica}, a traditional eatery where you choose from the pots on display. {Bosanski lonac} is meat and vegetables layered in a deep pot and cooked for hours. {Begova čorba} is a thick chicken soup with okra. {Sarma} is minced meat and rice wrapped in pickled cabbage leaves; {japrak} is the same idea in vine leaves or greens; {dolma} is the general word for stuffed vegetables such as peppers or onions. {Klepe} are small dumplings filled with meat and served with garlic and yoghurt.",
        ],
      },
      {
        heading: "Sweets and drinks",
        body: [
          "The best-known sweets are soaked in syrup: {baklava}, layered pastry with walnuts; {hurmašice}, small soft cakes; and {tufahija}, a poached apple filled with walnuts and topped with cream.",
          "A meal ends with Bosnian coffee. Yoghurt is the usual drink with pita. Before eating people say {Prijatno!}, and when glasses are raised, {Živjeli!}",
        ],
      },
    ],
    words: [
      ["jelo", "dish, meal"],
      ["meso", "meat"],
      ["luk", "onion"],
      ["sir", "cheese"],
      ["krompir", "potato"],
      ["hljeb", "bread"],
      ["čorba", "thick soup"],
      ["kolač", "cake"],
      ["jogurt", "yoghurt"],
      ["Prijatno!", "Enjoy your meal!"],
    ],
    quiz: [
      {
        t: "choice", optLang: "en", q: "In Bosnia, what is burek filled with?",
        options: ["Cheese", "Potato", "Meat", "Spinach"], a: 2,
        why: "Only the meat pita is called burek. The cheese one is sirnica.",
      },
      {
        t: "choice", optLang: "en", q: "You want pita with potato. What do you ask for?",
        options: ["Zeljanica", "Krompiruša", "Tikvenica", "Sirnica"], a: 1,
        why: "Krompir means potato.",
      },
      {
        t: "choice", optLang: "en", q: "What does “desetka” mean when you order ćevapi?",
        options: ["A portion of ten", "With extra onion", "Without bread", "A table for ten"], a: 0,
      },
      {
        t: "choice", optLang: "en", q: "What is tufahija?",
        options: ["A chicken soup with okra", "A poached apple filled with walnuts", "A flatbread", "Cabbage rolls"], a: 1,
      },
    ],
  },
  {
    id: "music",
    title: "Sevdah and Bosnian music",
    bsTitle: "Sevdah i muzika",
    blurb: "The slow love songs called sevdalinke, the instruments behind them and the singers to start with.",
    minutes: 4,
    sections: [
      {
        heading: "What sevdalinka is",
        body: [
          "A {sevdalinka} is a traditional Bosnian love song. The word comes from {sevdah}, borrowed from Turkish, which means love and the longing and sweet sadness that come with it. The songs grew up in the towns of Ottoman Bosnia. They are slow and richly ornamented, and the singer is free to stretch the melody.",
          "The words are about unreturned love, a glimpse of someone in a garden or at a window, parting, and one's own town and street. Many songs name real places and real people.",
        ],
      },
      {
        heading: "Instruments",
        body: [
          "Sevdalinke were first sung alone or to the saz. In the 20th century, radio ensembles added accordion, violin and guitar, and that became the sound most people know.",
        ],
        list: [
          { term: "saz", text: "a long-necked lute, the oldest accompaniment to sevdalinka" },
          { term: "šargija", text: "a related long-necked lute, heard mostly in village music" },
          { term: "harmonika", text: "the accordion, at the centre of 20th-century folk ensembles" },
          { term: "violina", text: "the violin, common in town ensembles" },
          { term: "def", text: "a frame drum with jingles, like a tambourine" },
        ],
      },
      {
        heading: "Five songs to know",
        body: ["Any singer of sevdah has these in their repertoire, and most Bosnians can sing along."],
        list: [
          { term: "Emina", text: "a poem by Aleksa Šantić about a girl from his street in Mostar, set to music" },
          { term: "Kad ja pođoh na Bembašu", text: "a walk to Bembaša on the Miljacka; the unofficial anthem of Sarajevo" },
          { term: "Snijeg pade na behar, na voće", text: "snow falls on the spring blossom; a song about loving whom you choose" },
          { term: "Moj dilbere", text: "a woman sings to her sweetheart, her dilber" },
          { term: "U Stambolu na Bosforu", text: "a song set in Istanbul, recalling the Ottoman world the genre came from" },
        ],
      },
      {
        heading: "Singers",
        body: [
          "The classic recordings were made in the second half of the 20th century by singers such as Safet Isović, Zaim Imamović, Himzo Polovina, Nada Mamula and Beba Selimović.",
          "A new generation has taken the songs to concert halls abroad. Amira Medunjanin sings them with jazz and classical musicians. Damir Imamović, grandson of Zaim Imamović, researches old versions and writes new songs. The band Mostar Sevdah Reunion plays them with a full, bluesy sound.",
        ],
      },
      {
        heading: "Beyond sevdah",
        body: [
          "Sevdah is one tradition among several. Villages have their own older styles of group singing. In the 1970s and 1980s Sarajevo was the centre of Yugoslav pop and rock, with bands such as Indexi, Bijelo dugme and Zabranjeno pušenje. Their songs are still played everywhere, and their lyrics are good listening practice.",
        ],
      },
    ],
    words: [
      ["pjesma", "song"],
      ["pjevati", "to sing"],
      ["pjevač", "singer"],
      ["svirati", "to play (an instrument)"],
      ["muzika", "music"],
      ["harmonika", "accordion"],
      ["ljubav", "love"],
      ["čežnja", "longing"],
      ["glas", "voice"],
      ["dilber", "sweetheart (old-fashioned)"],
    ],
    quiz: [
      {
        t: "choice", optLang: "en", q: "What is a sevdalinka?",
        options: ["A traditional love song", "A long-necked lute", "A village dance", "A rock band from Sarajevo"], a: 0,
      },
      {
        t: "choice", optLang: "en", q: "Which instrument first accompanied sevdalinke?",
        options: ["The accordion", "The guitar", "The saz", "The piano"], a: 2,
        why: "The accordion, violin and guitar came with 20th-century radio ensembles.",
      },
      {
        t: "choice", optLang: "en", q: "Who wrote the poem “Emina”?",
        options: ["Safet Isović", "Aleksa Šantić", "Ivo Andrić", "Damir Imamović"], a: 1,
        why: "Aleksa Šantić was a poet from Mostar; Emina was a girl from his neighbourhood.",
      },
    ],
  },
  {
    id: "art",
    title: "Arts and crafts",
    bsTitle: "Umjetnost i zanati",
    blurb: "Carved stone, hammered copper, woven wool, and a film festival born during a siege.",
    minutes: 4,
    sections: [
      {
        heading: "Stećci",
        body: [
          "The oldest art you can see in the open air is on the {stećci}, the medieval tombstones that stand in fields and forests across the country. They were carved between the 12th and 16th centuries. The reliefs show spirals, rosettes, vines, hunting scenes and dancing figures. At Radimlja, near Stolac, a man with a raised, open hand has become one of the emblems of Bosnia and Herzegovina.",
        ],
      },
      {
        heading: "Crafts of the čaršija",
        body: [
          "In Ottoman towns each craft had its own street in the market quarter, and the names survive. In Sarajevo's {Kazandžiluk} street, coppersmiths still hammer and engrave coffee sets, trays and jugs by hand. In Mostar, {Kujundžiluk}, the street leading to the Old Bridge, is named after the goldsmiths.",
        ],
        list: [
          { term: "kazandžija", text: "a coppersmith" },
          { term: "kujundžija", text: "a goldsmith or silversmith" },
          { term: "ćilim", text: "a flat-woven wool rug with geometric patterns" },
          { term: "duborez", text: "woodcarving; the town of Konjic is known for its carved furniture" },
          { term: "vez", text: "embroidery" },
        ],
      },
      {
        heading: "Two kinds of building",
        body: [
          "Ottoman builders left mosques with slender minarets, stone bridges, covered markets and houses with wooden balconies set around courtyards. The Gazi Husrev-beg Mosque in Sarajevo and the Old Bridge in Mostar are the best-known examples.",
          "Austro-Hungarian architects added a second layer after 1878. Their most striking building is the {Vijećnica}, Sarajevo's city hall, in a style that borrows from Moorish architecture. It later became the National Library. It burned in 1992 with most of its books, and was rebuilt and reopened in 2014.",
        ],
      },
      {
        heading: "Art after 1992",
        body: [
          "During the siege of Sarajevo, artists kept working. The idea for Ars Aevi, a museum of contemporary art, was born in 1992; artists from around the world donated works to it in solidarity with the city. The Sarajevo Film Festival was first held in 1995, while the city was still under siege, and is now one of the largest film festivals in south-eastern Europe.",
          "Bosnian film has been noticed abroad since. Danis Tanović's {Ničija zemlja} (No Man's Land) won the Academy Award for best foreign language film in 2002, and Jasmila Žbanić's {Grbavica} won the Golden Bear in Berlin in 2006. In the streets of Sarajevo, murals and memorials keep the memory of the war in public view.",
        ],
      },
    ],
    words: [
      ["umjetnost", "art"],
      ["umjetnik", "artist"],
      ["zanat", "craft, trade"],
      ["bakar", "copper"],
      ["ćilim", "woven rug"],
      ["slika", "picture, painting"],
      ["zgrada", "building"],
      ["film", "film"],
      ["izložba", "exhibition"],
      ["muzej", "museum"],
    ],
    quiz: [
      {
        t: "choice", optLang: "en", q: "What is made in Kazandžiluk street in Sarajevo?",
        options: ["Copperware", "Carpets", "Books", "Bread"], a: 0,
        why: "A kazandžija is a coppersmith.",
      },
      {
        t: "choice", optLang: "en", q: "What is the Vijećnica?",
        options: ["A medieval tombstone", "Sarajevo's city hall, later the National Library", "A film by Danis Tanović", "A woven rug"], a: 1,
      },
      {
        t: "choice", optLang: "en", q: "When was the Sarajevo Film Festival first held?",
        options: ["1984", "1995", "2006", "2014"], a: 1,
        why: "It began in 1995, during the siege.",
      },
      {
        t: "choice", optLang: "en", q: "Which film won an Academy Award in 2002?",
        options: ["Grbavica", "Ničija zemlja (No Man's Land)", "Na Drini ćuprija", "Emina"], a: 1,
      },
    ],
  },
  {
    id: "literature",
    title: "Literature",
    bsTitle: "Književnost",
    blurb: "The writers to know, from a medieval charter to the books that came out of the siege.",
    minutes: 5,
    sections: [
      {
        heading: "Early writing",
        body: [
          "The written record begins with the Charter of Ban Kulin in 1189 and the short, often moving inscriptions on medieval tombstones. For centuries afterwards, literature lived mostly in song. The ballad {Hasanaginica}, about a wife sent away by her husband through a misunderstanding, was written down in the 18th century and translated by Goethe, which made it known across Europe.",
        ],
      },
      {
        heading: "Three writers of the 20th century",
        body: ["If you read only three Bosnian authors, start here. All three are widely translated."],
        list: [
          {
            term: "Ivo Andrić",
            text: "Born near Travnik in 1892; Nobel Prize in Literature, 1961. His novels Na Drini ćuprija (The Bridge on the Drina) and Travnička hronika (Bosnian Chronicle) follow Bosnian towns through centuries of empire.",
          },
          {
            term: "Meša Selimović",
            text: "Born in Tuzla in 1910. Derviš i smrt (Death and the Dervish) is a dervish's account of power, fear and conscience in Ottoman Sarajevo, and one of the great novels of the language.",
          },
          {
            term: "Mak Dizdar",
            text: "A poet. In Kameni spavač (Stone Sleeper) he gives a voice to the people buried under the medieval stećci.",
          },
        ],
      },
      {
        heading: "Others worth knowing",
        body: [
          "Aleksa Šantić wrote poems of love and homesickness in Mostar at the start of the 20th century; several became songs. Isak Samokovlija wrote stories about Sarajevo's Sephardic Jews. Abdulah Sidran was a poet of Sarajevo who also wrote the screenplays for two of the best-loved Yugoslav films of the 1980s.",
        ],
      },
      {
        heading: "Writing the war",
        body: [
          "The war of 1992–1995 produced a body of writing that records what people lived through. Much of it was written inside besieged Sarajevo or soon afterwards, in exile. In August 1992 the National Library itself was shelled and burned, and writers have returned to that image again and again.",
        ],
        list: [
          { term: "Semezdin Mehmedinović, Sarajevo Blues", text: "poems and short prose written in the city during the siege" },
          { term: "Miljenko Jergović, Sarajevski Marlboro", text: "short stories about ordinary lives as the war begins" },
          { term: "Zlata Filipović, Zlata's Diary", text: "the diary of a Sarajevo schoolgirl, read around the world" },
          { term: "Dževad Karahasan, Sarajevo, Exodus of a City", text: "essays on what the city was and what was being destroyed" },
          { term: "Aleksandar Hemon, The Question of Bruno", text: "stories linking pre-war Sarajevo with life in exile, written in English" },
          { term: "Saša Stanišić, How the Soldier Repairs the Gramophone", text: "a novel of a childhood in Višegrad interrupted by war, written in German" },
        ],
      },
      {
        heading: "What these books are about",
        body: [
          "The same themes run through most of them: survival and everyday resilience, identity and loss, memory and trauma, exile and return. Writers who were children during the war, many of them living abroad, are now adding the next chapter: what it means to grow up after it.",
        ],
      },
    ],
    words: [
      ["književnost", "literature"],
      ["knjiga", "book"],
      ["pisac", "writer"],
      ["pjesnik", "poet"],
      ["pjesma", "poem, song"],
      ["priča", "story"],
      ["roman", "novel"],
      ["čitati", "to read"],
      ["biblioteka", "library"],
      ["sjećanje", "memory"],
    ],
    quiz: [
      {
        t: "choice", optLang: "en", q: "Which Bosnian-born writer won the Nobel Prize in Literature in 1961?",
        options: ["Meša Selimović", "Ivo Andrić", "Mak Dizdar", "Aleksa Šantić"], a: 1,
      },
      {
        t: "choice", optLang: "en", q: "Who wrote “Derviš i smrt” (Death and the Dervish)?",
        options: ["Meša Selimović", "Abdulah Sidran", "Miljenko Jergović", "Ivo Andrić"], a: 0,
      },
      {
        t: "choice", optLang: "en", q: "What inspired Mak Dizdar's “Kameni spavač” (Stone Sleeper)?",
        options: ["The Old Bridge in Mostar", "The siege of Sarajevo", "The medieval tombstones called stećci", "The Winter Olympics"], a: 2,
      },
      {
        t: "choice", optLang: "en", q: "What is “Zlata's Diary”?",
        options: ["A medieval ballad", "A schoolgirl's diary of wartime Sarajevo", "A cookbook", "A collection of sevdalinka lyrics"], a: 1,
      },
    ],
  },
];

export const ARTICLE_BY_ID = new Map(articles.map((article) => [article.id, article]));
