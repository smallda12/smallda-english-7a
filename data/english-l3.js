import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e03-check": {
    title: "🧠 Lesson 3 Where 問句與地方介系詞快篩",
    items: [
      { stmt: "「Where is my watch?」回答時，地方介系詞片語前面必須搭配 Be 動詞（It's on the desk.）。", ans: true, why: "英文句子不可沒有動詞！不可寫成 It on the desk.。" },
      { stmt: "「next to」和「near」意思完全一樣，都是「緊鄰著、就在旁邊」。", ans: false, why: "next to 是「緊鄰在旁邊」；near 則是「在附近」（不一定緊貼著）。" },
      { stmt: "「between A and B」表示「在 A 與 B 兩者之間」。", ans: true, why: "三者以上之間則常用 among。" },
      { stmt: "「in front of」是「在……前面」，反義詞是「behind」（在……後面）。", ans: true, why: "注意：in front of 指物體外部的前面；in the front of 指物體內部的前端。" },
    ],
  },
};

const quizRows = [
  ["Lesson 3", "A: ______ is my wristwatch?  B: It's on the table.", ["Where", "Who", "What", "How"], "回答是地點位置（在桌上）。", "詢問地點用 Where。"],
  ["Lesson 3", "Look! The cute cat is hiding ______ the bed.", ["under", "between", "in front", "next"], "在床「下面」；注意 next 後面要加 to，in front 後面要加 of。", "under the bed（在床底下）。"],
  ["Lesson 3", "My schoolbag is ______ the desk and the chair.", ["between", "under", "on", "behind"], "後面有「A and B」兩樣東西！", "between A and B（在兩者之間）。"],
  ["Lesson 3", "The convenience store is ______ the post office. You can walk there in one minute.", ["next to", "next", "between", "under"], "緊鄰在……旁邊。", "next to（在……旁邊）。"],
  ["Lesson 3", "A: Where are my keys?  B: ______ in your schoolbag.", ["They're", "It's", "There's", "We're"], "keys 是複數！", "複數 keys 的代名詞用 They，故為 They're（They are）。"],
  ["Lesson 3", "「在教室前面（教室外部）」與「在……後面」的英文分別為何？", ["in front of / behind", "behind / under", "on / in", "near / between"], "front（前）、behind（後）。", "in front of（在……前面）／ behind（在……後面）。"],
  ["Lesson 3", "「在牆上（貼在牆面上）」的英文介系詞用哪一個？", ["on the wall", "in the wall", "under the wall", "between the wall"], "掛畫、時鐘貼在牆壁表面上，用 on。", "on the wall（接觸表面用 on）。"],
  ["Lesson 3", "Where ______ your brother and sister now?", ["are", "is", "am", "be"], "brother and sister 是兩個人（複數）。", "Where are + 複數主詞?"],
  ["Lesson 3", "下列哪一句話的文法「有誤」？", ["My book on the desk.", "My book is on the desk.", "Is my book on the desk?", "Where is my book?"], "英文句子必須有動詞（Be 動詞）！", "My book on the desk. 缺少 Be 動詞 is。"],
  ["Lesson 3", "「在樹上」如果是鳥停在樹枝上（外來物停在樹上）vs 果實長在樹上，介系詞各用什麼？", ["鳥在樹上用 in the tree；果實長在樹上用 on the tree", "兩者都只能用 on the tree", "兩者都只能用 in the tree", "用 under the tree"], "長在樹本身上的花果葉用 on；外來飛來的鳥或人躲在樹葉間用 in。", "鳥 in the tree；蘋果 on the tree。"],
  ["Lesson 3", "A: Is the dog behind the door?  B: No, it isn't. It's ______ the door.", ["in front of", "on", "between", "under"], "不是在門「後面」，而是在門「前面」。", "in front of the door。"],
  ["Lesson 3", "「失物招領處」在學校裡的英文怎麼說？", ["Lost and Found", "Look and See", "Stand and Sit", "Come and Go"], "遺失（Lost）與尋獲（Found）。", "Lost and Found（失物招領）。"],
  ["Lesson 3", "「在公園裡」的介系詞要用哪一個？", ["in the park", "on the park", "under the park", "between the park"], "在某個空間範圍裡面。", "in the park。"],
  ["Lesson 3", "「Where is Mom?」下列哪一個回答最適切？", ["She's in the kitchen.", "Yes, she is.", "She is a cook.", "She is forty."], "Where 問地點，不能用 Yes/No，也不能答職業或年齡。", "She's in the kitchen.（她在廚房裡）。"],
  ["Lesson 3", "「你的手錶在我的鉛筆盒裡面」怎麼翻譯？", ["Your watch is in my pencil case.", "Your watch in my pencil case.", "Your watch is on my pencil case.", "My pencil case is in your watch."], "在裡面用 in，且不可漏掉 is。", "Your watch is in my pencil case.。"],
  ["Lesson 3", "「桌子上有三本書」如果寫成「Three books ______ on the desk.」，空格填什麼？", ["are", "is", "am", "have"], "Three books 是複數主詞，搭配 are。", "are。"],
];

