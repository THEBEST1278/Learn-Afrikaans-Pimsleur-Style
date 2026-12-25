// The language this app teaches: Afrikaans. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling, in English letters, the strong syllable in capitals:
// asseblief a-suh-BLEEF, Ek verstaan ek fuhr-STAHN.
//   aa ah, ee eeh (gliding into uh), oo ooh, oe oo, ie ee, ui y ei ay, ou oh, uu ew, short i and weak e uh;
//   g is kh, v f, w v, j y, -tjie kee; d and b at the end are t and p.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words said other than their letters suggest: the little ones, English words and names.
  const SAID = { "'n": 'uh', '’n': 'uh', u: 'ew', baie: 'BAH-yuh', goeie: 'KHOO-yuh', goeienaand: 'khoo-yuh-NAHNT', goeienag: 'khoo-yuh-NAKH', wifi: 'VIGH-figh', 'wifi-wagwoord': 'VIGH-figh-VAKH-voohrt', sim: 'suhm', 'sim-kaart': 'SUHM-kahrt', ag: 'akh', museum: 'mew-SEEH-uhm', rooibos: 'ROY-bos', ambulans: 'am-bew-LAHNS', taxi: 'TAK-see', "taxi's": 'TAK-sees', "foto's": 'FOOH-toohs', "hier's": 'heers', 'hier’s': 'heers', "daar's": 'dahrs', 'daar’s': 'dahrs', durban: 'DUHR-bin', johannesburg: 'yooh-HAN-uhs-buhrkh', jesus: 'YEEH-suhs', christus: 'KRUHS-tuhs', kafee: 'ka-FEEH', 'né': 'neh', otm: 'ooh-teeh-EM', 'nou-nou': 'NOH-noh', netnou: 'NET-noh', 'vyf-en-twintig': 'fayf-uhn-TWUHN-tuhkh', 'vier-en-twintig': 'feer-uhn-TWUHN-tuhkh', 'agt-en-dertig': 'akht-uhn-DER-tuhkh', probleem: 'proh-BLEEHM', beurtkrag: 'BEEHRT-krakh', dankie: 'DUNG-kee', oorlog: 'OOHR-lokh', amerikaner: 'a-meeh-ree-KAH-nuhr', biltong: 'BUHL-tong', karoo: 'ka-ROOH', vegetariër: 'feeh-khuh-TAH-ree-uhr', gebergtes: 'khuh-BERKH-tuhs', platform: 'PLAT-form', wingerd: 'VUHNG-uhrt', hoe: 'hoo', moenie: 'MOO-nee', trek: 'trek', aardvark: 'AHRT-fark', battery: 'BA-tuh-ray', transvaal: 'trans-FAHL', bobotie: 'buh-BOOH-tee', plesier: 'pluh-SEER', 'geëet': 'khuh-EEHT', 'drie-uur': 'DREE-ewr', 'sewe-uur': 'SEEH-vuh-ewr', 'nege-uur': 'NEEH-khuh-ewr', pretoria: 'pree-TOOH-ree-ah', halftwee: 'half-TWEEH', boodskap: 'BOOHT-skap', saterdagaand: 'sah-tuhr-dakh-AHNT', vrydagaand: 'fray-dakh-AHNT', ingegaan: 'UHN-khuh-khahn', jouself: 'yoh-SELF', vriendin: 'freen-DUHN', pasop: 'PAS-op', sombreiro: 'som-BRAY-roo' };
  // The strong syllable is the first, except after be-, ge-, ver-, ont-, her-, and in these words (the strong
  // vowel as a capital).
  const STRESS = {};
  for (const w of "vandAg natUUrlik assebliEf totsiEns afrikAAns afrikAAnse hoevEEl kontAnt altesAAm toilEt bobOtie vegetAriër allErgies tamAties waarhEEn vandAAn hoekOm reguIt minUte adrEs hotEl musiEk famIlie oormÔre halfviEr halfsEwe halftwEE sambrEEl aptEEk ambulAns kastEEl hospitAAl riviEr nuwejAAr uitstEkend presiEs miskiEn kombUis polIsie problEEm kantOOr daarOm daarnA soontOe medisYne studEnt diesElfde amErika amerikAner pretOria karOO mekAAr mariE marAis terUg pierewiEt transvAAl banAna musEum idEE paspOOrt universitEit hallO allEEn onderwYser onderwYseres rottAng telefOOn telefOOnnommer beskUit".split(' ')) STRESS[lower(w)] = w;

  // Letters that belong together, longest first.
  const VOWELS = { eeu: 'ee-oo', aai: 'igh', ooi: 'oy', oei: 'ooy', aa: 'ah', ee: 'eeh', oo: 'ooh', uu: 'ew', oe: 'oo', ie: 'ee', ei: 'ay', ui: 'ay', ou: 'oh', eu: 'eeh', ai: 'igh', y: 'ay', 'ê': 'eh', 'ë': 'uh', 'é': 'eh', 'ô': 'aw', 'û': 'uh', 'î': 'uh', a: 'a', e: 'e', i: 'uh', o: 'o', u: 'uh' };
  const OPEN = { a: 'ah', e: 'eeh', i: 'ee', o: 'ooh', u: 'ew' };
  const TOKEN = /[td]jie|eeu|aai|ooi|oei|aa|ee|oo|uu|oe|ie|ei|ui|ou|eu|ai|sch|ch|sj|tj|ng|gh|ph|./gu;
  const isV = t => t in VOWELS;
  function split(w) {
    const t = [];
    for (const m of w.match(TOKEN)) if (/^[td]jie$/.test(m)) t.push('kj', 'ie'); else t.push(m);
    // ng in the middle of two pieces (aangename is aan-ge-na-me)
    const at = t.map((x, i) => (isV(x) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return [t];
    const cut = at.slice(1).map((v, k) => {
      const n = v - at[k] - 1;                                                    // consonants between the two vowels
      if (!n) return v;
      if (n === 1) return t[v - 1] === 'ng' ? v : v - 1;
      return /^[rl]$/.test(t[v - 1]) && /^[bpdtkgf]$/.test(t[v - 2]) && n > 1 ? v - 2 : v - 1;
    });
    return [0, ...cut].map((c, i) => t.slice(c, cut[i]));
  }
  // The pieces of long words, so that they come apart in the right place.
  const PIECES = {"aangename": "aan-ge-na-me", "aangekom": "aan-ge-kom", "ingesluit": "in-ge-sluit", "hoofpyn": "hoof-pyn", "maagpyn": "maag-pyn", "spyskaart": "spys-kaart", "middestad": "mid-de-stad", "busstasie": "bus-sta-sie", "bushalte": "bus-hal-te", "beskikbaar": "be-skik-baar", "onderwyser": "on-der-wy-ser", "verskoon": "ver-skoon", "verstaan": "ver-staan", "uitboek": "uit-boek", "hartseer": "hart-seer", "gunstelingstad": "gun-ste-ling-stad", "kerkklok": "kerk-klok", "doringboom": "do-ring-boom", "aartappels": "aar-tap-pels", "oomblik": "oom-blik", "bakkie": "bak-kie", "kabelkar": "ka-bel-kar", "naweek": "na-week", "uitgang": "uit-gang", "ingang": "in-gang", "hysbak": "hys-bak", "ontbyt": "ont-byt", "vandag": "van-dag", "bestuur": "be-stuur", "beskuit": "be-skuit", "besig": "be-sig", "maklik": "mak-lik", "gestuur": "ge-stuur", "geskyn": "ge-skyn", "geslaap": "ge-slaap", "gesteel": "ge-steel", "gebeur": "ge-beur", "bespreking": "be-spre-king", "beslis": "be-slis", "oorkant": "oor-kant", "handdoek": "hand-doek", "antwoord": "ant-woord", "hospitaal": "hos-pi-taal", "verdwaal": "ver-dwaal", "verveeld": "ver-veeld", "lugversorging": "lug-ver-sor-ging", "klaarmaak": "klaar-maak", "springbokke": "spring-bok-ke", "donderdag": "don-der-dag", "genoeg": "ge-noeg", "gegaan": "ge-gaan", "geeet": "ge-eet", "geëet": "ge-ëet", "drie-uur": "drie-uur", "linkerkant": "lin-ker-kant", "regterkant": "reg-ter-kant", "goedkoop": "goed-koop", "goedkoper": "goed-ko-per", "kleingeld": "klein-geld", "hierdie": "hier-die", "daardie": "daar-die", "paasfees": "paas-fees", "kersfees": "kers-fees", "kaapstad": "kaap-stad", "stellenbosch": "stel-len-bosch", "belangrik": "be-lang-rik", "aanpas": "aan-pas", "bespreek": "be-spreek", "stadiger": "sta-di-ger", "beurtkrag": "beurt-krag", "voetbal": "voet-bal", "gesin": "ge-sin", "rekenaar": "re-ke-naar", "kombuis": "kom-buis", "miskien": "mis-kien", "geseënde": "ge-se-ën-de", "gelukkige": "ge-luk-ki-ge", "weivelde": "wei-vel-de", "paspoort": "pas-poort", "rooibos": "rooi-bos", "vyfuur": "vyf-uur", "halfuur": "half-uur", "tienuur": "tien-uur", "agtuur": "agt-uur"};
  const PREFIX = new Set(['be', 'ge', 'ver', 'ont', 'her']);
  const PLAIN = new Set(['beter', 'beste', 'hemel', 'here', 'gee', 'herder', 'berge', 'weste', 'besig', 'ontbyt', 'verste']);
  function spell(t, strong, last, next) {
    let r = '';
    t.forEach((x, i) => {
      const end = i === t.length - 1;
      if (isV(x)) {
        if (x === 'e' && !strong) r += 'uh';
        else if (end && OPEN[x]) r += OPEN[x];
        else r += VOWELS[x];
      } else if (x === 'kj') r += 'k';
      else if (x === 'g' || x === 'ch' || x === 'gh') r += 'kh';
      else if (x === 'v') r += 'f';
      else if (x === 'w') r += i && !isV(t[i - 1]) ? 'w' : 'v';
      else if (x === 'j') r += 'y';
      else if (x === 'tj') r += 'ch';
      else if (x === 'sj') r += 'sh';
      else if (x === 'sch') r += end ? 's' : 'sk';
      else if (x === 'ph') r += 'f';
      else if (x === 'c') r += 'k';
      else if (x === 'x') r += 'ks';
      else if (end && last && x === 'd') r += 't';
      else if (end && last && x === 'b') r += 'p';
      else if (x === 'd' && last && i === t.length - 2 && t[i + 1] === 's') r += 't';
      else if (end && next === x) r += '';                                        // lek-ker: one k
      else r += x;
    });
    return r;
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    const whole = lower(wd);
    if (SAID[whole]) return SAID[whole];
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      const g = PIECES[w] ? PIECES[w].split('-').map(x => split(x).flat()) : split(w), n = g.length;
      let k = PREFIX.has(g[0].join('')) && !PLAIN.has(w) && n > 1 ? 1 : 0;
      if (STRESS[w] && n > 1) {
        const at = [...STRESS[w]].findIndex(c => c !== lower(c));
        let seen = 0; k = -1;
        g.forEach((x, i) => { const len = x.join('').replace('kjie', 'tjie').length; if (k < 0 && at < seen + len) k = i; seen += len; });
      }
      return g.map((x, i) => spell(x, i === k, i === n - 1, g[i + 1] && g[i + 1][0])).map((x, i) => (n > 1 && i === k ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/af.py reads this list too.
  const NAMES = ['pieter', 'anna', 'johan', 'elsa', 'marie', 'jakob', 'jan', 'pierewiet', 'sarie', 'marais', 'kaapstad', 'durban', 'stellenbosch', 'johannesburg', 'pretoria', 'londen', 'amerika', 'amerikaner', 'suid-afrika', 'suid-afrikaans', 'afrikaans', 'afrikaanse', 'engels', 'karoo', 'transvaal', 'mooirivier', 'tafelberg', 'merwe', 'god', 'jesus', 'christus', 'here', 'heer', 'bybel', 'kersfees', 'paasfees', 'nuwejaar', 'sim-kaart', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrydag', 'saterdag', 'sondag', 'sondae', 'saterdagaand', 'vrydagaand', 'springbokke'];
  const LET = 'A-Za-zêëéèôöûüîïáóíúÊËÉÔÛÎ';
  const WORD = new RegExp(`['’]n(?![${LET}])|[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'af',
    bcp47: 'af-ZA',
    name: 'Afrikaans',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Willem and Adri, until native
    // recordings replace them).
    speakers: { male: 'Pieter', female: 'Anna' },
    testPhrase: 'Goeie dag! Hoe gaan dit?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-afrikaans-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ui', 'y']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Afrikaans sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, w => word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+(?!n$)|[-'’]+$/g, '').replace('’', "'");
      if (w === "'n") return w;
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      // 'n has no capital, so the word after it has the one of the sentence: 'n Tafel.
      const front = before.replace(/(^|[.!?…:]\s*)['’]n$/, '$1').trim();
      const starts = !front || /[.!?…:]$/.test(front);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÊËÉ]/.test(w) && !NAMES.includes(bare) && !/^[A-Z]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // A name can depend on the voice: My naam is {Pieter|Anna}.
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
