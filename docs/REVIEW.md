# Checking the Afrikaans: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday standard Afrikaans: *u* with strangers and older people, *jy* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Dankie* → *DUNG-kee*). It is made by rules in [app/lang.js](../app/lang.js): correct a strong syllable in the `STRESS` table there, or a whole word in `SAID`.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the whole course | relaxed, everyday Afrikaans: anything that sounds like Dutch, or like a textbook? |
| `u` and `jy` | would you really say *u* in all these places, or *jy*? |
| `speak-english`, `do-you-have` | *Praat u Engels?*, *Het u water?*: natural in a shop? |
| `atm` | *kitsbank*, or *OTM*? |
| `now-now` | the explanation of *nou-nou* and *netnou* |
| `like-coffee`, `i-like-it` | *Ek is lief vir koffie*, *Ek hou daarvan* |
| `bored` | *Ek is verveeld*: right? |
| `dont-say` | *Jy speel seker!* |
| `god-willing`, `god-bless`, `blessing-food`, `christmas` | The faith unit: *As die Here wil*, *Mag God u seën*, *Seën, Heer, hierdie ete*, *Geseënde Kersfees*. Is it what believers say today? |
| `story-over` | the usual end of a fairy tale? |
| *eu* and *ui* in the guide | *eeh* and *ay*: good enough for a beginner? |
| `jakob`, `pierewiet`, `sarie` (songs) | The words as they are usually sung? |
| `stem` | The Afrikaans lines of the anthem, checked against the official text? |
| `psalm` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
