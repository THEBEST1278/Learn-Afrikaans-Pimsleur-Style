// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Afrikaans, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "asseblief": { en: "please", parts: [["as", null, "if"], ["'t", null, "it"], ["u", null, "you"], ["belief", null, "pleases"]], note: "If it pleases you: the same thought as French s’il vous plaît." },
  "totsiens": { en: "goodbye", parts: [["tot", null, "until"], ["siens", null, "seeing"]] },
  "baie": { en: "very, much", parts: [["banyak", null, "many (Malay)"]], note: "From the Malay of the people who were brought to the Cape in the 1600s and 1700s." },
  "jammer": { en: "sorry", parts: [["jammer", null, "misery, a pity"]] },
  "hoeveel": { en: "how much", parts: [["hoe", null, "how"], ["veel", null, "much"]] },
  "dertien": { en: "thirteen", parts: [["der", null, "three"], ["tien", null, "ten"]] },
  "duisend": { en: "a thousand", parts: [["duisend", null, "a thousand"]], note: "English thousand is the same word." },
  "goedkoop": { en: "cheap", parts: [["goed", null, "good"], ["koop", null, "buy"]], note: "A good buy. English cheap is the same koop." },
  "kleingeld": { en: "change, coins", parts: [["klein", null, "small"], ["geld", null, "money"]] },
  "rand": { en: "rand", parts: [["rand", null, "an edge, a ridge"]], note: "The money is named after a ridge of hills where gold was found." },
  "kitsbank": { en: "a cash machine", parts: [["kits", null, "an instant"], ["bank", null, "a bank"]] },
  "hoekom": { en: "why", parts: [["hoe", null, "how"], ["kom", null, "come"]], note: "How come?" },
  "spyskaart": { en: "a menu", parts: [["spys", null, "food"], ["kaart", null, "a card"]] },
  "genoeg": { en: "enough", parts: [["ge", null, "(together)"], ["noeg", null, "enough"]], note: "English enough began with the same ge." },
  "gesondheid": { en: "cheers", parts: [["gesond", null, "healthy"], ["heid", null, "-ness"]], note: "Healthiness!" },
  "braai": { en: "a barbecue", parts: [["braden", null, "to roast (Dutch)"]] },
  "biltong": { en: "dried meat", parts: [["bil", null, "a rump"], ["tong", null, "a tongue"]], note: "Cut from the rump, in the shape of a tongue." },
  "roomys": { en: "ice cream", parts: [["room", null, "cream"], ["ys", null, "ice"]], note: "Ice cream, back to front." },
  "sambreel": { en: "an umbrella", parts: [["sombreiro", null, "a hat for shade (Portuguese)"]], note: "Portuguese sailors brought the word to the East, and it came back round the Cape." },
  "kabelkar": { en: "a cable car", parts: [["kabel", null, "a cable"], ["kar", null, "a cart"]] },
  "bakkie": { en: "a pick-up; a bowl", parts: [["bak", null, "a bowl, a box"], ["kie", null, "little"]] },
  "uitgang": { en: "a way out", parts: [["uit", null, "out"], ["gang", null, "a going"]] },
  "ingang": { en: "a way in", parts: [["in", null, "in"], ["gang", null, "a going"]] },
  "bespreking": { en: "a reservation", parts: [["bespreek", null, "to talk about"], ["ing", null, "-ing"]] },
  "ontbyt": { en: "breakfast", parts: [["ont", null, "(begin)"], ["byt", null, "to bite"]], note: "The first bite." },
  "handdoek": { en: "a towel", parts: [["hand", null, "a hand"], ["doek", null, "a cloth"]] },
  "lugversorging": { en: "air conditioning", parts: [["lug", null, "air"], ["versorg", null, "to care for"], ["ing", null, "-ing"]] },
  "hysbak": { en: "a lift", parts: [["hys", null, "to hoist"], ["bak", null, "a box"]] },
  "onderwyser": { en: "a teacher", parts: [["onder", null, "among"], ["wys", null, "to show"], ["er", null, "-er"]], note: "The one who shows." },
  "ouma": { en: "a grandmother", parts: [["ou", null, "old"], ["ma", null, "mum"]] },
  "oupa": { en: "a grandfather", parts: [["ou", null, "old"], ["pa", null, "dad"]] },
  "oormôre": { en: "the day after tomorrow", parts: [["oor", null, "over"], ["môre", null, "tomorrow"]] },
  "donderdag": { en: "Thursday", parts: [["donder", null, "thunder"], ["dag", null, "a day"]], note: "Thor’s day." },
  "saterdag": { en: "Saturday", parts: [["Saturnus", null, "Saturn"], ["dag", null, "a day"]] },
  "halfvier": { en: "half past three", parts: [["half", null, "half"], ["vier", null, "four"]], note: "Halfway to four." },
  "oomblik": { en: "a moment", parts: [["oog", null, "an eye"], ["blik", null, "a glance"]], note: "The glance of an eye." },
  "hartseer": { en: "sad", parts: [["hart", null, "a heart"], ["seer", null, "sore"]], note: "Heart sore." },
  "hoofpyn": { en: "a headache", parts: [["hoof", null, "a head"], ["pyn", null, "pain"]] },
  "boodskap": { en: "a message", parts: [["bode", null, "a messenger"], ["skap", null, "-ship"]] },
  "apteek": { en: "a pharmacy", parts: [["apothēkē", null, "a storehouse (Greek)"]] },
  "wingerd": { en: "a vineyard", parts: [["wyn", null, "wine"], ["gaard", null, "a yard"]], note: "The same two words as vineyard." },
  "kombuis": { en: "a kitchen", parts: [["kombuis", null, "a ship’s kitchen (Dutch)"]], note: "The first kitchen words at the Cape came ashore from the ships." },
  "stoep": { en: "a veranda", parts: [["stoep", null, "a doorstep (Dutch)"]], note: "New York got its stoop from the same Dutch word." },
  "pasop": { en: "careful!", parts: [["pas", null, "watch"], ["op", null, "up"]] },
  "beurtkrag": { en: "load shedding", parts: [["beurt", null, "a turn"], ["krag", null, "power"]], note: "Power by turns." },
  "rekenaar": { en: "a computer", parts: [["reken", null, "to count"], ["aar", null, "-er"]], note: "The counting one." },
  "klaarmaak": { en: "to finish", parts: [["klaar", null, "ready"], ["maak", null, "to make"]] },
  "gunstelingstad": { en: "a favourite city", parts: [["gunsteling", null, "a favourite"], ["stad", null, "a city"]] },
  "dieselfde": { en: "the same", parts: [["die", null, "the"], ["selfde", null, "same"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "gang", en: "a going", words: [["uitgang", null, "an exit"], ["ingang", null, "an entrance"], ["ondergang", null, "a downfall"], ["gaan", null, "to go"]] },
  { root: "werk", en: "work", words: [["werk", null, "to work, work"], ["werker", null, "a worker"], ["huiswerk", null, "homework"], ["werkloos", null, "out of work"]] },
  { root: "huis", en: "a house", words: [["huis toe", null, "home"], ["tuis", null, "at home"], ["huiswerk", null, "homework"], ["hospitaal", null, "a hospital"], ["huisgesin", null, "a household"]] },
  { root: "-tjie, -kie", en: "little and dear", words: [["bietjie", null, "a little bit"], ["kaartjie", null, "a ticket"], ["soentjie", null, "a kiss"], ["bakkie", null, "a pick-up"], ["meisie", null, "a girl"], ["katjie", null, "a kitten"]] },
  { root: "-heid", en: "-ness, -hood", words: [["gesondheid", null, "health"], ["vryheid", null, "freedom"], ["waarheid", null, "truth"], ["skoonheid", null, "beauty"]] },
  { root: "hoof, kop", en: "a head", words: [["hoofpyn", null, "a headache"], ["hoofstad", null, "a capital city"], ["skoolhoof", null, "a head teacher"]] },
  { root: "from Malay", en: "words from the Cape", words: [["baie", null, "very, much"], ["piesang", null, "a banana"], ["blatjang", null, "chutney"], ["bobotie", null, "spiced mince"], ["rottang", null, "rattan"]] },
  { root: "from Khoekhoe", en: "the first people of the Cape", words: [["gogga", null, "an insect"], ["Karoo", null, "the dry land"], ["dagga", null, "cannabis"], ["kierie", null, "a walking stick"]] },
  { root: "words Afrikaans gave the world", en: "from South Africa", words: [["trek", null, "a long, hard journey"], ["veld", null, "open grassland"], ["aardvark", null, "an earth pig"], ["wildebeest", null, "a wild beast"], ["meerkat", null, "a small mongoose: a lake cat"]] },
  { root: "English cousins", en: "the same old words", words: [["water", null, "water"], ["hand", null, "a hand"], ["warm", null, "warm"], ["wind", null, "wind"], ["winter", null, "winter"], ["somer", null, "summer"], ["ses", null, "six"], ["melk", null, "milk"], ["brood", null, "bread"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
