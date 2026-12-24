/**
 * Places to visit, each with the words and sentences a learner can use on the spot.
 * Opening hours and prices change: the text gives rough guidance only.
 */

export interface Place {
  id: string;
  /** English-facing name. */
  name: string;
  /** Bosnian name with diacritics. */
  bsName: string;
  town: string;
  kind: string;
  /** One sentence. */
  blurb: string;
  history: string[];
  significance: string[];
  visiting: { hours: string; fee: string; tips: string[] };
  /** Photos by their key in assets/places, e.g. "mostar/1". The first one is the lead photo. */
  images: { photo: string; alt: string }[];
  lat: number;
  lng: number;
  /** Words a visitor will meet there: [Bosnian, English]. */
  words: [string, string][];
  /** Short useful sentences on the spot: [Bosnian, English]. */
  phrases: [string, string][];
}

const gallery = (id: string, alts: [string, string, string, string]) =>
  alts.map((alt, i) => ({ photo: `${id}/${i + 1}`, alt }));

export const places: Place[] = [
  {
    id: "mostar",
    name: "Stari Most, Mostar",
    bsName: "Stari most",
    town: "Mostar",
    kind: "Bridge",
    blurb: "A single stone arch over the Neretva, built in the 16th century and rebuilt in 2004.",
    history: [
      "The Old Bridge was completed in 1566, during Ottoman rule, to replace a wooden crossing over the Neretva. It was designed by Mimar Hajrudin, a pupil of the great Ottoman architect Sinan. The town takes its name from the bridge keepers, the {mostari}.",
      "The bridge stood for 427 years. It was destroyed by shelling in November 1993, during the war. Its stones were recovered from the river and the bridge was rebuilt with the original techniques and local stone, reopening in July 2004.",
    ],
    significance: [
      "Stari Most is one of the best-known works of Ottoman architecture in the Balkans. The bridge and the old town around it have been a UNESCO World Heritage site since 2005, and the rebuilt arch has become a symbol of reconnection after the war.",
      "Young men from Mostar have jumped from the top of the arch into the cold Neretva for centuries. The jump is still a rite of passage, and a diving competition is held at the bridge every summer.",
    ],
    visiting: {
      hours: "The bridge is a public street and can be crossed at any hour. Daylight is best; sunset is the busiest time.",
      fee: "Crossing is free. The bridge museum in the tower charges a small entrance fee (a few KM; check locally).",
      tips: [
        "Come early in the morning or late in the afternoon to avoid the crowds.",
        "Wear shoes with grip: the polished stone and its raised ribs are slippery.",
        "Watch the divers of the local diving club; they jump once enough spectators have gathered.",
        "Walk down to the river bank below the bridge for the classic view of the arch.",
        "Visit the bridge museum in the Tara tower to see how the bridge was built and rebuilt.",
      ],
    },
    // Photo 2 from the old site is of another city; it sits unused in assets/places/_unused.
    images: [
      { photo: "mostar/1", alt: "Stari Most lit up at night over the Neretva" },
      { photo: "mostar/3", alt: "Stari Most and its reflection in the river at dusk" },
      { photo: "mostar/4", alt: "Mostar's old town and bridge seen from above" },
    ],
    lat: 43.337,
    lng: 17.815,
    words: [
      ["most", "bridge"],
      ["rijeka", "river"],
      ["stari grad", "old town"],
      ["skok", "jump"],
      ["kula", "tower"],
      ["kamen", "stone"],
      ["čaršija", "old market quarter"],
      ["muzej", "museum"],
    ],
    phrases: [
      ["Gdje je Stari most?", "Where is the Old Bridge?"],
      ["Koliko košta ulaznica?", "How much is a ticket?"],
      ["Mogu li slikati?", "May I take photos?"],
      ["Most je prelijep.", "The bridge is beautiful."],
    ],
  },
  {
    id: "bascarsija",
    name: "Baščaršija, Sarajevo",
    bsName: "Baščaršija",
    town: "Sarajevo",
    kind: "Old bazaar",
    blurb: "Sarajevo's Ottoman-era market quarter, still full of craft workshops, cafés and ćevapi grills.",
    history: [
      "Baščaršija dates from the 1460s, when the Ottoman governor Isa-beg Isaković laid out a market on the bank of the Miljacka and Sarajevo began to grow around it. The name joins the Turkish words {baš} (main) and {čaršija} (market).",
      "In the 16th century Gazi Husrev-beg added the mosque, the madrasa and the covered market that still carry his name. Each craft had its own street, and several streets are still named after them: {Kazandžiluk} for the coppersmiths, {Sarači} for the leatherworkers.",
    ],
    significance: [
      "Baščaršija is the historical and cultural centre of Sarajevo. Within a few minutes' walk of it stand a mosque, a Catholic cathedral, an Orthodox church and a synagogue, which is why the city is often called the Jerusalem of Europe.",
      "The wooden fountain called Sebilj, in the middle of the main square, is the usual meeting point and one of the symbols of the city.",
    ],
    visiting: {
      hours: "The streets are open at all hours. Most shops and cafés open in the morning and stay open into the late evening.",
      fee: "Free to walk around. Museums and some historic buildings charge their own entrance fees.",
      tips: [
        "Start at the Sebilj fountain and wander the side streets from there.",
        "Order Bosnian coffee and take your time over it.",
        "Look for hand-engraved copper in Kazandžiluk street, where you can watch the coppersmiths work.",
        "Visit the courtyard of the Gazi Husrev-beg Mosque; dress modestly if you go inside.",
        "Come back in the evening, when the quarter is at its liveliest.",
      ],
    },
    images: gallery("bascarsija", [
      "Baščaršija, the old bazaar of Sarajevo",
      "A street in Baščaršija, Sarajevo",
      "Baščaršija square in Sarajevo",
      "Shops in the old bazaar of Sarajevo",
    ]),
    lat: 43.859907,
    lng: 18.431502,
    words: [
      ["čaršija", "market quarter, bazaar"],
      ["česma", "fountain"],
      ["džamija", "mosque"],
      ["golub", "pigeon"],
      ["bakar", "copper"],
      ["zanat", "craft, trade"],
      ["radnja", "shop"],
      ["suvenir", "souvenir"],
    ],
    phrases: [
      ["Jednu bosansku kafu, molim.", "One Bosnian coffee, please."],
      ["Koliko košta ova džezva?", "How much is this coffee pot?"],
      ["Gdje je Sebilj?", "Where is the Sebilj fountain?"],
      ["Pet ćevapa s lukom, molim.", "Five ćevapi with onion, please."],
    ],
  },
  {
    id: "vrelo-bosne",
    name: "Vrelo Bosne, Ilidža",
    bsName: "Vrelo Bosne",
    town: "Ilidža, near Sarajevo",
    kind: "Spring and nature park",
    blurb: "The cold, clear springs of the river Bosna, in a park at the foot of Mount Igman.",
    history: [
      "The river Bosna, which gives the country its name, rises here from a group of springs under Mount Igman. Nearby Ilidža has been known for its waters since Roman times.",
      "The park took its present shape under Austro-Hungarian rule in the late 19th century, when Ilidža became a spa resort. The long avenue that leads to the springs was planted then.",
    ],
    significance: [
      "Vrelo Bosne is a protected natural monument and the favourite day out for people from Sarajevo. Paths and small wooden bridges cross the streams and ponds, which are home to ducks and swans.",
      "The approach is part of the visit: {Velika aleja}, a straight avenue about 3.5 km long lined with plane and chestnut trees, which you can walk, cycle or ride along in a horse-drawn carriage.",
    ],
    visiting: {
      hours: "Open daily from morning until evening. Spring and early summer, when everything is green, are the best seasons.",
      fee: "A small entrance fee is charged at the park gate. A carriage ride along the avenue costs extra; agree the price before you set off.",
      tips: [
        "Take the tram to Ilidža and walk or ride the avenue from there.",
        "Come early in the morning for quiet paths.",
        "Wear comfortable shoes; there are many paths to explore.",
        "Bring a picnic, or eat at one of the restaurants near the springs.",
        "Bring a camera for the springs and the birds.",
      ],
    },
    images: gallery("vrelo-bosne", [
      "The springs at Vrelo Bosne",
      "A stream in the park at Vrelo Bosne",
      "Water and trees at Vrelo Bosne near Sarajevo",
      "A path in the park at Vrelo Bosne",
    ]),
    lat: 43.823,
    lng: 18.269,
    words: [
      ["vrelo", "spring"],
      ["izvor", "source, spring"],
      ["aleja", "avenue"],
      ["fijaker", "horse-drawn carriage"],
      ["konj", "horse"],
      ["labud", "swan"],
      ["patka", "duck"],
      ["šetnja", "walk, stroll"],
    ],
    phrases: [
      ["Gdje je ulaz u park?", "Where is the entrance to the park?"],
      ["Koliko košta vožnja fijakerom?", "How much is a carriage ride?"],
      ["Idemo u šetnju.", "We are going for a walk."],
      ["Voda je hladna i čista.", "The water is cold and clean."],
    ],
  },
  {
    id: "travnik",
    name: "Travnik Fortress",
    bsName: "Stari grad Travnik",
    town: "Travnik",
    kind: "Fortress and old town",
    blurb: "A medieval fortress above the town that was the seat of Bosnia's Ottoman viziers.",
    history: [
      "The fortress was built in the Middle Ages, before the Ottoman conquest, and enlarged afterwards. From 1699 to 1850 Travnik was the capital of Ottoman Bosnia and the seat of its governors; 77 viziers are counted as having ruled from here.",
      "The writer Ivo Andrić, who won the Nobel Prize in Literature in 1961, was born here in 1892. His novel {Travnička hronika} is set in the town in the time of the viziers and the foreign consuls.",
    ],
    significance: [
      "Travnik shows the layers of Bosnian history side by side: a medieval fortress, Ottoman mosques and tombs of the viziers, and Austro-Hungarian buildings. It is the only town in the country with two clock towers.",
      "The town is also known for its food: Travnik cheese from the nearby Vlašić mountain and its own style of ćevapi.",
    ],
    visiting: {
      hours: "The fortress is open during the day, with longer hours in summer than in winter. Museums usually close one day a week; check locally.",
      fee: "The fortress and the Ivo Andrić birth house each charge a small entrance fee (a few KM).",
      tips: [
        "Start at the fortress for the view over the town and the valley.",
        "Visit the birth house of Ivo Andrić, now a museum.",
        "See the painted Šarena džamija, the Coloured Mosque.",
        "Rest by the Plava voda spring, below the fortress.",
        "Try Travnik cheese and ćevapi at a local restaurant.",
      ],
    },
    images: gallery("travnik", [
      "Travnik fortress above the town",
      "View of Travnik",
      "The old town of Travnik",
      "Walls of the fortress in Travnik",
    ]),
    lat: 44.226,
    lng: 17.667,
    words: [
      ["tvrđava", "fortress"],
      ["vezir", "vizier"],
      ["sahat-kula", "clock tower"],
      ["sir", "cheese"],
      ["pisac", "writer"],
      ["rodna kuća", "birth house"],
      ["pogled", "view"],
      ["planina", "mountain"],
    ],
    phrases: [
      ["Gdje je rodna kuća Ive Andrića?", "Where is Ivo Andrić's birth house?"],
      ["Dvije ulaznice, molim.", "Two tickets, please."],
      ["Kakav pogled!", "What a view!"],
      ["Želim probati travnički sir.", "I would like to try Travnik cheese."],
    ],
  },
  {
    id: "jajce",
    name: "Pliva Waterfall, Jajce",
    bsName: "Plivski vodopad",
    town: "Jajce",
    kind: "Waterfall and royal town",
    blurb: "A waterfall about 20 metres high in the middle of a walled medieval town.",
    history: [
      "Jajce was founded in the late 14th century and became the last seat of the medieval Bosnian kings. The kingdom ended here in 1463, when the Ottomans took the town and executed the last king, Stjepan Tomašević.",
      "In November 1943 the wartime council known as AVNOJ met in Jajce and laid the foundations of socialist Yugoslavia, with Bosnia and Herzegovina as one of its republics. The building where it met is now a museum.",
    ],
    significance: [
      "The waterfall, where the river Pliva drops into the Vrbas, is right in the town centre. Above it rise the fortress walls, and below the old town are catacombs cut into the rock.",
      "A few kilometres upstream are the Pliva lakes and a cluster of small wooden watermills, the {mlinčići}.",
    ],
    visiting: {
      hours: "The waterfall can be seen at any time from the bridge and the road. The viewing platform, fortress and museums are open during the day.",
      fee: "The lower viewing platform, the fortress and the catacombs charge small entrance fees (a few KM; check locally).",
      tips: [
        "See the waterfall from both the platform below and the viewpoint across the river.",
        "Climb to the fortress for a view over the roofs and the two rivers.",
        "Visit the catacombs and the AVNOJ museum.",
        "Go out to the Pliva lakes and the old watermills.",
        "Try the local trout.",
        "Late afternoon light is best for photographs of the waterfall.",
      ],
    },
    images: gallery("jajce", [
      "The Pliva waterfall in Jajce",
      "Jajce and its waterfall",
      "View of the town of Jajce",
      "The waterfall below the old town of Jajce",
    ]),
    lat: 44.342,
    lng: 17.271,
    words: [
      ["vodopad", "waterfall"],
      ["jezero", "lake"],
      ["mlin", "mill"],
      ["kralj", "king"],
      ["zid", "wall"],
      ["katakombe", "catacombs"],
      ["pastrmka", "trout"],
      ["vidikovac", "viewpoint"],
    ],
    phrases: [
      ["Kako da dođem do vodopada?", "How do I get to the waterfall?"],
      ["Vodopad je u centru grada.", "The waterfall is in the town centre."],
      ["Koliko je daleko jezero?", "How far is the lake?"],
      ["Imate li pastrmku?", "Do you have trout?"],
    ],
  },
  {
    id: "blagaj",
    name: "Blagaj Tekke",
    bsName: "Tekija u Blagaju",
    town: "Blagaj, near Mostar",
    kind: "Dervish lodge",
    blurb: "A dervish lodge built under a cliff, at the cave where the river Buna comes out of the rock.",
    history: [
      "The {tekija}, a lodge for dervishes, was built in the 16th century, soon after the Ottomans arrived in Herzegovina. It has been repaired and rebuilt several times since, and it remains a place of Sufi worship.",
    ],
    significance: [
      "The setting is what makes Blagaj: a white house with wooden balconies under a cliff some 200 metres high, beside the cave from which the Buna flows out as a full river. The spring is one of the strongest in Europe.",
      "The building joins Ottoman house architecture with the landscape of Herzegovina, and it is one of the best-known Sufi sites in the country.",
    ],
    visiting: {
      hours: "Open daily during the day, with shorter hours in winter.",
      fee: "A small entrance fee is charged (a few KM). A short boat ride into the mouth of the cave costs extra; check locally.",
      tips: [
        "Dress modestly and take off your shoes before going in.",
        "Take the small boat into the cave at the source of the river.",
        "Cross the footbridge for the best photograph of the house and the cliff.",
        "Eat fresh trout at one of the restaurants on the river.",
        "Come early in the morning, before the tour groups from Mostar.",
        "Spring, when the river is high and the valley green, is the best season.",
      ],
    },
    images: gallery("blagaj", [
      "The dervish lodge at Blagaj under the cliff",
      "Blagaj tekke beside the river Buna",
      "The source of the Buna at Blagaj",
      "View of the tekke and the river at Blagaj",
    ]),
    lat: 43.256,
    lng: 17.885,
    words: [
      ["tekija", "dervish lodge"],
      ["derviš", "dervish"],
      ["stijena", "cliff, rock"],
      ["pećina", "cave"],
      ["čamac", "boat"],
      ["riba", "fish"],
      ["mir", "peace, quiet"],
      ["cipele", "shoes"],
    ],
    phrases: [
      ["Mogu li ući?", "May I come in?"],
      ["Trebam li skinuti cipele?", "Do I need to take off my shoes?"],
      ["Koliko košta vožnja čamcem?", "How much is a boat ride?"],
      ["Ovdje je vrlo mirno.", "It is very peaceful here."],
    ],
  },
];

export const PLACE_BY_ID = new Map(places.map((place) => [place.id, place]));
