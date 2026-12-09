import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e05-check": {
    title: "🧠 Lesson 5 現在進行式與時間快篩",
    items: [
      { stmt: "現在進行式的標準結構是「主詞 ＋ Be 動詞（am/is/are） ＋ 現在分詞（V-ing）」。", ans: true, why: "千萬不能漏掉前面的 Be 動詞！不能寫成 He reading now.。" },
      { stmt: "動詞 write 和 dance 變現在分詞時，直接加 ing 寫成 writeing 與 danceing。", ans: false, why: "字尾是不發音的 e 時，必須「去 e 再加 ing」→ writing, dancing！" },
      { stmt: "詢問現在是幾點幾分，英文用「What time is it?」，回答時主詞用 It（It's 7:30.）。", ans: true, why: "時間、天氣、距離的虛主詞一律用 it。" },
      { stmt: "詢問「星期幾」用「What day is today?」，而星期名詞前面習慣用介系詞 on（on Sunday）。", ans: true, why: "特定某一天或星期幾前面用介系詞 on；時間點（如七點）用 at。" },
    ],
  },
};

const quizRows = [
  ["Lesson 5", "Listen! Someone ______ in the music room now.", ["is singing", "sing", "sings", "are singing"], "Listen! 與 now 提示「正在發生」，Someone（某人）視為單數。", "is singing（現在進行式）。"],
  ["Lesson 5", "下列動詞的「現在分詞（V-ing）」拼法，何者完全正確？", ["write → writing / run → running", "dance → danceing / swim → swiming", "sit → siting / make → makeing", "see → seing / shop → shoping"], "不發音 e 去 e 加 ing；短母音＋單子音重複字尾加 ing。", "writing 與 running 拼法完全正確。"],
  ["Lesson 5", "Look! The boys ______ basketball on the court.", ["are playing", "is playing", "playing", "play"], "Look! 提示現在進行式，the boys 是複數。", "are playing。"],
  ["Lesson 5", "A: What are you doing?  B: ______", ["I'm doing my homework.", "I do my homework.", "Yes, I am.", "I'm a student."], "What are you doing? 問「正在做什麼」，需用進行式回答且不能答 Yes/No。", "I'm doing my homework.。"],
  ["Lesson 5", "A: ______ is it?  B: It's ten thirty.", ["What time", "What day", "Where", "Who"], "回答是幾點幾分（10:30）。", "問幾點用 What time is it?。"],
  ["Lesson 5", "A: ______ is today?  B: It's Friday.", ["What day", "What time", "How old", "Who"], "回答是星期五（Friday）。", "問星期幾用 What day is today?（或 What day is it today?）。"],
  ["Lesson 5", "We have a big basketball game ______ Saturday morning.", ["on", "in", "at", "under"], "特定某天的早上／下午／晚上，介系詞用哪一個？", "只要提到「星期幾」或「特定某天早晚」，介系詞一律用 on。"],
  ["Lesson 5", "My mom gets up ______ six thirty every morning.", ["at", "on", "in", "to"], "明確的「幾點幾分」時間點前面用什麼介系詞？", "點鐘時刻前面用 at（at 6:30）。"],
  ["Lesson 5", "在「一週七天」的拼字中，下列哪一個星期名詞拼法「正確」？", ["Wednesday（星期三）", "Tusday（星期二）", "Thrusday（星期四）", "Saterday（星期六）"], "注意 Tuesday, Wednesday, Thursday, Saturday 拼字！", "Wednesday 拼法正確（注意 d 不發音但要寫出來）。"],
  ["Lesson 5", "「現在是九點十五分（9:15）」，英文除了說 nine fifteen，還可以怎麼說？", ["a quarter after nine", "half past nine", "a quarter to nine", "nine past fifteen"], "a quarter 是 15 分鐘；after/past 表「過了」，to 表「差幾分到」。", "a quarter after nine（九點過一刻）。"],
  ["Lesson 5", "「現在是八點四十五分（8:45）」用「差幾分到九點」怎麼表達？", ["a quarter to nine", "a quarter after eight", "half past eight", "fifteen to eight"], "差 15 分鐘到 9 點。", "a quarter to nine。"],
  ["Lesson 5", "Is Amy ______ a comic book in her room?", ["reading", "read", "reads", "to read"], "句首已經有 Be 動詞 Is，後面動詞用 V-ing 構成現在進行式。", "reading。"],
  ["Lesson 5", "What ______ Leo and his brother doing over there?", ["are", "is", "do", "does"], "Leo and his brother 是複數，且後面有 doing。", "are。"],
  ["Lesson 5", "下列哪一個動詞「一般不常」用於現在進行式（屬於狀態／擁有／喜好動詞）？", ["have（擁有）／like（喜歡）", "run（跑）", "swim（游泳）", "eat（吃）"], "表示喜好、擁有或感官狀態的動詞通常不用進行式（但 have 表「吃」時可用 having lunch）。", "表「擁有」的 have 與 like 通常不寫成進行式。"],
  ["Lesson 5", "「他們正在野餐」英文「野餐」片語怎麼說？", ["They are having a picnic.", "They are taking a picnic.", "They are doing a picnic.", "They are playing a picnic."], "have a picnic（野餐）中 have 表進行某活動，可用進行式 having。", "having a picnic。"],
  ["Lesson 5", "「從早上八點到下午五點」英文「從 A 到 B」介系詞怎麼搭配？", ["from 8:00 a.m. to 5:00 p.m.", "between 8:00 a.m. and 5:00 p.m.——也對，但課本最經典是 from... to...；找錯誤選項對比", "in 8:00 a.m. to 5:00 p.m.", "at 8:00 a.m. on 5:00 p.m."], "from... to...（從……到……）。", "from 8:00 a.m. to 5:00 p.m.。"],
];

