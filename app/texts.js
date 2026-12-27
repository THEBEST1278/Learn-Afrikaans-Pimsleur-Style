// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Afrikaans, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["oop", null, "Open"],
    ["vandag toe", null, "Closed today"],
    ["uitgang", null, "Exit"],
    ["toilet", null, "Toilet"],
    ["apteek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Anna introduces herself", kind: "An introduction", lines: [
    ["hallo! my naam is Anna.", null, "Hello! My name is Anna."],
    ["ek woon in Kaapstad.", null, "I live in Cape Town."],
    ["ek is dertig, en ek is 'n onderwyser.", null, "I'm thirty, and I'm a teacher."],
    ["ek is getroud en ek het twee kinders.", null, "I'm married and I have two children."],
    ["ek hou van musiek.", null, "I like music."],
  ], questions: [
    ["How old is Anna?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["hallo! jammer, ek is laat.", null, "Hi! Sorry, I'm late."],
    ["dit reën baie.", null, "It's raining a lot."],
    ["ek is op die bus.", null, "I'm on the bus."],
    ["oor tien minute is ek by die kafee.", null, "I'll be at the café in ten minutes."],
    ["ek is baie honger! sien jou later!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["gaan asseblief na die mark.", null, "Please go to the market."],
    ["ons het brood, melk en eiers nodig.", null, "We need bread, milk and eggs."],
    ["en 'n kilogram tamaties.", null, "And a kilo of tomatoes."],
    ["moenie vis koop nie: dis te duur.", null, "Don't buy fish: it's too expensive."],
    ["dankie! sien jou vanaand.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Durban", kind: "A message", lines: [
    ["hallo! ek is nou in Durban.", null, "Hi! I'm in Durban now."],
    ["dis my eerste keer hier, en dis pragtig.", null, "This is my first time here, and it's very beautiful."],
    ["gister het ek na die museum gegaan.", null, "Yesterday I went to the museum."],
    ["die kos is baie lekker, en dis goedkoop.", null, "The food is very good, and it's cheap."],
    ["môre gaan dit reën, daarom bly ek in die hotel.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ek mis jou!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["hallo, my skat! hoe gaan dit vandag?", null, "Hello, my dear! How are you today?"],
    ["jou ma sê jy het koors.", null, "Your mum says you have a fever."],
    ["drink tee en slaap baie.", null, "Drink tea and sleep a lot."],
    ["moenie môre werk toe gaan nie.", null, "Don't go to work tomorrow."],
    ["ek bid vir jou.", null, "I'm praying for you."],
    ["word gou gesond. mag God jou seën!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["eendag het Elsa na die mark gegaan.", null, "One day Elsa went to the market."],
    ["skielik het sy gesê: \"waar is my beursie?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["sy was baie bekommerd.", null, "She was very worried."],
    ["'n man het gesê: \"is dit u beursie?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ja! dankie!\" het Elsa gesê.", null, "“Yes! Thank you!” said Elsa."],
    ["op die ou end was sy bly. \"dank die Here!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Elsa go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