const origExams = buildOriginals([
  ["根據房間示意圖：手錶（Watch）放在書桌（Desk）上面，而盒子（Box）就在書桌的旁邊。請問下列哪一個英文句子完全符合圖意？", ["The watch is on the desk, and the box is next to the desk.", "The watch is under the desk, and the box is in the desk.", "The box is on the watch.", "The desk is in the box."], "手錶在書桌表面上用 on the desk，盒子在書桌旁用 next to the desk。", "room-map"],
  ["Mom: Sam, I can't find my glasses. Are they on the sofa?\nSam: No, they aren't. Look! They are ______ the dining table and the chair.\n請問 Sam 發現媽媽的眼鏡在哪裡？", ["between（在餐桌與椅子之間）", "on（在上面）", "in（在裡面）", "behind（在後面）"], "後面有「the dining table and the chair」兩樣物品，只能填入 between。"],
  ["下列對話中，哪一組問答「邏輯與文法完全正確」？", ["A: Where are Tom and Amy?  B: They are in the living room.", "A: Where is the cat?  B: Yes, it's under the table.", "A: Where are my keys?  B: It's on the desk.", "A: Where is your father?  B: He is a doctor."], "B 錯在用 Yes 答 Where；C 錯在 keys 複數用 It's；D 錯在答職業而非地點。"],
  ["老師問：\"Where is the bird?\" 同學看到一隻麻雀正停在大樹的樹枝葉叢裡，最道地的英文回答是？", ["It is in the tree.", "It is on the tree.", "It is under the tree.", "It is between the tree."], "外來的鳥兒停在樹枝間，介系詞使用 in the tree（長在樹上的葉與果才用 on the tree）。"],
], 3);
origExams[0].svg = "room-map";