const origExams = buildOriginals([
  ["週六下午的河濱公園好熱鬧：Max is jogging along the river, Lily and Tom are flying a kite, and Emma is reading under a big tree. 請問下列哪一個敘述符合公園裡的現況？", ["Lily 和 Tom 正在一起放風箏", "Max 正在大樹下睡覺", "Emma 正在河邊慢跑", "他們三個人正在踢足球"], "原文明確寫 Lily and Tom are flying a kite.。"],
  ["下列對話中，哪一組的時間與星期介系詞使用「完全正確」？", ["A: What time is the movie?  B: It's at seven thirty on Sunday evening.", "A: What day is today?  B: It's at Monday.", "A: When is the party?  B: It's in Saturday.", "A: What time is it?  B: It's on five o'clock."], "時刻點用 at（at 7:30），特定星期早晚用 on（on Sunday evening）。"],
  ["請選出四個選項中「現在分詞（V-ing）」全部拼對的一組：", ["sitting, swimming, making, studying", "siting, swiming, makeing, studying", "sitting, swimming, makeing, studing", "runing, shoping, writing, coming"], "sit→sitting、swim→swimming（重複字尾）；make→making（去 e）；study→studying（y 直接加 ing，不可去 y！）。"],
  ["老師在黑板上寫：\"Look! The baby ______! Be quiet!\" 請問空格最適合填入什麼？", ["is sleeping", "sleeps", "sleep", "sleeping"], "Look! 提示動作正在進行，故用現在進行式 is sleeping。"],
], 2);

