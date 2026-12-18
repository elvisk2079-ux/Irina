// TITLE: some / any
// BOARD: Твои правила
// LEAD: Каждый правильный ответ — одна точка. Все точки зелёные — правило усвоено. Красная рамка — повтори это правило.
const META = { ls: "irina-some-any", cards: false, boardLabel: "Правила" };
const P = [
  { id: "plus", phrase: "I have some …", ru: "✚ утверждение → some" },
  { id: "minus", phrase: "I don't have any …", ru: "✖ отрицание → any" },
  { id: "q", phrase: "Do you have any …?", ru: "? вопрос → any" },
  { id: "offer", phrase: "Would you like some …?", ru: "☕ предложение, просьба → some" }
];
const DRILLS = [
  { type: "rule", title: "Запомни!", short: "Правило", instr: "",
    blocks: [
      { h: "✚ Утверждение → some", lines: [
        ["I have *some* money.", "У меня есть немного денег."],
        ["There are *some* apples in the fridge.", "В холодильнике есть яблоки."] ] },
      { h: "✖ Отрицание → any", lines: [
        ["I don't have *any* money.", "У меня совсем нет денег."],
        ["There aren't *any* apples.", "Яблок нет (ни одного)."] ] },
      { h: "? Вопрос → any", lines: [
        ["Do you have *any* money?", "У тебя есть деньги?"],
        ["Are there *any* apples?", "Есть яблоки?"] ] },
      { h: "☕ Но! Предложение и просьба → some", warn: true, lines: [
        ["Would you like *some* tea?", "предлагаем"],
        ["Can I have *some* water, please?", "просим"] ] },
      { h: "Где ставим", lines: [
        "some / any — перед неисчисляемыми (money, water, time) и перед множественным числом (apples, gifts)." ] }
    ] },

  { type: "sort", title: "some или any?", short: "some / any", buckets: ["some", "any"], instr: "",
    items: [
      { id: "plus", t: "I have ___ friends in London.", b: 0, why: "утверждение → some" },
      { id: "minus", t: "I don't have ___ friends here.", b: 1, why: "отрицание → any" },
      { id: "q", t: "Do you have ___ brothers or sisters?", b: 1, why: "вопрос → any" },
      { id: "plus", t: "There is ___ milk in the fridge.", b: 0, why: "утверждение → some" },
      { id: "minus", t: "There isn't ___ milk in the fridge.", b: 1, why: "отрицание → any" },
      { id: "q", t: "Is there ___ milk in the fridge?", b: 1, why: "вопрос → any" },
      { id: "offer", t: "Would you like ___ coffee?", b: 0, why: "предлагаем → some" },
      { id: "offer", t: "Can I have ___ water, please?", b: 0, why: "просим → some" },
      { id: "minus", t: "We didn't buy ___ gifts this year.", b: 1, why: "отрицание → any" },
      { id: "plus", t: "She bought ___ flowers for her mum.", b: 0, why: "утверждение → some" },
      { id: "q", t: "Are there ___ shops near your house?", b: 1, why: "вопрос → any" },
      { id: "minus", t: "He hasn't got ___ money.", b: 1, why: "отрицание → any" }
    ] },

  { type: "gaps", title: "Диалоги", short: "Диалоги", instr: "",
    items: [
      { id: "plus", t: "– Is there any milk? – Yes, there is {{*some|any}}." },
      { id: "minus", t: "– Is there any milk? – No, there isn't {{*any|some}}." },
      { id: "minus", t: "– Have you got any plans for Sunday? – No, I haven't got {{*any|some}} plans." },
      { id: "plus", t: "– Do you need any help? – Yes, I need {{*some|any}} help, thank you!" },
      { id: "q", t: "– Did you buy {{*any|some}} gifts? – No, I didn't." },
      { id: "offer", t: "– Would you like {{*some|any}} tea? – Yes, please!" },
      { id: "offer", t: "– Can I have {{*some|any}} cake? – Of course, here you are." },
      { id: "q", t: "– Are there {{*any|some}} shops near here? – Yes, round the corner." }
    ] },

  { type: "gaps", title: "Впиши some или any", short: "Впиши", instr: "",
    items: [
      { id: "plus", t: "There are [[some]] apples on the table." },
      { id: "minus", t: "There aren't [[any]] apples on the table." },
      { id: "q", t: "Are there [[any]] apples on the table?" },
      { id: "offer", t: "I'd like [[some]] soup, please." },
      { id: "q", t: "Has she got [[any]] children?" },
      { id: "minus", t: "I can't see [[any]] people in the street." },
      { id: "plus", t: "Let's buy [[some]] gifts for the kids." },
      { id: "offer", t: "Would you like [[some]] biscuits?" },
      { id: "minus", t: "My son didn't eat [[any]] breakfast." }
    ] },

  { type: "mcq", title: "Сделай отрицание или вопрос", short: "✖ / ?", instr: "",
    items: [
      { id: "minus", q: "I have some money. → ✖", o: ["I don't have any money.", "I don't have some money.", "I have any money."] },
      { id: "q", q: "There are some eggs. → ?", o: ["Are there any eggs?", "Are there some eggs?", "There are any eggs?"] },
      { id: "minus", q: "She bought some gifts. → ✖", o: ["She didn't buy any gifts.", "She didn't buy some gifts.", "She bought any gifts."] },
      { id: "minus", q: "There is some cheese. → ✖", o: ["There isn't any cheese.", "There isn't some cheese.", "There is any cheese."] },
      { id: "q", q: "He has some free time. → ?", o: ["Does he have any free time?", "Does he have some free time?", "Has he any some free time?"] },
      { id: "q", q: "You have some questions. → ?", o: ["Do you have any questions?", "Do you have some questions?", "You have any questions?"] }
    ] },

  { type: "tf", title: "Найди ошибку", short: "Ошибки", instr: "",
    items: [
      { id: "minus", t: "I don't have some time today.", ok: false, fix: "I don't have any time today." },
      { id: "offer", t: "Would you like some cake?", ok: true },
      { id: "q", t: "Are there some eggs in the fridge?", ok: false, fix: "Are there any eggs in the fridge?" },
      { id: "plus", t: "She has any good friends.", ok: false, fix: "She has some good friends." },
      { id: "minus", t: "We didn't see any helicopters.", ok: true },
      { id: "offer", t: "Can I have any sugar, please?", ok: false, fix: "Can I have some sugar, please?" },
      { id: "plus", t: "There is some bread on the table.", ok: true },
      { id: "q", t: "Have you got any money?", ok: true },
      { id: "plus", t: "He bought any new books.", ok: false, fix: "He bought some new books." }
    ] },

  { type: "order", title: "Собери предложение", short: "Порядок", instr: "",
    items: [
      { id: "plus", q: "У меня есть немного денег.", s: "I have some money." },
      { id: "minus", q: "В холодильнике нет молока.", s: "There isn't any milk in the fridge." },
      { id: "q", q: "У тебя есть вопросы?", s: "Do you have any questions?" },
      { id: "offer", q: "Хочешь чаю?", s: "Would you like some tea?" },
      { id: "plus", q: "Я купила несколько подарков.", s: "I bought some gifts." },
      { id: "minus", q: "У нас нет никаких планов.", s: "We don't have any plans." }
    ] },

  { type: "translate", title: "Скажи по-английски", short: "Перевод", instr: "",
    items: [
      { id: "plus", ru: "У меня есть немного денег.", en: "I have some money.", key: "some money" },
      { id: "minus", ru: "У меня совсем нет денег.", en: "I don't have any money.", key: "any money" },
      { id: "q", ru: "У тебя есть вопросы?", en: "Do you have any questions?", key: "any questions" },
      { id: "offer", ru: "Хочешь чаю?", en: "Would you like some tea?", key: "some tea" },
      { id: "minus", ru: "В холодильнике нет молока.", en: "There isn't any milk in the fridge.", key: "any milk|no milk" },
      { id: "plus", ru: "Я купила несколько подарков.", en: "I bought some gifts.", key: "some (gifts|presents)" },
      { id: "q", ru: "Есть рядом какие-нибудь магазины?", en: "Are there any shops near here?", key: "any shops" },
      { id: "offer", ru: "Можно мне воды, пожалуйста?", en: "Can I have some water, please?", key: "some water" }
    ] }
];