export const ENG_L3 = {
  id: "eng-l3",
  code: "Lesson 3",
  unitWord: "課",
  title: "Where Is My Watch?",
  lead: "學會用 Where 詢問人或物品位置，並精準運用 in, on, under, next to, behind, between 等地方介系詞！",
  examTabNote: "8 題素養練習",
  media: {
    ...mediaPaths("e03", "e03_messy_room.jpg"),
    audioDesc: "我的手錶跑去哪了？在桌上 on、在書包裡 in、在床下 under！一次搞懂介系詞與「鳥在樹上」的經典考點！",
    audioOutline: [
      { section: "Lesson 3", sectionId: "sec-e03a", title: "Where 問句與句子結構", desc: "Where + be + 主詞? 回答切記不可漏掉 Be 動詞。" },
      { section: "Lesson 3", sectionId: "sec-e03b", title: "七大地方介系詞辨析", desc: "in, on, under, near, next to, behind, in front of, between。" },
    ],
    simsHeading: "地方介系詞空間定位・即時互動實驗室",
    simsIntro: "點擊不同介系詞按鈕，觀察手錶相對於書桌和盒子的空間位置變化！",
  },
  sections: [
    {
      id: "sec-e03a",
      pill: "核心文法 1",
      title: "Where 問句與地方介系詞",
      img: "assets/e03/e03_messy_room.jpg",
      imgCap: "手錶在桌上 (on)、書包在椅下 (under)、貓咪在窗簾後 (behind)",
      points: [
        "<strong>Where 問句</strong>：<code>Where ＋ be 動詞 ＋ (the / 所有格) ＋ 主詞?</code>。回答時主詞改為代名詞 <code>It / They / He / She</code>，<strong>絕不可省略 Be 動詞</strong>。",
        "<strong>基礎介系詞</strong>：<code>in</code>（在裡面）、<code>on</code>（在表面上）、<code>under</code>（在下面）、<code>near</code>（在附近）、<code>next to</code>（緊鄰在旁邊）。",
        "<strong>前後與兩者之間</strong>：<code>in front of</code>（在外部前面）、<code>behind</code>（在後面）、<code>between A and B</code>（在 A 與 B 之間）。",
      ],
      sim: "e03-prep",
      trap: "⚠️ 易錯提醒：next 後面必須加 to（next to）；in front 後面必須加 of（in front of）！",
    },
    {
      id: "sec-e03b",
      pill: "生活應用與陷阱",
      title: "Lost and Found 與經典介系詞陷阱",
      img: "assets/e03/e03_lost_found.jpg",
      imgCap: "到學校 Lost and Found（失物招領處）找回遺失的手錶與鑰匙",
      points: [
        "<strong>樹上的介系詞</strong>：長在樹上的花、果、葉用 <code>on the tree</code>；外來飛停在樹上的鳥用 <code>in the tree</code>。",
        "<strong>牆上的介系詞</strong>：掛在牆面上的畫或時鐘用 <code>on the wall</code>；嵌在牆壁裡或牆上的洞用 <code>in the wall</code>。",
        "<strong>必背物品字彙</strong>：<code>watch</code>（手錶）、<code>glasses</code>（眼鏡，恆複數）、<code>keys</code>（鑰匙）、<code>sofa</code>（沙發）、<code>kitchen</code>（廚房）。",
      ],
      sim: "e03-check",
      trap: "⚠️ 易錯提醒：glasses（眼鏡）有兩個鏡片，在英文裡恆為複數，所以問眼鏡在哪裡要用「Where are my glasses?」！",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "Where 問句", color: "#0284c7", sectionId: "sec-e03a",
        children: [
          { id: "b1_1", label: "Where + be + S?", detail: "不可用 Yes/No 回答。", examTip: "回答別忘寫 Be 動詞（It's / They're）。" },
          { id: "b1_2", label: "複數物品陷阱", detail: "glasses, keys 恆用 are / They're。", examTip: "Where are my glasses?" },
        ],
      },
      {
        id: "b2", label: "地方介系詞", color: "#059669", sectionId: "sec-e03b",
        children: [
          { id: "b2_1", label: "空間方位", detail: "in, on, under, next to, behind, in front of, between。", examTip: "between A and B（兩者之間）。" },
          { id: "b2_2", label: "樹上與牆上", detail: "外來鳥 in the tree；果實 on the tree。", examTip: "畫掛牆面用 on the wall。" },
        ],
      },
    ],
  },
  flashcards: buildCards("e03", [
    ["Lesson 3", "詢問某人／某物「在哪裡」用哪一個疑問詞？", "Where（Where + be + 主詞?）。"],
    ["Lesson 3", "「在……上面（接觸表面）」與「在……下面」介系詞各為何？", "on / under。"],
    ["Lesson 3", "「在……裡面」與「在……後面」介系詞各為何？", "in / behind。"],
    ["Lesson 3", "「緊鄰在……旁邊」介系詞片語怎麼寫？", "next to（不可漏掉 to）。"],
    ["Lesson 3", "「在……前面」介系詞片語怎麼寫？", "in front of（不可漏掉 of）。"],
    ["Lesson 3", "「在 A 與 B 兩者之間」怎麼說？", "between A and B。"],
    ["Lesson 3", "My book on the desk. 這句話哪裡錯了？", "少了 Be 動詞 is（應為 My book is on the desk.）。"],
    ["Lesson 3", "「眼鏡」glasses 當主詞時，Be 動詞用 is 還是 are？", "are（glasses 為成對複數名詞）。"],
    ["Lesson 3", "一隻鳥停在樹上，用 in the tree 還是 on the tree？", "in the tree（外來物在樹枝間）。"],
    ["Lesson 3", "蘋果長在樹上，用 in the tree 還是 on the tree？", "on the tree（生長在樹上）。"],
    ["Lesson 3", "一幅畫掛在牆上，用 on the wall 還是 in the wall？", "on the wall。"],
    ["Lesson 3", "「失物招領處」英文怎麼說？", "Lost and Found。"],
    ["Lesson 3", "「客廳」與「廚房」英文怎麼拼？", "living room / kitchen。"],
    ["Lesson 3", "「手錶」的複數形怎麼拼？", "watches（ch 結尾加 -es）。"],
    ["Lesson 3", "near 與 next to 的差別為何？", "near 是「在附近」；next to 是「緊鄰在旁邊」。"],
    ["Lesson 3", "Where are the keys? 回答開頭用 It's 還是 They're？", "They're（因為 keys 是複數）。"],
  ]),
  quiz: buildQuiz(quizRows, 3),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "文法精講", title: "Where 問句與地方介系詞圖解教學", source: "YouTube 搜尋", desc: "徹底分清 in, on, under, next to, between。", queryUrl: yt("國中英語 Where 地方介系詞") },
  ],
};