export const ENG_L5 = {
  id: "eng-l5",
  code: "Lesson 5",
  unitWord: "課",
  title: "What Are You Doing?",
  lead: "學會使用現在進行式（be + V-ing）描述正在發生的動作，掌握 V-ing 拼字規則與時間、星期問答！",
  examTabNote: "8 題素養練習",
  media: {
    ...mediaPaths("e05", "e05_weekend_park.jpg"),
    audioDesc: "Look! They are flying a kite! 一次背熟 V-ing 去 e 與重複字尾規則，還有 at 點鐘、on 星期的時間介系詞！",
    audioOutline: [
      { section: "Lesson 5", sectionId: "sec-e05a", title: "現在進行式與 V-ing 拼法", desc: "be + V-ing；去不發音 e（writing）、短母音重複字尾（running）。" },
      { section: "Lesson 5", sectionId: "sec-e05b", title: "時間點、星期幾與介系詞", desc: "What time / What day 問句、a quarter / half、at + 時刻 vs on + 星期。" },
    ],
    simsHeading: "現在進行式拼法・即時互動實驗室",
    simsIntro: "切換直接加 ing、去 e 加 ing 與重複字尾三種變化，徹底避免段考拼字失分！",
  },
  sections: [
    {
      id: "sec-e05a",
      pill: "核心文法 1",
      title: "現在進行式（be + V-ing）與現在分詞拼法",
      img: "assets/e05/e05_weekend_park.jpg",
      imgCap: "Look! Everyone is enjoying the sunny afternoon: jogging, flying a kite, and reading!",
      points: [
        "<strong>句型結構</strong>：<code>主詞 ＋ am / is / are ＋ V-ing</code>，常用於 <code>now</code>、<code>Look!</code>、<code>Listen!</code> 提示正在進行的動作。",
        "<strong>V-ing 拼法三大規則</strong>：① 一般直接加 <code>-ing</code>（read→reading、study→studying）；② <strong>字尾不發音 e</strong> 去 e 加 <code>-ing</code>（write→writing、dance→dancing，但 see→seeing）；③ <strong>短母音＋單子音</strong> 重複字尾加 <code>-ing</code>（run→running、swim→swimming、sit→sitting）。",
      ],
      sim: "e05-ing",
      trap: "⚠️ 易錯提醒：study 變現在分詞是直接加 ing（studying），千萬不可以把 y 去掉！",
    },
    {
      id: "sec-e05b",
      pill: "核心文法 2",
      title: "時間、星期問答與時間介系詞",
      img: "assets/e05/e05_clock_schedule.jpg",
      imgCap: "What time is it? 用 at 接時刻點，用 on 接星期幾與特定早晚",
      points: [
        "<strong>問幾點 vs 問星期幾</strong>：<code>What time is it?</code> → <code>It's 7:30.</code>（＝ half past seven）；<code>What day is today?</code> → <code>It's Friday.</code>。",
        "<strong>時刻表示法</strong>：<code>a quarter</code>（15 分）；<code>after / past</code>（過幾分）；<code>to</code>（差幾分到下一點，如 8:45 = <code>a quarter to nine</code>）。",
        "<strong>時間介系詞鐵則</strong>：<code>at</code> ＋ 明確點鐘（at 6:30）；<code>on</code> ＋ 星期／特定某天早晚（on Monday / on Sunday morning）。",
      ],
      sim: "e05-check",
      trap: "⚠️ 易錯提醒：平常說「在早上」用 in the morning，但只要前面加上星期幾（如星期日早上），就必須改成「on Sunday morning」！",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "現在進行式 be + V-ing", color: "#0284c7", sectionId: "sec-e05a",
        children: [
          { id: "b1_1", label: "句子結構", detail: "S + am/is/are + V-ing（不可漏 be）。", examTip: "提示字：now, Look!, Listen!。" },
          { id: "b1_2", label: "V-ing 拼法", detail: "writing（去e）、running（重複字尾）、studying（直接加）。", examTip: "see → seeing 不去 e。" },
        ],
      },
      {
        id: "b2", label: "時間與星期", color: "#d97706", sectionId: "sec-e05b",
        children: [
          { id: "b2_1", label: "What time / What day", detail: "It's...（虛主詞 it）。", examTip: "a quarter = 15 分；half = 30 分。" },
          { id: "b2_2", label: "介系詞 at vs on", detail: "at 7:00；on Friday / on Sunday morning。", examTip: "Wednesday 注意拼字。" },
        ],
      },
    ],
  },
  flashcards: buildCards("e05", [
    ["Lesson 5", "現在進行式的句型結構是什麼？", "主詞 ＋ am / is / are ＋ V-ing。"],
    ["Lesson 5", "看到哪些提示字通常要用現在進行式？", "now, Look!, Listen!。"],
    ["Lesson 5", "write, dance, make 的現在分詞怎麼拼？", "writing, dancing, making（去不發音的 e 加 ing）。"],
    ["Lesson 5", "see 的現在分詞要去 e 嗎？", "不用！see → seeing（字尾 e 有發音）。"],
    ["Lesson 5", "run, swim, sit, shop 的現在分詞怎麼拼？", "running, swimming, sitting, shopping（重複字尾加 ing）。"],
    ["Lesson 5", "study 的現在分詞怎麼拼？", "studying（不可去 y）。"],
    ["Lesson 5", "問「現在幾點」英文怎麼說？", "What time is it?"],
    ["Lesson 5", "問「今天星期幾」英文怎麼說？", "What day is today?（或 What day is it today?）"],
    ["Lesson 5", "星期三（Wednesday）與星期二（Tuesday）怎麼拼？", "Wednesday / Tuesday。"],
    ["Lesson 5", "「點鐘時刻」前面要用哪個介系詞（at / on / in）？", "at（如 at 7:30）。"],
    ["Lesson 5", "「星期幾」與「星期幾的早上」前面要用哪個介系詞？", "on（如 on Friday, on Sunday morning）。"],
    ["Lesson 5", "a quarter 和 half 在時間裡各代表幾分鐘？", "a quarter ＝ 15 分鐘；half ＝ 30 分鐘。"],
    ["Lesson 5", "8:45 除了 eight forty-five 還可以怎麼說？", "a quarter to nine（九點差十五分）。"],
    ["Lesson 5", "9:30 除了 nine thirty 還可以怎麼說？", "half past nine（九點半）。"],
    ["Lesson 5", "「野餐」片語 have a picnic 可以用進行式嗎？", "可以！have 在此表「進行活動／吃喝」，可寫成 having a picnic。"],
    ["Lesson 5", "What are you doing? 可以回答 Yes, I am. 嗎？", "不行！要回答正在做的動作（如 I'm reading.）。"],
  ]),
  quiz: buildQuiz(quizRows, 2),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "文法精講", title: "現在進行式與時間星期表達完整解析", source: "YouTube 搜尋", desc: "搞懂 V-ing 變化規則與 at/on 時間介系詞。", queryUrl: yt("國中英語 現在進行式 What time What day") },
  ],
};
