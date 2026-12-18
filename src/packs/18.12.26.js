// TITLE: Lesson 18.12.26
const META = { ls: "irina-181226" };
const P = [
  { id: "tired", phrase: "I am tired", say: "I am tired", ru: "я устала / устал", en: "I need to rest and sleep." },
  { id: "exhausted", phrase: "exhausted", ru: "без сил, измученный", en: "extremely tired, with no energy at all" },
  { id: "personal", phrase: "personal", ru: "личный", en: "about your private life, only for you" },
  { id: "much", phrase: "much", ru: "много (нельзя посчитать)", en: "a lot of — with time, money, water" },
  { id: "many", phrase: "many", ru: "много (можно посчитать)", en: "a lot of — with books, people, friends" },
  { id: "sunday", phrase: "on Sunday", ru: "в воскресенье", en: "on the last day of the week" },
  { id: "heli", phrase: "helicopter", ru: "вертолёт", en: "a flying machine with long blades on top" },
  { id: "enough", phrase: "enough", ru: "достаточно", en: "as much as you need" },
  { id: "gift", phrase: "gift", ru: "подарок; талант", en: "something you give somebody on their birthday" },
  { id: "own", phrase: "own", ru: "собственный; владеть", en: "belonging to you and nobody else" },
  { id: "buy", phrase: "buy – bought", say: "buy, bought", opt: "buy", ru: "покупать – купил(а)", en: "to get something in a shop and pay for it" }
];
const DRILLS = [
  { type: "listen", title: "Послушай и выбери", short: "Слушаем", instr: "Нажми 🔊 и выбери слово." },

  { type: "match", title: "Соедини пары", short: "Пары", instr: "Нажми на слово, потом на перевод." },

  { type: "mcq", title: "Как сказать по-английски?", short: "Выбор", instr: "Выбери английский вариант.",
    items: [
      { id: "tired", q: "Я устала.", o: ["I am tired.", "I am tiring.", "I tired."] },
      { id: "exhausted", q: "без сил, совсем измученный", o: ["exhausted", "personal", "enough", "own"] },
      { id: "personal", q: "личный вопрос", o: ["a personal question", "a person question", "an own question"] },
      { id: "much", q: "много денег", o: ["much money", "many money", "much moneys"] },
      { id: "many", q: "много друзей", o: ["many friends", "much friends", "many friend"] },
      { id: "sunday", q: "в воскресенье", o: ["on Sunday", "in Sunday", "at Sunday"] },
      { id: "heli", q: "вертолёт", o: ["helicopter", "gift", "enough", "own"] },
      { id: "enough", q: "достаточно взрослый", o: ["old enough", "enough old", "much old"] },
      { id: "gift", q: "подарок на день рождения", o: ["a birthday gift", "a birthday own", "a gift birthday"] },
      { id: "own", q: "моя собственная комната", o: ["my own room", "my personal own room", "own my room"] },
      { id: "buy", q: "Вчера я купила платье.", o: ["Yesterday I bought a dress.", "Yesterday I buyed a dress.", "Yesterday I buy a dress."] }
    ] },

  { type: "meaning", title: "Что это?", short: "Значение", instr: "Прочитай описание и выбери слово." },

  { type: "gaps", title: "Выбери слово", short: "Предложения", instr: "Выбери слово, которое подходит.",
    items: [
      { id: "exhausted", t: "I worked for twelve hours. I'm completely {{*exhausted|personal|enough}}!" },
      { id: "tired", t: "I'm a bit {{*tired|many|gift}}, so I'll go to bed early." },
      { id: "personal", t: "Don't share your {{*personal|own|much}} information with strangers." },
      { id: "much", t: "How {{*much|many}} money do you need?" },
      { id: "many", t: "How {{*many|much}} brothers and sisters have you got?" },
      { id: "enough", t: "There isn't {{*enough|many|own}} milk to make a cake." },
      { id: "sunday", t: "We don't work {{*on|in|at}} Sunday." },
      { id: "heli", t: "The {{*helicopter|gift|Sunday}} flew over the city and landed on the roof." },
      { id: "gift", t: "Thank you for the beautiful {{*gift|helicopter|enough}}!" },
      { id: "own", t: "I'd like to have my {{*own|personal|much}} house with a garden." },
      { id: "buy", t: "Yesterday I {{*bought|buyed|buy}} a new phone." },
      { id: "enough", t: "She is eighteen – she is old {{*enough|much|many}} to drive." }
    ] },

  { type: "sort", title: "much или many?", short: "much / many", buckets: ["much", "many"],
    instr: "much — то, что нельзя посчитать (time, money). many — то, что можно посчитать (friends, books).",
    items: [
      { id: "much", t: "I don't have ___ time.", b: 0, why: "time нельзя посчитать" },
      { id: "many", t: "She has ___ friends.", b: 1, why: "friends можно посчитать" },
      { id: "much", t: "How ___ money have you got?", b: 0, why: "money нельзя посчитать" },
      { id: "many", t: "How ___ books did you read?", b: 1, why: "books можно посчитать" },
      { id: "much", t: "Don't put ___ sugar in my tea.", b: 0, why: "sugar нельзя посчитать" },
      { id: "many", t: "There weren't ___ people at the party.", b: 1, why: "people можно посчитать" },
      { id: "much", t: "We don't have ___ homework today.", b: 0, why: "homework нельзя посчитать" },
      { id: "many", t: "I have so ___ questions!", b: 1, why: "questions можно посчитать" },
      { id: "much", t: "How ___ does this gift cost?", b: 0, why: "How much…? — сколько стоит" },
      { id: "many", t: "How ___ helicopters can you see?", b: 1, why: "helicopters можно посчитать" }
    ] },

  { type: "gaps", title: "Впиши слово", short: "Впиши", instr: "Напиши пропущенное слово. Подсказка — в скобках.",
    items: [
      { id: "tired", t: "I am [[tired]] (устала) after work." },
      { id: "exhausted", t: "After the marathon I was [[exhausted]] (без сил)." },
      { id: "personal", t: "Sorry, it's a [[personal]] (личный) question." },
      { id: "much", t: "I haven't got [[much]] (много) time." },
      { id: "many", t: "There are [[many]] (много) cars in the city." },
      { id: "sunday", t: "We visit Granny on [[Sunday]] (в воскресенье)." },
      { id: "heli", t: "They flew to the island by [[helicopter]] (вертолёт)." },
      { id: "enough", t: "I don't have [[enough]] (достаточно) money." },
      { id: "gift", t: "I bought a [[gift/present]] (подарок) for my sister." },
      { id: "own", t: "My son wants his [[own]] (собственный) car." },
      { id: "buy", t: "I need to [[buy]] (купить) some bread." }
    ] },

  { type: "tf", title: "Верно или нет?", short: "Верно?", instr: "Правильное предложение?",
    items: [
      { id: "much", t: "I don't have many time.", ok: false, fix: "I don't have much time." },
      { id: "many", t: "She has many friends.", ok: true },
      { id: "sunday", t: "We go to the park in Sunday.", ok: false, fix: "We go to the park on Sunday." },
      { id: "enough", t: "He isn't enough old to drive.", ok: false, fix: "He isn't old enough to drive." },
      { id: "buy", t: "Yesterday I buyed a gift.", ok: false, fix: "Yesterday I bought a gift." },
      { id: "own", t: "I want my own room.", ok: true },
      { id: "exhausted", t: "After the long walk I was completely exhausted.", ok: true },
      { id: "personal", t: "This is my personal opinion.", ok: true },
      { id: "tired", t: "I am tiring after work.", ok: false, fix: "I am tired after work." },
      { id: "heli", t: "A helicopter can fly.", ok: true }
    ] },

  { type: "order", title: "Собери предложение", short: "Порядок", instr: "Нажимай на слова по порядку.",
    items: [
      { id: "tired", q: "Я слишком устала, чтобы идти гулять.", s: "I am too tired to go out." },
      { id: "exhausted", q: "После работы я была совсем без сил.", s: "After work I was completely exhausted.", alt: ["I was completely exhausted after work."] },
      { id: "personal", q: "Пожалуйста, не задавай личных вопросов.", s: "Please don't ask personal questions." },
      { id: "much", q: "Сколько денег тебе нужно?", s: "How much money do you need?" },
      { id: "many", q: "Сколько людей пришло на вечеринку?", s: "How many people came to the party?" },
      { id: "sunday", q: "Мы ходим на рынок в воскресенье.", s: "We go to the market on Sunday.", alt: ["On Sunday we go to the market."] },
      { id: "enough", q: "Она недостаточно взрослая, чтобы водить машину.", s: "She isn't old enough to drive." },
      { id: "gift", q: "Я купила подарок подруге.", s: "I bought a gift for my friend." },
      { id: "own", q: "Я хочу собственный бизнес.", s: "I want to have my own business." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод", instr: "Скажи вслух, потом напиши.",
    items: [
      { id: "tired", ru: "Я так устала!", en: "I am so tired!", key: "tired" },
      { id: "exhausted", ru: "После работы я была без сил.", en: "After work I was exhausted.", key: "exhausted" },
      { id: "personal", ru: "Это личный вопрос.", en: "It's a personal question.", key: "personal question" },
      { id: "much", ru: "У меня не много времени.", en: "I don't have much time.", key: "much time" },
      { id: "many", ru: "Сколько у тебя друзей?", en: "How many friends have you got?", key: "how many friends" },
      { id: "sunday", ru: "В воскресенье мы ходим в парк.", en: "On Sunday we go to the park.", key: "on sunday" },
      { id: "heli", ru: "Я никогда не летала на вертолёте.", en: "I have never flown by helicopter.", key: "helicopter" },
      { id: "enough", ru: "У меня недостаточно денег.", en: "I don't have enough money.", key: "enough money" },
      { id: "gift", ru: "Я купила подарок маме.", en: "I bought a gift for my mum.", key: "bought (a|my mum a|my mother a) (gift|present)" },
      { id: "own", ru: "Я хочу собственную квартиру.", en: "I want my own flat.", key: "my own" },
      { id: "buy", ru: "Мне нужно купить новый телефон.", en: "I need to buy a new phone.", key: "buy a new phone" }
    ] }
];
