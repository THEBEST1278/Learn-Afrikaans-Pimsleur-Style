// Afrikaans sounds and spelling, for the Sounds tab: long and short vowels, two letters for one sound, the
// consonants that surprise (g, v, w, j, -tjie), and the small things: 'n, the roofs and dots, the double nie.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Afrikaans voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Long and short",
        items: [
          S("aa", "vowel", "aa, a", "maan", "ah", "A long ah, as in father. It is written double, or single at the end of a syllable: maan, moon; ma-ne, moons", ex("Ek gaan.", "I'm going."), ["aa"]),
          S("a", "vowel", "a", "man", "a", "A short a, close to the u of cup. One letter between consonants is always short", ex("Dankie!", "Thank you!")),
          S("ee", "vowel", "ee, e", "meer", "eeh", "It starts as the ee of see and glides into a small uh, a bit like ear", ex("Een tee, asseblief.", "One tea, please."), ["ee"]),
          S("e", "vowel", "e", "bed", "e", "A short e, as in bed. Without strength it is only uh, as at the end of goeie", ex("Ek weet.", "I know.")),
          S("oo", "vowel", "oo, o", "brood", "ooh", "It starts as the oo of moon and glides into a small uh, a bit like poor", ex("Goeie môre!", "Good morning!"), ["ô"]),
          S("i", "vowel", "i", "is", "uh", "The short i is not the i of sit but a small uh. Is sounds like us, and dit like dut", ex("Ek is hier.", "I'm here.")),
        ],
      },
      {
        key: "pairs", title: "Sounds 2 · Two letters, one sound",
        items: [
          S("ie", "vowel", "ie", "vier", "ee", "Ie is ee, short and clear", ex("Asseblief.", "Please.")),
          S("oe", "vowel", "oe", "boek", "oo", "Oe is the oo of book. Never oh", ex("Hoe gaan dit?", "How are you?")),
          S("ui", "vowel", "ui, y, ei", "huis", "ay", "Y and ei are close to the ay of day. Ui is the same with rounded lips: huis, house; my, my", ex("My huis.", "My house."), ["ui", "y"]),
          S("ou", "vowel", "ou", "oud", "oh", "Ou is close to the oh of oh no: oud, old; koud, cold", ex("Dis koud.", "It's cold.")),
          S("eu", "vowel", "eu", "seun", "eeh", "Ee with rounded lips: seun, a son; deur, a door", ex("My seun.", "My son.")),
          S("uu", "vowel", "uu, u", "uur", "ew", "Ee with your lips rounded for oo, as in French. It is also the polite you, u", ex("En met u?", "And you?"), ["u"]),
          S("aai", "vowel", "aai, ooi", "mooi", "igh, oy", "Aai is the igh of high, and ooi the oy of boy. The word for pretty is mooi", ex("Dis mooi.", "It's pretty."), ["ooi"]),
        ],
      },
      {
        key: "cons", title: "Sounds 3 · Consonants that surprise",
        items: [
          S("g", "cons", "g", "goed", "kh", "G is a scrape at the back of the throat, the ch of Scottish loch. It is everywhere, so enjoy it", ex("Goed, dankie.", "Fine, thanks.")),
          S("v", "cons", "v", "vis", "f", "V is f: vis is fish, and vier is four", ex("Vyf.", "Five.")),
          S("w", "cons", "w", "water", "v", "W is v: water is vah-ter, and wyn is vayn", ex("Rooi wyn.", "Red wine.")),
          S("j", "cons", "j", "ja", "y", "J is y, as in yes", ex("Ja!", "Yes!")),
          S("tjie", "cons", "-tjie, -djie", "bietjie", "kee", "The little ending is said key: bietjie, a little, is bee-key; kaartjie, a ticket, is kahr-key", ex("'n Bietjie.", "A little."), ["tjie"]),
          S("end", "cons", "-d, -b", "goed", "t", "At the end of a word d is t and b is p, as in German", ex("Hand.", "A hand."), ["d"]),
          S("r", "cons", "r", "rooi", "r", "R is a tap or a short roll of the tongue, and it is always said", ex("Reguit.", "Straight ahead.")),
        ],
      },
      {
        key: "special", title: "Sounds 4 · Small things, always there",
        items: [
          S("n", "spell", "'n", "'n man", "uh", "'n is a and an: only a little uh. It comes from een, one, and never takes a capital", ex("'n Koffie.", "A coffee."), ["'n"]),
          S("hats", "spell", "ê, ô, ë", "môre", "eh, oh", "A roof makes the vowel long and open: sê, to say; môre, morning. Two dots only say: new syllable. Reën, rain, is ree-un", ex("Dit reën.", "It's raining."), ["ë"]),
          S("niks", "spell", "nie … nie", "nie", "nee", "Not comes twice: after the verb, and at the very end. It is the sound every Afrikaans sentence with no in it goes home to", ex("Ek weet nie.", "I don't know."), ["nie"]),
          S("stress", "spell", "1-2-3", "middag", "1-2-3", "The first syllable is mostly the strong one, but not after ge, be and ver, and not in words from French and Latin: the guide shows it in capitals", ex("Ek verstaan.", "I understand."), ["aa"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
