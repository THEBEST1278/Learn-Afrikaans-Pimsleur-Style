// Afrikaans's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Afrikaans builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Afrikaans, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'verb', title: 'One verb for everyone', note: 'The verb never changes. Only a word in front says who.',
      words: [W('ek werk', 'I work'), W('jy werk', 'you work'), W('hy werk', 'he works'), W('sy werk', 'she works'), W('ons werk', 'we work'), W('julle werk', 'you all work'), W('hulle werk', 'they work')] },
    { key: 'not', title: 'Not, twice', note: 'Nie comes after the verb, and once more at the end. If the first is already at the end, one is enough.',
      words: [W('ek weet', 'I know'), W('ek weet nie', 'I don’t know'), W('ek het tyd', 'I have time'), W('ek het nie tyd nie', 'I don’t have time'), W('dis waar', 'it’s true'), W('dis nie waar nie', 'it isn’t true')] },
    { key: 'dont', title: 'Don’t!', note: 'Moenie, must not, in front, and nie at the end.',
      words: [W('kom!', 'come!'), W('moenie kom nie!', 'don’t come!'), W('wag!', 'wait!'), W('moenie wag nie!', 'don’t wait!')] },
    { key: 'past', title: 'Yesterday', note: 'Het, and ge on the front of the verb. After be, ver and ont there is no ge.',
      words: [W('ek werk', 'I work'), W('ek het gewerk', 'I worked'), W('ek eet', 'I eat'), W('ek het geëet', 'I ate'), W('ek vergeet', 'I forget'), W('ek het vergeet', 'I forgot')] },
    { key: 'future', title: 'Tomorrow', note: 'Gaan is going to, sal is will, and the verb waits at the end.',
      words: [W('ek leer', 'I learn'), W('ek gaan leer', 'I’m going to learn'), W('ek kom', 'I come'), W('ek sal kom', 'I will come'), W('ek sal nie kom nie', 'I won’t come')] },
    { key: 'end', title: 'The second verb goes last', note: 'After want, can and must, the other verb goes to the end of the sentence.',
      words: [W('ek wil koffie drink', 'I want to drink coffee'), W('kan ek met ’n kaart betaal?', 'can I pay by card?'), W('ek moet huis toe gaan', 'I have to go home')] },
    { key: 'ask', title: 'Asking', note: 'Turn the verb and the person round.',
      words: [W('u praat', 'you speak'), W('praat u?', 'do you speak?'), W('jy het', 'you have'), W('het jy?', 'do you have?'), W('dis ver', 'it’s far'), W('is dit ver?', 'is it far?')] },
    { key: 'plural', title: 'More than one', note: 'Mostly e on the end, or s after a weak syllable.',
      words: [W('dag', 'a day'), W('dae', 'days'), W('boek', 'a book'), W('boeke', 'books'), W('kamer', 'a room'), W('kamers', 'rooms'), W('kaartjie', 'a ticket'), W('kaartjies', 'tickets')] },
    { key: 'small', title: 'Little and dear', note: 'Afrikaans makes everything small and dear: tjie, kie, pie or jie, all said with ee at the end.',
      words: [W('kaart', 'a card, a map'), W('kaartjie', 'a ticket'), W('hond', 'a dog'), W('hondjie', 'a little dog'), W('boom', 'a tree'), W('boompie', 'a little tree'), W('boek', 'a book'), W('boekie', 'a little book')] },
    { key: 'own', title: 'Whose is it?', note: 'Se between two names does the work of our apostrophe s. The two words are twins.',
      words: [W('Anna se huis', 'Anna’s house'), W('my broer se motor', 'my brother’s car'), W('my ma se koffie', 'my mum’s coffee')] },
    { key: 'owner', title: 'My, your, his', note: 'Owners are short words.',
      words: [W('my huis', 'my house'), W('jou huis', 'your house (to a friend)'), W('u huis', 'your house (politely)'), W('sy huis', 'his house'), W('haar huis', 'her house'), W('ons huis', 'our house')] },
    { key: 'toe', title: 'Going there', note: 'Toe at the end says where to. A town can take na in front instead.',
      words: [W('huis toe', 'home'), W('kerk toe', 'to church'), W('see toe', 'to the sea'), W('skool toe', 'to school'), W('na Kaapstad', 'to Cape Town')] },
    { key: 'more', title: 'More and most', note: 'Er, and ste, as in English. As is than.',
      words: [W('groot', 'big'), W('groter', 'bigger'), W('grootste', 'biggest'), W('goed', 'good'), W('beter', 'better'), W('beste', 'best'), W('groter as', 'bigger than')] },
    { key: 'glue', title: 'Words in a chain', note: 'Two or three words join into one. Read them from the back.',
      words: [W('hoofpyn', 'a headache'), W('busstasie', 'a bus station'), W('kerkklok', 'a church bell'), W('handdoek', 'a towel'), W('roomys', 'ice cream')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'aa-1', kind: 'aa', title: 'man or maan', words: [W('man', 'a man'), W('maan', 'a moon')] },
    { key: 'aa-2', kind: 'aa', title: 'tak or taak', words: [W('tak', 'a branch'), W('taak', 'a task')] },
    { key: 'aa-3', kind: 'aa', title: 'lat or laat', words: [W('lat', 'a stick'), W('laat', 'late')] },
    { key: 'oo-1', kind: 'oo', title: 'boor or boer', words: [W('boor', 'a drill'), W('boer', 'a farmer')] },
    { key: 'oo-2', kind: 'oo', title: 'room or roem', words: [W('room', 'cream'), W('roem', 'fame')] },
    { key: 'oo-3', kind: 'oo', title: 'brood or broed', words: [W('brood', 'bread'), W('broed', 'to brood')] },
    { key: 'ee-1', kind: 'ee', title: 'meer or mier', words: [W('meer', 'more'), W('mier', 'an ant')] },
    { key: 'ee-2', kind: 'ee', title: 'veer or vier', words: [W('veer', 'a feather'), W('vier', 'four')] },
    { key: 'ee-3', kind: 'ee', title: 'sees or sies', words: [W('sees', 'seas'), W('sies', 'yuck!')] },
    { key: 'vw-1', kind: 'vw', title: 'vat or wat', words: [W('vat', 'to take'), W('wat', 'what')] },
    { key: 'vw-2', kind: 'vw', title: 'vas or was', words: [W('vas', 'tight'), W('was', 'was')] },
    { key: 'vw-3', kind: 'vw', title: 'vis or wis', words: [W('vis', 'a fish'), W('wis', 'knew')] },
    { key: 'ou-1', kind: 'ou', title: 'trui or trou', words: [W('trui', 'a jersey'), W('trou', 'to marry')] },
    { key: 'ou-2', kind: 'ou', title: 'buit or bout', words: [W('buit', 'loot'), W('bout', 'a bolt')] },
  ];
  const KINDS = { aa: 'a or aa', oo: 'oo or oe', ee: 'ee or ie', vw: 'v or w', ou: 'ui or ou' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
