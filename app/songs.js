// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Afrikaans), en (meaning), gloss: [English, Afrikaans] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jakob",
    title: "Vader Jakob",
    titleEn: "Father Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Vader Jakob Afrikaans kinderliedjie"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "Vader Jakob, Vader Jakob", en: "Father Jacob, Father Jacob", gloss: [["Father", "Vader"], ["Jacob", "Jakob"]] },
        { th: "slaap jy nog? slaap jy nog?", en: "are you still sleeping? are you still sleeping?", gloss: [["sleeping", "slaap"], ["you", "jy"], ["still", "nog"]] },
        { th: "hoor hoe lui die kerkklok", en: "hear how the church bell rings", gloss: [["hear", "hoor"], ["how", "hoe"], ["rings", "lui"], ["the church bell", "die kerkklok"]] },
        { th: "ding dong del! ding dong del!", en: "ding dong dell! ding dong dell!", gloss: [["ding", "ding"], ["dong", "dong"], ["dell", "del"]] },
      ] },
    ],
    words: [
      { id: "song-still-sleep", en: "are you still sleeping?", th: "Slaap jy nog?" },
      { id: "song-church-bell", en: "the church bell", th: "Die kerkklok." },
      { id: "song-hear", en: "hear! listen!", th: "Hoor!" },
    ],
  },
  {
    id: "pierewiet",
    title: "Jan Pierewiet",
    titleEn: "Jan Pierewiet",
    artist: "Traditional · a dance song",
    source: yt("Jan Pierewiet volksliedjie"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A song for dancing in the kitchen and at weddings. Jan stands still, and a couple says good morning, with a kiss and a pot of coffee.",
    sections: [
      { name: "Song", lines: [
        { th: "Jan Pierewiet, Jan Pierewiet, Jan Pierewiet, staan stil", en: "Jan Pierewiet, Jan Pierewiet, Jan Pierewiet, stand still", gloss: [["Jan", "Jan"], ["Pierewiet", "Pierewiet"], ["stand still", "staan stil"]] },
        { th: "goeie môre, my vrou", en: "good morning, my wife", gloss: [["good morning", "goeie môre"], ["my wife", "my vrou"]] },
        { th: "hier’s ’n soentjie vir jou", en: "here’s a kiss for you", gloss: [["here’s", "hier’s"], ["a kiss", "’n soentjie"], ["for you", "vir jou"]] },
        { th: "goeie môre, my man", en: "good morning, my husband", gloss: [["good morning", "goeie môre"], ["my husband", "my man"]] },
        { th: "daar’s koffie in die kan", en: "there’s coffee in the pot", gloss: [["there’s", "daar’s"], ["coffee", "koffie"], ["in the pot", "in die kan"]] },
      ] },
    ],
    words: [
      { id: "song-kiss", en: "a little kiss", th: "'n Soentjie." },
      { id: "song-stand-still", en: "stand still!", th: "Staan stil!" },
      { id: "song-coffee-pot", en: "there's coffee in the pot", th: "Daar is koffie in die kan." },
    ],
  },
  {
    id: "sarie",
    title: "Sarie Marais",
    titleEn: "Sarie Marais",
    artist: "Traditional · words written down by J. P. Toerien",
    source: yt("Sarie Marais Afrikaans volksliedjie"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The best-known Afrikaans song there is. A man far from home in the war of 1899 to 1902 thinks of the girl among the mealies, the maize, by the thorn tree. Even the Royal Marines march to it.",
    sections: [
      { name: "Verse", lines: [
        { th: "my Sarie Marais is so ver van my hart", en: "my Sarie Marais is so far from my heart", gloss: [["my", "my"], ["so far", "so ver"], ["from", "van"], ["heart", "hart"]] },
        { th: "maar ek hoop om haar weer te sien", en: "but I hope to see her again", gloss: [["but", "maar"], ["I hope", "ek hoop"], ["her", "haar"], ["again", "weer"], ["to see", "te sien"]] },
        { th: "sy het in die wyk van die Mooirivier gewoon", en: "she lived in the district of the Mooi River", gloss: [["she", "sy"], ["lived", "gewoon"], ["in the district", "in die wyk"], ["of the", "van die"], ["Mooi River", "Mooirivier"]] },
        { th: "nog voor die oorlog het begin", en: "even before the war began", gloss: [["even before", "nog voor"], ["the war", "die oorlog"], ["began", "het begin"]] },
      ] },
      { name: "Chorus", lines: [
        { th: "o bring my terug na die ou Transvaal", en: "oh, bring me back to the old Transvaal", gloss: [["bring", "bring"], ["me", "my"], ["back", "terug"], ["to", "na"], ["old", "ou"], ["Transvaal", "Transvaal"]] },
        { th: "daar waar my Sarie woon", en: "there where my Sarie lives", gloss: [["there", "daar"], ["where", "waar"], ["my", "my"], ["Sarie", "Sarie"], ["lives", "woon"]] },
        { th: "daar onder in die mielies by die groen doringboom", en: "down there in the mealies by the green thorn tree", gloss: [["there", "daar"], ["down", "onder"], ["in the mealies", "in die mielies"], ["by the", "by die"], ["green", "groen"], ["thorn tree", "doringboom"]] },
        { th: "daar woon my Sarie Marais", en: "there lives my Sarie Marais", gloss: [["there", "daar"], ["lives", "woon"], ["my", "my"]] },
      ] },
    ],
    words: [
      { id: "song-heart", en: "my heart", th: "My hart." },
      { id: "song-hope", en: "I hope to see you again", th: "Ek hoop om jou weer te sien." },
      { id: "song-maize", en: "maize", th: "Mielies." },
      { id: "song-back", en: "bring me back", th: "Bring my terug." },
      { id: "song-war", en: "the war", th: "Die oorlog." },
    ],
  },
  {
    id: "stem",
    title: "Uit die blou van onse hemel",
    titleEn: "From the blue of our heaven",
    artist: "C. J. Langenhoven, 1918 · M. L. de Villiers",
    source: yt("Uit die blou van onse hemel volkslied"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The anthem of South Africa is sung in five languages, one after the other: Xhosa, Zulu, Sesotho, Afrikaans and English. These four lines are the Afrikaans ones.",
    sections: [
      { name: "Verse", lines: [
        { th: "uit die blou van onse hemel", en: "from the blue of our heaven", gloss: [["from", "uit"], ["the blue", "die blou"], ["of", "van"], ["our", "onse"], ["heaven", "hemel"]] },
        { th: "uit die diepte van ons see", en: "from the depth of our sea", gloss: [["from", "uit"], ["the depth", "die diepte"], ["of", "van"], ["our", "ons"], ["sea", "see"]] },
        { th: "oor ons ewige gebergtes", en: "over our eternal mountains", gloss: [["over", "oor"], ["our", "ons"], ["eternal", "ewige"], ["mountains", "gebergtes"]] },
        { th: "waar die kranse antwoord gee", en: "where the cliffs give answer", gloss: [["where", "waar"], ["the cliffs", "die kranse"], ["answer", "antwoord"], ["give", "gee"]] },
      ] },
    ],
    words: [
      { id: "song-heaven", en: "heaven; the sky", th: "Die hemel." },
      { id: "song-answer", en: "give me an answer", th: "Gee my antwoord." },
      { id: "song-deep", en: "the sea is deep", th: "Die see is diep." },
    ],
  },
  {
    id: "psalm",
    title: "Die Here is my herder",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Afrikaans, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "die Here is my herder", en: "the Lord is my shepherd", gloss: [["the Lord", "die Here"], ["is", "is"], ["my", "my"], ["shepherd", "herder"]] },
        { th: "ek kom niks kort nie", en: "I lack nothing", gloss: [["I", "ek"], ["lack", "kom"], ["nothing", "niks"]] },
        { th: "hy laat my rus in groen weivelde", en: "he lets me rest in green pastures", gloss: [["he", "hy"], ["lets", "laat"], ["me", "my"], ["rest", "rus"], ["in", "in"], ["green", "groen"], ["pastures", "weivelde"]] },
        { th: "hy lei my na stil water", en: "he leads me to quiet water", gloss: [["he", "hy"], ["leads", "lei"], ["me", "my"], ["to", "na"], ["quiet", "stil"], ["water", "water"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Die Here." },
      { id: "song-shepherd", en: "a shepherd", th: "'n Herder." },
      { id: "song-nothing", en: "I lack nothing", th: "Ek kom niks kort nie." },
      { id: "song-quiet", en: "quiet, still", th: "Stil." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
