// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Afrikaans, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["My naam is Elsa.", "My name is Elsa."], ["Dit gaan goed, dankie.", "I'm fine, thank you."], ["Goeie môre, hoe gaan dit?", "Good morning, how are you?"], ["Goeienag, sien jou later!", "Good night, see you!"]),
  S("getting-by", ["Verskoon my, ek weet nie.", "Excuse me, I don't know."], ["Praat u 'n bietjie Engels?", "Do you speak a little English?"], ["Nog een keer, stadiger, asseblief.", "Once more, more slowly, please."], ["Ek weet wat dit beteken.", "I know what it means."]),
  S("numbers", ["Vier-en-twintig.", "Twenty-four."], ["Agt-en-dertig.", "Thirty-eight."], ["Ek is vyftig.", "I'm fifty years old."], ["Duisend tweehonderd.", "One thousand two hundred."]),
  S("money", ["Hoeveel kos die koffie?", "How much is the coffee?"], ["Dis baie duur.", "It's very expensive."], ["Ek het nie 'n kaart nie.", "I don't have a card."], ["Waar is daar 'n kitsbank hier naby?", "Where is there a cash machine near here?"]),
  S("want-have-can", ["Ek wil nie tee hê nie.", "I don't want tea."], ["Ek het nie tyd vir koffie nie.", "I don't have time for coffee."], ["Kan ek water kry?", "Can I have some water?"], ["Moet jy gaan?", "Do you have to go?"]),
  S("question-words", ["Wie is daar?", "Who is there?"], ["Wanneer gaan jy huis toe?", "When are you going home?"], ["Hoekom weet jy nie?", "Why don't you know?"], ["Waar kom Elsa vandaan?", "Where is Elsa from?"]),
  S("cafe", ["Twee koffies, asseblief.", "Two coffees, please."], ["Tee met melk en sonder suiker.", "Tea with milk and without sugar."], ["Nog een bier.", "One more beer."], ["'n Tafel vir drie, asseblief.", "A table for three, please."]),
  S("food", ["Ek eet nie vis nie.", "I don't eat fish."], ["Ek hou van sop.", "I like soup."], ["Het u groente?", "Do you have vegetables?"], ["Brood en kaas, asseblief.", "Bread and cheese, please."]),
  S("market", ["Hoeveel kos hierdie een?", "How much is this one?"], ["Het u 'n kleiner grootte?", "Do you have a smaller size?"], ["'n Halwe kilogram tamaties, asseblief.", "Half a kilo of tomatoes, please."], ["Die winkel is toe.", "The shop is closed."]),
  S("directions", ["Die bank is aan die regterkant.", "The bank is on the right."], ["Is die hotel ver?", "Is the hotel far?"], ["Gaan reguit en dan regs.", "Go straight on and then right."], ["Die kerk is oorkant die stasie.", "The church is opposite the station."]),
  S("transport", ["Wanneer vertrek die bus na Kaapstad?", "When does the bus to Cape Town leave?"], ["Drie kaartjies, asseblief.", "Three tickets, please."], ["Die trein is laat.", "The train is late."], ["Waar is die bushalte hier?", "Where is the bus stop here?"]),
  S("airport", ["Waar is my tas?", "Where is my suitcase?"], ["Ek bly een week.", "I'm staying one week."], ["Ek is hier met my gesin.", "I'm here with my family."], ["Ek het 'n taxi nodig.", "I need a taxi."]),
  S("hotel", ["'n Kamer vir twee nagte.", "A room for two nights."], ["Waar is my sleutel?", "Where is my key?"], ["Die hysbak werk nie.", "The lift isn't working."], ["Hoe laat is ontbyt?", "What time is breakfast?"]),
  S("about-you", ["Ek woon in Kaapstad.", "I live in Cape Town."], ["My man is 'n onderwyser.", "My husband is a teacher."], ["Leer jy Afrikaans?", "Are you learning Afrikaans?"], ["My suster woon in Londen.", "My sister lives in London."]),
  S("family", ["My broer het twee kinders.", "My brother has two children."], ["Dis my oupa.", "This is my grandpa."], ["Het jy 'n suster?", "Do you have a sister?"], ["My ma kom van Durban.", "My mum is from Durban."]),
  S("free-time", ["Kan jy kook?", "Can you cook?"], ["Die naweek speel ek rugby.", "At the weekend I play rugby."], ["Ek swem graag.", "I like swimming."], ["Kom ons gaan môre strand toe!", "Let's go to the beach tomorrow!"]),
  S("days", ["Môre is dit Saterdag.", "Tomorrow is Saturday."], ["Ek werk Maandag.", "On Monday I work."], ["Gister was dit Sondag.", "Yesterday was Sunday."], ["Sien jou Vrydagaand.", "See you on Friday evening."]),
  S("telling-time", ["Dis vyfuur.", "It's five o'clock."], ["Die fliek is om agtuur.", "The film is at eight."], ["Ek kom oor twintig minute.", "I'm coming in twenty minutes."], ["Halftwee.", "Half past one."]),
  S("weather", ["Die weer sal môre mooi wees.", "Tomorrow the weather will be nice."], ["Dit sneeu nie vandag nie.", "It isn't snowing today."], ["Dis koud hier in die winter.", "In winter it's cold here."], ["Waar is my sambreel?", "Where is my umbrella?"]),
  S("feelings", ["Hoekom is jy hartseer?", "Why are you sad?"], ["Ek is baie moeg vandag.", "I'm very tired today."], ["Is jy bang?", "Are you scared?"], ["Ek mis julle.", "I miss you."]),
  S("health", ["Het jy hoofpyn?", "Does your head hurt?"], ["My hand is seer.", "My hand hurts."], ["Ek het medisyne nodig.", "I need medicine."], ["Vandag voel ek beter.", "I'm better today."]),
  S("phone", ["Bel my môre.", "Call me tomorrow."], ["Stuur vir my 'n boodskap.", "Send me a message."], ["Waar is my foon?", "Where is my phone?"], ["Marie is nie by die huis nie.", "Marie is not at home."]),
  S("city", ["Waar is daar 'n hospitaal hier?", "Where is there a hospital here?"], ["Kaapstad is 'n pragtige stad.", "Cape Town is a beautiful city."], ["Een kaartjie vir die museum, asseblief.", "One ticket for the museum, please."], ["Die brug is naby.", "The bridge is near."]),
  S("faith", ["Ek lees die Bybel elke dag.", "I read the Bible every day."], ["God is liefde.", "God is love."], ["Ons bid saam.", "We pray together."], ["Geseënde Kersfees vir die hele familie!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Ek dink nie so nie.", "I don't think so."], ["Dis 'n wonderlike idee!", "That's a wonderful idea!"], ["Miskien is jy reg.", "Maybe you're right."], ["Weet jy regtig nie?", "You really don't know?"]),
  S("home", ["Ma is in die kombuis.", "Mum is in the kitchen."], ["Wil jy nog tee hê?", "Do you want more tea?"], ["Die kos was uitstekend.", "The food was excellent."], ["Waar is die lig?", "Where is the light?"]),
  S("problems", ["Die foon werk nie.", "The phone isn't working."], ["Ek het my sleutel verloor.", "I've lost my key."], ["Help my, asseblief.", "Help me, please."], ["Bel die polisie!", "Call the police!"]),
  S("opinions", ["Dis nie baie belangrik nie.", "It isn't very important."], ["Afrikaans is nie moeilik nie.", "Afrikaans isn't difficult."], ["Ek dink dis waar.", "I think it's true."], ["Wat dink jy?", "What do you think?"]),
  S("work", ["My baas kom van Amerika.", "My boss is from America."], ["Ek werk nie môre nie.", "I'm not working tomorrow."], ["Die vergadering is om tienuur.", "The meeting is at ten."], ["Ek het 'n nuwe rekenaar nodig.", "I need a new computer."]),
  S("describing", ["Het jy 'n nuwe motor?", "Do you have a new car?"], ["Die water is koud.", "The water is cold."], ["Daardie kasteel is baie oud.", "That castle is very old."], ["Ek hou van blou.", "I like the colour blue."]),
  S("past", ["Dit het gister gereën.", "It rained yesterday."], ["Waar was jy?", "Where were you?"], ["Ek het Tafelberg gesien.", "I saw Table Mountain."], ["Verlede jaar het ek in Kaapstad gewerk.", "Last year I worked in Cape Town."]),
  S("future", ["Ek sal môre werk.", "I'll be working tomorrow."], ["Volgende jaar gaan ek Suid-Afrika toe.", "Next year I'm going to South Africa."], ["Kom jy Sondag?", "Will you come on Sunday?"], ["Ons sal hier wag.", "We'll wait here."]),
  S("doing-now", ["Ek drink koffie.", "I'm drinking coffee."], ["Die kinders slaap.", "The children are sleeping."], ["Wat lees jy?", "What are you reading?"], ["Ek kan nie nou praat nie.", "I can't talk now."]),
  S("comparing", ["Hierdie koffie is beter.", "This coffee is better."], ["My broer is langer as Pa.", "My brother is taller than dad."], ["Die trein is vinniger as die bus.", "The train is faster than the bus."], ["Waar is die beste bier?", "Where is the best beer?"]),
  S("connectors", ["Ek wil kom, maar ek het nie tyd nie.", "I want to come, but I have no time."], ["Ek is honger en dors.", "I'm hungry and thirsty."], ["As jy tyd het, bel my.", "If you have time, call me."], ["Ek kom nie, want dit reën.", "I won't come, because it's raining."]),
  S("story", ["Eendag gaan ek Suid-Afrika toe.", "One day I'm going to South Africa."], ["Op die ou end was dit lekker.", "In the end it was nice."], ["Daarna het ons huis toe gegaan.", "After that we went home."], ["Dis 'n lang storie.", "That's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
