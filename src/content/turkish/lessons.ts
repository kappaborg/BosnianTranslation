import type { Exercise } from "@/lib/types";
import type { TrLesson, TrLine, TrWord } from "@/lib/turkish/types";

/*
 * The Turkish lessons. Each has eight words, a four-line dialogue and a short practice set.
 * Audio: the last argument of w() and l(), and `audio` on an exercise, name a clip in
 * public/audio/tr: <clip>.webm / <clip>.m4a, plus <clip>.slow.* for the slow reading.
 * In "listen" exercises `parts` splits the answer into [stem] and [suffix, suffix id] pieces
 * (ids from content/turkish/morphology.ts), so a wrong answer can be explained suffix by suffix.
 */
const w = (id: string, tr: string, en: string, audio: string): TrWord => ({ id, tr, en, audio });
const l = (who: string, tr: string, en: string, audio: string): TrLine => ({ who, tr, en, audio });
const lesson = (id: string, unit: string, trTitle: string, title: string, words: TrWord[], dialogue: TrLine[], exercises: Exercise[]): TrLesson => ({
  id, unit, trTitle, title, words, dialogue, exercises,
});

export const LESSONS: TrLesson[] = [
  lesson("a1-u01-l01", "a1-u01", "Merhaba!", "First greetings", [
    w("merhaba", "merhaba", "hello", "merhaba"),
    w("gunaydin", "günaydın", "good morning", "gunaydin"),
    w("ev", "ev", "house", "ev"),
    w("su", "su", "water", "su"),
    w("kitap", "kitap", "book", "kitap"),
    w("araba", "araba", "car", "araba"),
    w("nasilsin", "nasılsın", "how are you?", "nasilsin"),
    w("tesekkurler", "teşekkürler", "thank you", "tesekkurler"),
  ], [
    l("Ayşe", "Merhaba!", "Hello!", "a1-u01-l01-d1"),
    l("Mert", "Merhaba! Günaydın!", "Hello! Good morning!", "a1-u01-l01-d2"),
    l("Ayşe", "Nasılsın?", "How are you?", "a1-u01-l01-d3"),
    l("Mert", "İyiyim, teşekkürler!", "I'm fine, thanks!", "a1-u01-l01-d4"),
  ], [
    { t: "choice", q: "Listen. What does {günaydın} mean?", audio: "gunaydin", options: ["good morning", "good night", "thank you"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["ev", "house"], ["su", "water"], ["kitap", "book"], ["araba", "car"]] },
    { t: "listen", q: "Type what you hear.", audio: "gunaydin", a: "günaydın", parts: [["günaydın"]] },
    { t: "listen", q: "Type what you hear — watch the suffixes.", audio: "evlerimizden", a: "evlerimizden", parts: [["ev"], ["ler", "PL"], ["imiz", "POSS.1PL"], ["den", "ABL"]] },
  ]),
  lesson("a1-u01-l02", "a1-u01", "Nerede?", "Where is it?", [
    w("kalem", "kalem", "pen", "kalem"),
    w("canta", "çanta", "bag", "canta"),
    w("masa", "masa", "table", "masa"),
    w("kapi", "kapı", "door", "kapi"),
    w("pencere", "pencere", "window", "pencere"),
    w("defter", "defter", "notebook", "defter"),
    w("okul", "okul", "school", "okul"),
    w("nerede", "nerede", "where", "nerede"),
  ], [
    l("Ayşe", "Kalem nerede?", "Where's the pen?", "a1-u01-l02-d1"),
    l("Mert", "Kalem çantada.", "The pen is in the bag.", "a1-u01-l02-d2"),
    l("Ayşe", "Peki, çanta nerede?", "Okay — and where's the bag?", "a1-u01-l02-d3"),
    l("Mert", "Çanta masada!", "The bag is on the table!", "a1-u01-l02-d4"),
  ], [
    { t: "choice", q: "Listen. What does {nerede} mean?", audio: "nerede", options: ["where", "here", "what"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["kalem", "pen"], ["masa", "table"], ["kapı", "door"], ["defter", "notebook"]] },
    { t: "listen", q: "Type what you hear — where is it?", audio: "okulda", a: "okulda", parts: [["okul"], ["da", "LOC"]] },
    { t: "listen", q: "Type what you hear — watch the harmony.", audio: "cantada", a: "çantada", parts: [["çanta"], ["da", "LOC"]] },
  ]),
  lesson("a1-u01-l03", "a1-u01", "Benim eşyalarım", "My things", [
    w("telefon", "telefon", "phone", "telefon"),
    w("anahtar", "anahtar", "key", "anahtar"),
    w("para", "para", "money", "para"),
    w("saat", "saat", "watch; hour", "saat"),
    w("ceket", "ceket", "jacket", "ceket"),
    w("ayakkabi", "ayakkabı", "shoe", "ayakkabi"),
    w("goz", "göz", "eye", "goz"),
    w("el", "el", "hand", "el"),
  ], [
    l("Mert", "Telefonum nerede?", "Where's my phone?", "a1-u01-l03-d1"),
    l("Ayşe", "Masada. Anahtarın da orada.", "On the table. Your key is there too.", "a1-u01-l03-d2"),
    l("Mert", "Param nerede?!", "Where's my money?!", "a1-u01-l03-d3"),
    l("Ayşe", "Bilmiyorum. Cekette bak!", "No idea. Check the jacket!", "a1-u01-l03-d4"),
  ], [
    { t: "choice", q: "Listen. What does {anahtar} mean?", audio: "anahtar", options: ["key", "money", "phone"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["telefon", "phone"], ["para", "money"], ["saat", "watch"], ["ayakkabı", "shoe"]] },
    { t: "listen", q: "Type what you hear — whose pen?", audio: "kalemim", a: "kalemim", parts: [["kalem"], ["im", "POSS.1SG"]] },
    { t: "listen", q: "Type what you hear — plural, then possessive.", audio: "gozlerim", a: "gözlerim", parts: [["göz"], ["ler", "PL"], ["im", "POSS.1SG"]] },
  ]),
  lesson("a1-u01-l04", "a1-u01", "Nereye?", "Where to?", [
    w("nereye", "nereye", "where to", "nereye"),
    w("market", "market", "market", "market"),
    w("park", "park", "park", "park"),
    w("sinema", "sinema", "cinema", "sinema"),
    w("deniz", "deniz", "sea", "deniz"),
    w("otobus", "otobüs", "bus", "otobus"),
    w("is", "iş", "work", "is"),
    w("muze", "müze", "museum", "muze"),
  ], [
    l("Ayşe", "Nereye gidiyorsun?", "Where are you going?", "a1-u01-l04-d1"),
    l("Mert", "Markete gidiyorum. Sen?", "I'm going to the market. You?", "a1-u01-l04-d2"),
    l("Ayşe", "Ben parka gidiyorum.", "I'm going to the park.", "a1-u01-l04-d3"),
    l("Mert", "Görüşürüz!", "See you!", "a1-u01-l04-d4"),
  ], [
    { t: "choice", q: "Listen. What does {nereye} mean?", audio: "nereye", options: ["where to", "where", "when"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["market", "market"], ["deniz", "sea"], ["otobüs", "bus"], ["müze", "museum"]] },
    { t: "listen", q: "Type what you hear — to the market.", audio: "markete", a: "markete", parts: [["market"], ["e", "DAT"]] },
    { t: "listen", q: "Type what you hear — plural, then direction.", audio: "evlere", a: "evlere", parts: [["ev"], ["ler", "PL"], ["e", "DAT"]] },
  ]),
  lesson("a1-u01-l05", "a1-u01", "Kaç tane?", "How many?", [
    w("bir", "bir", "one", "bir"),
    w("iki", "iki", "two", "iki"),
    w("uc", "üç", "three", "uc"),
    w("dort", "dört", "four", "dort"),
    w("bes", "beş", "five", "bes"),
    w("kac", "kaç", "how many", "kac"),
    w("tane", "tane", "piece (counter)", "tane"),
    w("cok", "çok", "many; very", "cok"),
  ], [
    l("Mert", "Kaç tane kalem var?", "How many pens are there?", "a1-u01-l05-d1"),
    l("Ayşe", "Üç tane kalem var.", "There are three pens.", "a1-u01-l05-d2"),
    l("Mert", "Peki, kaç kitap?", "And how many books?", "a1-u01-l05-d3"),
    l("Ayşe", "Çok kitap var — beş, altı…", "Lots of books — five, six…", "a1-u01-l05-d4"),
  ], [
    { t: "choice", q: "Listen. What does {kaç} mean?", audio: "kac", options: ["how many", "many", "one"], a: 0, optLang: "en" },
    { t: "match", q: "Match the numbers.", pairs: [["bir", "one"], ["iki", "two"], ["üç", "three"], ["beş", "five"]] },
    { t: "listen", q: "Type what you hear — more than one book.", audio: "kitaplar", a: "kitaplar", parts: [["kitap"], ["lar", "PL"]] },
    { t: "listen", q: "Type what you hear — to the schools.", audio: "okullara", a: "okullara", parts: [["okul"], ["lar", "PL"], ["a", "DAT"]] },
  ]),
  lesson("a1-u02-l01", "a1-u02", "Kimin?", "Whose is it?", [
    w("kimin", "kimin", "whose", "kimin"),
    w("anne", "anne", "mother", "anne"),
    w("baba", "baba", "father", "baba"),
    w("arkadas", "arkadaş", "friend", "arkadas"),
    w("ogretmen", "öğretmen", "teacher", "ogretmen"),
    w("kedi", "kedi", "cat", "kedi"),
    w("kopek", "köpek", "dog", "kopek"),
    w("oda", "oda", "room", "oda"),
  ], [
    l("Mert", "Bu kimin kalemi?", "Whose pen is this?", "a1-u02-l01-d1"),
    l("Ayşe", "O, annenin kalemi.", "That's mom's pen.", "a1-u02-l01-d2"),
    l("Mert", "Peki bu kimin çantası?", "And whose bag is this?", "a1-u02-l01-d3"),
    l("Ayşe", "Arkadaşımın çantası.", "My friend's bag.", "a1-u02-l01-d4"),
  ], [
    { t: "choice", q: "Listen. What does {kimin} mean?", audio: "kimin", options: ["whose", "who", "where"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["anne", "mother"], ["baba", "father"], ["kedi", "cat"], ["köpek", "dog"]] },
    { t: "listen", q: "Type what you hear — mom's.", audio: "annenin", a: "annenin", parts: [["anne"], ["nin", "GEN"]] },
    { t: "listen", q: "Type what you hear — the friend's.", audio: "arkadasin", a: "arkadaşın", parts: [["arkadaş"], ["ın", "GEN"]] },
  ]),
  lesson("a1-u02-l02", "a1-u02", "Dün", "Yesterday", [
    w("gelmek", "gelmek", "to come", "gelmek"),
    w("gitmek", "gitmek", "to go", "gitmek"),
    w("okumak", "okumak", "to read", "okumak"),
    w("yapmak", "yapmak", "to do", "yapmak"),
    w("icmek", "içmek", "to drink", "icmek"),
    w("gormek", "görmek", "to see", "gormek"),
    w("dun", "dün", "yesterday", "dun"),
    w("bugun", "bugün", "today", "bugun"),
  ], [
    l("Ayşe", "Dün nereye gittin?", "Where did you go yesterday?", "a1-u02-l02-d1"),
    l("Mert", "Okula gittim.", "I went to school.", "a1-u02-l02-d2"),
    l("Ayşe", "Ne yaptın?", "What did you do?", "a1-u02-l02-d3"),
    l("Mert", "Kitap okudum. Çay içtim.", "I read a book. I drank tea.", "a1-u02-l02-d4"),
  ], [
    { t: "choice", q: "Listen. What does {dün} mean?", audio: "dun", options: ["yesterday", "today", "tomorrow"], a: 0, optLang: "en" },
    { t: "match", q: "Match the verbs.", pairs: [["gelmek", "to come"], ["gitmek", "to go"], ["okumak", "to read"], ["içmek", "to drink"]] },
    { t: "listen", q: "Type what you hear — he/she read.", audio: "okudu", a: "okudu", parts: [["oku"], ["du", "PAST"]] },
    { t: "listen", q: "Type what you hear — I came.", audio: "geldim", a: "geldim", parts: [["gel"], ["di", "PAST"], ["m", "PAST.1SG"]] },
  ]),
  lesson("a1-u03-l01", "a1-u03", "Şimdi", "What's happening now", [
    w("simdi", "şimdi", "now", "simdi"),
    w("calismak", "çalışmak", "to work / study", "calismak"),
    w("konusmak", "konuşmak", "to speak", "konusmak"),
    w("beklemek", "beklemek", "to wait", "beklemek"),
    w("izlemek", "izlemek", "to watch", "izlemek"),
    w("dinlemek", "dinlemek", "to listen", "dinlemek"),
    w("muzik", "müzik", "music", "muzik"),
    w("televizyon", "televizyon", "television", "televizyon"),
  ], [
    l("Ayşe", "Ne yapıyorsun?", "What are you doing?", "a1-u03-l01-d1"),
    l("Mert", "Müzik dinliyorum.", "I'm listening to music.", "a1-u03-l01-d2"),
    l("Ayşe", "Baban ne yapıyor?", "What's your dad doing?", "a1-u03-l01-d3"),
    l("Mert", "Televizyon izliyor.", "He's watching television.", "a1-u03-l01-d4"),
  ], [
    { t: "choice", q: "Listen. What does {şimdi} mean?", audio: "simdi", options: ["now", "yesterday", "today"], a: 0, optLang: "en" },
    { t: "match", q: "Match the verbs.", pairs: [["çalışmak", "to work"], ["konuşmak", "to speak"], ["izlemek", "to watch"], ["dinlemek", "to listen"]] },
    { t: "listen", q: "Type what you hear — he/she is coming.", audio: "geliyor", a: "geliyor", parts: [["gel"], ["iyor", "PROG"]] },
    { t: "listen", q: "Type what you hear — he/she is doing it.", audio: "yapiyor", a: "yapıyor", parts: [["yap"], ["ıyor", "PROG"]] },
  ]),
  lesson("a1-u03-l02", "a1-u03", "Kim ne yapıyor?", "Who's doing what?", [
    w("kim", "kim", "who", "kim"),
    w("ne", "ne", "what", "ne"),
    w("cay", "çay", "tea", "cay"),
    w("kahve", "kahve", "coffee", "kahve"),
    w("yemek", "yemek", "food; to eat", "yemek"),
    w("ders", "ders", "lesson; class", "ders"),
    w("oyun", "oyun", "game", "oyun"),
    w("spor", "spor", "sport", "spor"),
  ], [
    l("Mert", "Kim çay içiyor?", "Who's drinking tea?", "a1-u03-l02-d1"),
    l("Ayşe", "Annem içiyor. Ben kahve içiyorum.", "My mom is. I'm drinking coffee.", "a1-u03-l02-d2"),
    l("Mert", "Sen ne yapıyorsun?", "What are you doing?", "a1-u03-l02-d3"),
    l("Ayşe", "Ders çalışıyorum.", "I'm studying.", "a1-u03-l02-d4"),
  ], [
    { t: "choice", q: "Listen. What does {kim} mean?", audio: "kim", options: ["who", "whose", "what"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["çay", "tea"], ["kahve", "coffee"], ["ders", "lesson"], ["oyun", "game"]] },
    { t: "listen", q: "Type what you hear — he/she is speaking.", audio: "konusuyor", a: "konuşuyor", parts: [["konuş"], ["uyor", "PROG"]] },
    { t: "listen", q: "Type what you hear — he/she is working.", audio: "calisiyor", a: "çalışıyor", parts: [["çalış"], ["ıyor", "PROG"]] },
  ]),
  lesson("a1-u04-l01", "a1-u04", "Yarın", "Tomorrow", [
    w("yarin", "yarın", "tomorrow", "yarin"),
    w("hafta", "hafta", "week", "hafta"),
    w("tatil", "tatil", "vacation", "tatil"),
    w("sonra", "sonra", "later; after", "sonra"),
    w("belki", "belki", "maybe", "belki"),
    w("aksam", "akşam", "evening", "aksam"),
    w("sabah", "sabah", "morning", "sabah"),
    w("gece", "gece", "night", "gece"),
  ], [
    l("Ayşe", "Yarın ne yapacaksın?", "What will you do tomorrow?", "a1-u04-l01-d1"),
    l("Mert", "Denize gideceğim.", "I'll go to the sea.", "a1-u04-l01-d2"),
    l("Ayşe", "Ben de geleceğim!", "I'll come too!", "a1-u04-l01-d3"),
    l("Mert", "Harika. Sabah erken başlayacağız.", "Great. We'll start early in the morning.", "a1-u04-l01-d4"),
  ], [
    { t: "choice", q: "Listen. What does {yarın} mean?", audio: "yarin", options: ["tomorrow", "yesterday", "now"], a: 0, optLang: "en" },
    { t: "match", q: "Match the times of day.", pairs: [["sabah", "morning"], ["akşam", "evening"], ["gece", "night"], ["hafta", "week"]] },
    { t: "listen", q: "Type what you hear — he/she will come.", audio: "gelecek", a: "gelecek", parts: [["gel"], ["ecek", "FUT"]] },
    { t: "listen", q: "Type what you hear — notice the softened t.", audio: "gidecek", a: "gidecek", parts: [["gid"], ["ecek", "FUT"]] },
  ]),
  lesson("a1-u04-l02", "a1-u04", "Planlar", "Plans", [
    w("baslamak", "başlamak", "to start", "baslamak"),
    w("yuzmek", "yüzmek", "to swim", "yuzmek"),
    w("kosmak", "koşmak", "to run", "kosmak"),
    w("yurumek", "yürümek", "to walk", "yurumek"),
    w("film", "film", "film", "film"),
    w("parti", "parti", "party", "parti"),
    w("konser", "konser", "concert", "konser"),
    w("plaj", "plaj", "beach", "plaj"),
  ], [
    l("Mert", "Hafta sonu ne yapacaksın?", "What will you do this weekend?", "a1-u04-l02-d1"),
    l("Ayşe", "Plajda yüzeceğim. Sen?", "I'll swim at the beach. You?", "a1-u04-l02-d2"),
    l("Mert", "Belki konsere gideceğim.", "Maybe I'll go to a concert.", "a1-u04-l02-d3"),
    l("Ayşe", "Film de başlayacak — parti sonra!", "The film's starting too — party later!", "a1-u04-l02-d4"),
  ], [
    { t: "choice", q: "Listen. What does {başlamak} mean?", audio: "baslamak", options: ["to start", "to stop", "to run"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["yüzmek", "to swim"], ["koşmak", "to run"], ["film", "film"], ["plaj", "beach"]] },
    { t: "listen", q: "Type what you hear — it's starting (the a drops!).", audio: "basliyor", a: "başlıyor", parts: [["başl"], ["ıyor", "PROG"]] },
    { t: "listen", q: "Type what you hear — he/she will read.", audio: "okuyacak", a: "okuyacak", parts: [["oku"], ["yacak", "FUT"]] },
  ]),
  lesson("a1-u05-l01", "a1-u05", "Hayır", "Not this time", [
    w("hayir", "hayır", "no", "hayir"),
    w("evet", "evet", "yes", "evet"),
    w("hic", "hiç", "never; not at all", "hic"),
    w("ama", "ama", "but", "ama"),
    w("neden", "neden", "why", "neden"),
    w("cunku", "çünkü", "because", "cunku"),
    w("yorgun", "yorgun", "tired", "yorgun"),
    w("hasta", "hasta", "sick", "hasta"),
  ], [
    l("Ayşe", "Yarın parka geliyor musun?", "Are you coming to the park tomorrow?", "a1-u05-l01-d1"),
    l("Mert", "Hayır, gelmiyorum. Hastayım.", "No, I'm not coming. I'm sick.", "a1-u05-l01-d2"),
    l("Ayşe", "Neden? Dün de gelmedin.", "Why? You didn't come yesterday either.", "a1-u05-l01-d3"),
    l("Mert", "Çünkü çok yorgunum. Ama yarın geleceğim!", "Because I'm very tired. But I'll come tomorrow!", "a1-u05-l01-d4"),
  ], [
    { t: "choice", q: "Listen. What does {hayır} mean?", audio: "hayir", options: ["no", "yes", "maybe"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["evet", "yes"], ["neden", "why"], ["çünkü", "because"], ["ama", "but"]] },
    { t: "listen", q: "Type what you hear — he/she didn't come.", audio: "gelmedi", a: "gelmedi", parts: [["gel"], ["me", "NEG"], ["di", "PAST"]] },
    { t: "listen", q: "Type what you hear — the e disappears before -iyor!", audio: "gelmiyor", a: "gelmiyor", parts: [["gel"], ["m", "NEG"], ["iyor", "PROG"]] },
  ]),
  lesson("a1-u05-l02", "a1-u05", "İstemiyorum", "I don't want to", [
    w("uyumak", "uyumak", "to sleep", "uyumak"),
    w("istemek", "istemek", "to want", "istemek"),
    w("bilmek", "bilmek", "to know", "bilmek"),
    w("sevmek", "sevmek", "to love; to like", "sevmek"),
    w("erken", "erken", "early", "erken"),
    w("gec", "geç", "late", "gec"),
    w("biraz", "biraz", "a little", "biraz"),
    w("tamam", "tamam", "okay", "tamam"),
  ], [
    l("Mert", "Kahve istiyor musun?", "Do you want coffee?", "a1-u05-l02-d1"),
    l("Ayşe", "Hayır, istemiyorum. Geç oldu.", "No, I don't. It's gotten late.", "a1-u05-l02-d2"),
    l("Mert", "Tamam. Ben de uyumuyorum ama…", "Okay. I'm not sleeping either, but…", "a1-u05-l02-d3"),
    l("Ayşe", "Biraz uyu! Yarın erken başlıyoruz.", "Sleep a little! We start early tomorrow.", "a1-u05-l02-d4"),
  ], [
    { t: "choice", q: "Listen. What does {istemek} mean?", audio: "istemek", options: ["to want", "to know", "to sleep"], a: 0, optLang: "en" },
    { t: "match", q: "Match the Turkish words to their meanings.", pairs: [["uyumak", "to sleep"], ["bilmek", "to know"], ["erken", "early"], ["geç", "late"]] },
    { t: "listen", q: "Type what you hear — I don't want to.", audio: "istemiyorum", a: "istemiyorum", parts: [["iste"], ["m", "NEG"], ["iyor", "PROG"], ["um", "PAST.1SG"]] },
    { t: "listen", q: "Type what you hear — I don't know.", audio: "bilmiyorum", a: "bilmiyorum", parts: [["bil"], ["m", "NEG"], ["iyor", "PROG"], ["um", "PAST.1SG"]] },
  ]),
];
