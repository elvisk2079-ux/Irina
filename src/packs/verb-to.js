// TITLE: I want to…
// BOARD: Твои глаголы
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — глагол выучен. Красная рамка — повтори его.
const META = { ls: "irina-verb-to", boardLabel: "Глаголы", cards: false };
const P = [
  { id: "want", phrase: "want to …", say: "want to go", ru: "хотеть (что-то сделать)", en: "I want to go home." },
  { id: "would", phrase: "would like to …", say: "would like to go", ru: "хотелось бы", en: "I'd like to visit London." },
  { id: "plan", phrase: "plan to …", say: "plan to go", ru: "планировать", en: "We plan to buy a car." },
  { id: "decide", phrase: "decide / decided to …", say: "decided to go", ru: "решить / решила", en: "I decided to stay at home." },
  { id: "need", phrase: "need to …", say: "need to go", ru: "нужно", en: "I need to buy some bread." },
  { id: "hope", phrase: "hope to …", say: "hope to see you", ru: "надеяться", en: "I hope to see you soon." },
  { id: "try", phrase: "try to …", say: "try to sleep", ru: "стараться, пытаться", en: "I try to go to bed early." },
  { id: "forget", phrase: "forget / forgot to …", say: "forgot to call", ru: "забыть / забыла", en: "I forgot to call my mum." },
  { id: "learn", phrase: "learn to …", say: "learn to drive", ru: "учиться (что-то делать)", en: "She is learning to drive." },
  { id: "promise", phrase: "promise to …", say: "promise to help", ru: "обещать", en: "He promised to help me." },
  { id: "modal", phrase: "can / must / should + БЕЗ to", say: "I can swim", ru: "после них to НЕ ставим!", en: "I can swim. You should rest." }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило", instr: "",
    blocks: [
      { h: "Глагол + to + глагол", lines: [
        ["I want *to go* to the sea.", "Я хочу поехать на море."],
        ["I plan *to buy* a car.", "Я планирую купить машину."],
        ["I decided *to stay* at home.", "Я решила остаться дома."],
        "Когда идут два глагола подряд — «хочу пойти», «решила купить», «планирую бегать» — между ними ставим to. Без to нельзя!" ] },
      { h: "Эти глаголы всегда хотят to", lines: [
        ["want *to* · would like *to* · plan *to* · decide *to*", ""],
        ["need *to* · hope *to* · try *to* · forget *to*", ""],
        ["learn *to* · promise *to* · agree *to* · start *to*", ""] ] },
      { h: "✖ Так нельзя", warn: true, lines: [
        ["I plan go. ✖ → I plan *to go*. ✔", ""],
        ["I want buy. ✖ → I want *to buy*. ✔", ""],
        ["I decided call. ✖ → I decided *to call*. ✔", ""] ] },
      { h: "Но! После can, must, should — БЕЗ to", lines: [
        ["I *can* swim.", "Я умею плавать. (не can to swim)"],
        ["You *should* rest.", "Тебе стоит отдохнуть."],
        ["We *must* go.", "Нам надо идти."] ] },
      { h: "Прошедшее время: to не меняется", lines: [
        ["I want *to* go → I wanted *to* go.", "меняется только первый глагол"],
        ["I decide *to* stay → I decided *to* stay.", ""] ] }
    ] },

  { type: "cards", title: "Карточки", short: "Карточки", instr: "" },

  { type: "sort", title: "Нужно to или нет?", short: "to или нет?", buckets: ["+ to", "без to"], instr: "",
    items: [
      { id: "want", t: "I want ___ go to the cinema.", b: 0, why: "want to + глагол" },
      { id: "modal", t: "I can ___ swim very well.", b: 1, why: "после can — без to" },
      { id: "plan", t: "We plan ___ visit Moscow.", b: 0, why: "plan to + глагол" },
      { id: "modal", t: "You should ___ see a doctor.", b: 1, why: "после should — без to" },
      { id: "decide", t: "She decided ___ buy a new phone.", b: 0, why: "decide to + глагол" },
      { id: "need", t: "I need ___ call my mum.", b: 0, why: "need to + глагол" },
      { id: "modal", t: "We must ___ finish this today.", b: 1, why: "после must — без to" },
      { id: "hope", t: "I hope ___ see you soon.", b: 0, why: "hope to + глагол" },
      { id: "try", t: "I try ___ run every morning.", b: 0, why: "try to + глагол" },
      { id: "modal", t: "Can you ___ help me?", b: 1, why: "после can — без to" },
      { id: "forget", t: "I forgot ___ buy bread.", b: 0, why: "forget to + глагол" },
      { id: "would", t: "I'd like ___ travel to Italy.", b: 0, why: "would like to + глагол" },
      { id: "learn", t: "My son is learning ___ drive.", b: 0, why: "learn to + глагол" },
      { id: "promise", t: "He promised ___ call me.", b: 0, why: "promise to + глагол" }
    ] },

  { type: "gaps", title: "Выбери правильный вариант", short: "Выбор", instr: "",
    items: [
      { id: "plan", t: "I plan {{*to go|go|going}} to the gym on Sunday." },
      { id: "want", t: "I want {{*to buy|buy|buying}} a gift for my sister." },
      { id: "decide", t: "Yesterday I decided {{*to stay|stay|staying}} at home." },
      { id: "need", t: "I need {{*to rest|rest|resting}}. I'm exhausted!" },
      { id: "would", t: "I'd like {{*to visit|visit|visiting}} London one day." },
      { id: "hope", t: "We hope {{*to see|see|seeing}} you soon." },
      { id: "try", t: "I try {{*to sleep|sleep|sleeping}} eight hours a night." },
      { id: "forget", t: "Don't forget {{*to call|call|calling}} me!" },
      { id: "modal", t: "I can {{*swim|to swim|swimming}}." },
      { id: "modal", t: "You should {{*go|to go|going}} to bed early." },
      { id: "learn", t: "I want to learn {{*to cook|cook|cooking}} Italian food." },
      { id: "promise", t: "She promised {{*to help|help|helping}} me." },
      { id: "plan", t: "They are planning {{*to move|move|moving}} to a new flat." },
      { id: "modal", t: "We must {{*buy|to buy|buying}} some milk." }
    ] },

  { type: "gaps", title: "Впиши to — или ничего", short: "Впиши to", instr: "Если to не нужно, поставь прочерк: -",
    items: [
      { id: "want", t: "I want [[to]] dance." },
      { id: "plan", t: "I plan [[to]] run in the park." },
      { id: "modal", t: "I can [[-/—/–]] jump very high." },
      { id: "decide", t: "I decided [[to]] learn Spanish." },
      { id: "need", t: "We need [[to]] go now." },
      { id: "modal", t: "You must [[-/—/–]] be careful." },
      { id: "hope", t: "I hope [[to]] pass the exam." },
      { id: "try", t: "Try [[to]] relax." },
      { id: "modal", t: "She should [[-/—/–]] sleep more." },
      { id: "would", t: "Would you like [[to]] come with us?" },
      { id: "forget", t: "I forgot [[to]] take my keys." }
    ] },

  { type: "gaps", title: "Мои планы", short: "История", keepOrder: true, layout: "text", instr: "Впиши to там, где нужно.",
    items: [
      { id: "decide", t: "Last week I decided [[to]] change my life." },
      { id: "want", t: "First, I want [[to]] get up early every day." },
      { id: "plan", t: "I plan [[to]] go jogging in the morning." },
      { id: "need", t: "I need [[to]] buy new trainers." },
      { id: "would", t: "I'd also like [[to]] learn English every day." },
      { id: "try", t: "I'll try [[to]] read ten pages a day." },
      { id: "hope", t: "I hope [[to]] speak English well next year." },
      { id: "promise", t: "My husband promised [[to]] help me." }
    ] },

  { type: "gaps", title: "Допиши глагол", short: "Допиши", instr: "Напиши to + глагол. Подсказка — в скобках.",
    items: [
      { id: "want", t: "I want [[to go]] (пойти) for a walk." },
      { id: "plan", t: "We plan [[to buy]] (купить) a new car." },
      { id: "decide", t: "She decided [[to stay]] (остаться) at home." },
      { id: "need", t: "I need [[to call]] (позвонить) my mum." },
      { id: "hope", t: "I hope [[to see]] (увидеть) you soon." },
      { id: "forget", t: "I forgot [[to take]] (взять) my umbrella." },
      { id: "learn", t: "I want to learn [[to swim]] (плавать)." },
      { id: "would", t: "I'd like [[to travel]] (путешествовать) more." },
      { id: "try", t: "I try [[to eat]] (есть) less sugar." },
      { id: "modal", t: "I can [[cook]] (готовить) very well." }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки", instr: "",
    items: [
      { id: "plan", t: "I plan go to the gym.", ok: false, fix: "I plan to go to the gym." },
      { id: "want", t: "I want to buy a new dress.", ok: true },
      { id: "decide", t: "I decided call my friend.", ok: false, fix: "I decided to call my friend." },
      { id: "modal", t: "I can to drive.", ok: false, fix: "I can drive." },
      { id: "need", t: "We need go now.", ok: false, fix: "We need to go now." },
      { id: "hope", t: "I hope to see you on Sunday.", ok: true },
      { id: "would", t: "I'd like visit Paris.", ok: false, fix: "I'd like to visit Paris." },
      { id: "modal", t: "You should rest more.", ok: true },
      { id: "forget", t: "Don't forget buy milk!", ok: false, fix: "Don't forget to buy milk!" },
      { id: "try", t: "I try to run every day.", ok: true },
      { id: "modal", t: "She must to work on Sunday.", ok: false, fix: "She must work on Sunday." },
      { id: "learn", t: "I'm learning drive.", ok: false, fix: "I'm learning to drive." }
    ] },

  { type: "mcq", title: "Как сказать по-английски?", short: "Перевод-выбор", instr: "",
    items: [
      { id: "want", q: "Я хочу поехать на море.", o: ["I want to go to the sea.", "I want go to the sea.", "I want going to the sea."] },
      { id: "plan", q: "Я планирую бегать каждое утро.", o: ["I plan to run every morning.", "I plan run every morning.", "I plan running every morning."] },
      { id: "decide", q: "Я решила купить подарок.", o: ["I decided to buy a gift.", "I decided buy a gift.", "I decide buy a gift."] },
      { id: "need", q: "Мне нужно отдохнуть.", o: ["I need to rest.", "I need rest to.", "I need resting."] },
      { id: "modal", q: "Я умею прыгать.", o: ["I can jump.", "I can to jump.", "I can jumping."] },
      { id: "forget", q: "Я забыла позвонить.", o: ["I forgot to call.", "I forgot call.", "I forget call."] },
      { id: "hope", q: "Надеюсь тебя скоро увидеть.", o: ["I hope to see you soon.", "I hope see you soon.", "I hope seeing you soon."] },
      { id: "would", q: "Мне бы хотелось поехать в Италию.", o: ["I'd like to go to Italy.", "I'd like go to Italy.", "I like go to Italy."] }
    ] },

  { type: "order", title: "Собери предложение", short: "Порядок", instr: "",
    items: [
      { id: "want", q: "Я хочу танцевать.", s: "I want to dance." },
      { id: "plan", q: "Мы планируем купить дом.", s: "We plan to buy a house." },
      { id: "decide", q: "Я решила начать бегать.", s: "I decided to start running." },
      { id: "need", q: "Мне нужно купить хлеб.", s: "I need to buy some bread." },
      { id: "try", q: "Я стараюсь рано ложиться спать.", s: "I try to go to bed early." },
      { id: "hope", q: "Я надеюсь сдать экзамен.", s: "I hope to pass the exam." },
      { id: "modal", q: "Я умею хорошо плавать.", s: "I can swim well." },
      { id: "promise", q: "Он обещал мне помочь.", s: "He promised to help me." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Скажи", instr: "Скажи вслух, потом напиши. Главное — не забудь to!",
    items: [
      { id: "want", ru: "Я хочу пойти в кино.", en: "I want to go to the cinema.", key: "want to go" },
      { id: "plan", ru: "Я планирую бегать в парке.", en: "I plan to run in the park.", key: "plan to (run|jog)" },
      { id: "decide", ru: "Я решила выучить английский.", en: "I decided to learn English.", key: "decided to (learn|study)" },
      { id: "need", ru: "Мне нужно позвонить маме.", en: "I need to call my mum.", key: "need to (call|phone|ring)" },
      { id: "would", ru: "Мне бы хотелось путешествовать.", en: "I'd like to travel.", key: "like to travel" },
      { id: "hope", ru: "Я надеюсь увидеть тебя в воскресенье.", en: "I hope to see you on Sunday.", key: "hope to see" },
      { id: "try", ru: "Я стараюсь читать каждый день.", en: "I try to read every day.", key: "try to read" },
      { id: "forget", ru: "Я забыла купить молоко.", en: "I forgot to buy milk.", key: "forgot to buy" },
      { id: "learn", ru: "Я учусь готовить.", en: "I'm learning to cook.", key: "learning to cook" },
      { id: "promise", ru: "Он обещал прийти.", en: "He promised to come.", key: "promised to come" },
      { id: "modal", ru: "Я умею водить машину.", en: "I can drive.", key: "can drive|can drive a car" }
    ] }
];
