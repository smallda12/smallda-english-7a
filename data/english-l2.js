import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e02-check": {
    title: "🧠 Lesson 2 單複數與指示代名詞快篩",
    items: [
      { stmt: "「What are these?」回答時要用「They are...」，不可以用「These are...」。", ans: true, why: "問句用 this/that，答句用 it；問句用 these/those，答句要用 they！" },
      { stmt: "名詞字尾是 s, x, ch, sh 時，變複數要加 -es（例如 box → boxes, watch → watches）。", ans: true, why: "發音需要多加一個音節，故字尾加 -es。" },
      { stmt: "「sheep（綿羊）」和「fish（魚）」的複數形要加上 -s 變成 sheeps 與 fishs。", ans: false, why: "sheep、deer 單複數同形；fish 指魚的數量時通常也是單複數同形（fishes 指不同種類的魚）。" },
      { stmt: "以「母音 + y」結尾的名詞（如 boy, toy），變複數要去 y 加 ies。", ans: false, why: "只有「子音 + y」才去 y 加 ies（如 baby → babies）；「母音 + y」直接加 s（boys, toys）！" },
    ],
  },
};

const quizRows = [
  ["Lesson 2", "A: What are these?  B: ______ my new comic books.", ["They are", "These are", "It is", "Those are"], "回答 What are these/those? 要用人稱代名詞複數！", "They are...（問句用 these/those，回答改用 they）。"],
  ["Lesson 2", "A: Is ______ your pencil box over there?  B: Yes, it is.", ["that", "this", "these", "those"], "over there 表示「在那邊（遠處）」，且 pencil box 是單數。", "遠處單數用 that。"],
  ["Lesson 2", "下列名詞的「複數形」拼法，何者正確？", ["box → boxes / watch → watches", "bus → buss / baby → babys", "boy → boies / woman → womans", "sheep → sheeps / mouse → mouses"], "s/x/ch/sh 加 es；子音+y 去 y 加 ies；不規則變化背起來！", "box → boxes、watch → watches 完全正確。"],
  ["Lesson 2", "Look! There are three ______ and two ______ in the picture.", ["men / women", "man / woman", "mans / womans", "men / womans"], "man → men；woman → women。", "不規則複數為 men 與 women。"],
  ["Lesson 2", "A: Are those ______?  B: No, they are zebras.", ["horses", "horse", "a horse", "horse's"], "those（那些）後面搭配複數名詞。", "horses（馬的複數）。"],
  ["Lesson 2", "下列哪一個單字的複數變化是「單複數同形」？", ["sheep", "giraffe", "koala", "fox"], "一隻綿羊 a sheep，五隻綿羊 five sheep。", "sheep 單複數同形（fox → foxes）。"],
  ["Lesson 2", "「這是我姐姐們的房間」，所有格「姐姐們的（sisters'）」應該怎麼寫？", ["my sisters' room", "my sister's room", "my sisters's room", "my sister room"], "規則複數名詞字尾已有 s，所有格只需加「'」即可！", "my sisters' room。"],
  ["Lesson 2", "A: What is ______?  B: ______ a cute koala.", ["this / It's", "these / They're", "those / It's", "that / They're"], "What is this/that? 單數問，用 It is (It's) 單數答。", "this / It's。"],
  ["Lesson 2", "Gary and his uncle ______ in Japan now.", ["are", "is", "am", "be"], "Gary and his uncle 是兩個人（複數主詞）。", "複數主詞用 are。"],
  ["Lesson 2", "單數可數名詞（如 teacher, watch）單獨出現在句子裡，前面通常必須加什麼？", ["冠詞 a/an/the 或所有格／指示詞", "什麼都不用加", "一定要加 -es", "一定要加 they"], "英文單數可數名詞不能光溜溜裸奔！", "例如 a teacher、the watch、my book。"],
  ["Lesson 2", "下列哪一個單字變複數時要去 y 加 ies？", ["city（城市）", "toy（玩具）", "boy（男孩）", "key（鑰匙）"], "找「子音 + y」結尾的字！", "city 是 t（子音）+ y → cities；toy/boy/key 皆為母音 + y，直接加 s。"],
  ["Lesson 2", "「那些盒子是空的。」下列翻譯何者正確？", ["Those boxes are empty.", "That boxes are empty.", "Those box are empty.", "These box is empty."], "those（那些）配複數名詞 boxes 與複數動詞 are。", "Those boxes are empty.。"],
  ["Lesson 2", "A: Who are those girls?  B: ______ my cousins.", ["They are", "These are", "She is", "It is"], "回答 those girls（複數人），代名詞用 They。", "They are my cousins.。"],
  ["Lesson 2", "「a / an」的區別在於後面接的字開頭是？", ["子音「發音」用 a；母音「發音」用 an", "字母大小寫", "名詞的價格", "名詞有沒有生命"], "重點是「發音」而不只是字母！例如 an hour（h 不發音）、a university（發 /ju/ 子音）。", "子音發音用 a，母音發音用 an。"],
  ["Lesson 2", "下列哪一組單字的「複數形」是不規則變化？", ["foot → feet / tooth → teeth", "desk → desks / chair → chairs", "class → classes / dish → dishes", "book → books / pen → pens"], "oo 變成 ee 的不規則複數。", "foot → feet、tooth → teeth。"],
  ["Lesson 2", "「Julie 和 Tina 的共同媽媽（同一位媽媽）」所有格怎麼寫？", ["Julie and Tina's mom", "Julie's and Tina's mom", "Julie's and Tina mom", "Julies and Tinas mom"], "兩人「共有」一個東西時，只在最後一個人名加 's；「各自擁有」才兩人都加 's。", "共同擁有只在最後人名加 's：Julie and Tina's mom。"],
];

const origExams = buildOriginals([
  ["動物園導覽牌寫著：\"Look at those giraffes! Their necks are very long. That baby giraffe is drinking water.\" 請問導覽牌中提到的「baby giraffe」有幾隻？", ["1 隻", "2 隻", "3 隻", "無法判斷"], "句中使用單數指示形容詞 That 與單數動詞 is drinking，故為 1 隻。"],
  ["下列英文句子中，哪一句的名詞單複數與所有格使用「完全正確」？", ["There are two mice and three sheep in the box.", "My brothers's watches are on the desk.", "What are this? They are my erasers.", "She is an university student in Taipei."], "B 複數所有格應為 brothers'；C 應為 What is this 或 What are these；D university 開頭發子音 /j/ 應用 a。"],
  ["媽媽對小明說：\"Please put these apples in the basket and put those toys in the box.\" 請問 apples 和 toys 哪一個離媽媽比較近？", ["apples 比較近（用 these），toys 比較遠（用 those）", "toys 比較近", "兩者一樣近", "都放在同一個盒子裡"], "指示代名詞 these 表「近處這些」，those 表「遠處那些」。"],
  ["下列單字「a / an」的搭配，何者正確？", ["an honest boy / a useful book", "a honest boy / an useful book", "a hour / an umbrella", "an European / a apple"], "honest 的 h 不發音（母音開頭）用 an；useful 開頭發 /ju/ 子音用 a。"],
], 2);

export const ENG_L2 = {
  id: "eng-l2",
  code: "Lesson 2",
  unitWord: "課",
  title: "What Are These?",
  lead: "學會區分遠近單複數指示代名詞（this / that / these / those），並徹底掌握名詞單複數與所有格變化規則！",
  examTabNote: "8 題素養練習",
  media: {
    ...mediaPaths("e02", "e02_zoo_animals.jpg"),
    audioDesc: "近處用 this/these，遠處用 that/those！一次記熟名詞複數加 s/es/ies 與 sheep, mice 等不規則變化！",
    audioOutline: [
      { section: "Lesson 2", sectionId: "sec-e02a", title: "指示代名詞與問答轉換", desc: "this/that 用 it 答；these/those 用 they 答。" },
      { section: "Lesson 2", sectionId: "sec-e02b", title: "名詞單複數與共有／各自所有格", desc: "s/x/ch/sh 加 es、不規則複數與 Julie and Tina's 共有規則。" },
    ],
    simsHeading: "指示代名詞與單複數・即時互動實驗室",
    simsIntro: "切換近遠與不規則變化按鈕，秒懂問句與答句的代名詞轉換！",
  },
  sections: [
    {
      id: "sec-e02a",
      pill: "核心文法 1",
      title: "指示代名詞與複數主詞",
      img: "assets/e02/e02_zoo_animals.jpg",
      imgCap: "近處的無尾熊用 this、遠處的一群長頸鹿用 those",
      points: [
        "<strong>遠近單複數</strong>：近處單數 <code>this</code>／複數 <code>these</code>；遠處單數 <code>that</code>／複數 <code>those</code>。",
        "<strong>問答轉換鐵則</strong>：問 <code>What is this / that?</code> → 用 <code>It is...</code> 答；問 <code>What are these / those?</code> → 用 <code>They are...</code> 答。",
        "<strong>複數主詞三類</strong>：複數名詞、<code>A and B</code>、複數代名詞（you, we, they），一律配 <code>are</code>。",
      ],
      sim: "e02-plural",
      trap: "⚠️ 易錯提醒：不要把 What are these? 回答成 These are boxes.，標準文法要用 They are boxes.！",
    },
    {
      id: "sec-e02b",
      pill: "核心文法 2",
      title: "名詞單複數變化與名詞所有格",
      img: "assets/e02/e02_gift_boxes.jpg",
      imgCap: "one box → two boxes；子音＋y 去 y 加 ies，母音＋y 直接加 s",
      points: [
        "<strong>規則複數</strong>：一般加 <code>-s</code>；字尾 <code>s/x/sh/ch/o</code> 加 <code>-es</code>（boxes, watches）；<strong>子音＋y</strong> 去 y 加 <code>-ies</code>（cities）；<strong>母音＋y</strong> 直接加 <code>-s</code>（boys, toys）。",
        "<strong>不規則與同形</strong>：<code>man→men</code>、<code>woman→women</code>、<code>child→children</code>、<code>mouse→mice</code>、<code>foot→feet</code>；<code>sheep / deer</code> 單複數同形。",
        "<strong>所有格規則</strong>：複數字尾已有 s 時只加 <code>'</code>（<code>my sisters' room</code>）；兩人共有只在最後加 <code>'s</code>（<code>Julie and Tina's mom</code>）。",
      ],
      sim: "e02-check",
      trap: "⚠️ 易錯提醒：a / an 看的是「開頭發音」而不是字母！an hour（h 不發音）、a useful book（u 發 /ju/ 子音）。",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "指示代名詞", color: "#0284c7", sectionId: "sec-e02a",
        children: [
          { id: "b1_1", label: "近 this/these vs 遠 that/those", detail: "單數配 is，複數配 are。", examTip: "問 these/those → 答 They are..." },
          { id: "b1_2", label: "a / an 用法", detail: "看發音而非字母（an hour, a unit）。", examTip: "單數可數名詞前需有限定詞。" },
        ],
      },
      {
        id: "b2", label: "名詞單複數與所有格", color: "#d97706", sectionId: "sec-e02b",
        children: [
          { id: "b2_1", label: "規則與不規則複數", detail: "boxes, cities, boys, men, mice, sheep。", examTip: "sheep/deer 單複數同形。" },
          { id: "b2_2", label: "所有格變化", detail: "sisters'（複數）；A and B's（共有）。", examTip: "各自擁有才 A's and B's。" },
        ],
      },
    ],
  },
  flashcards: buildCards("e02", [
    ["Lesson 2", "近處單數、近處複數、遠處單數、遠處複數指示代名詞各是什麼？", "this / these / that / those。"],
    ["Lesson 2", "What are these? 回答時主詞要用什麼代名詞？", "They（They are...）。"],
    ["Lesson 2", "box, watch, bus 的複數形怎麼拼？", "boxes, watches, buses（字尾加 -es）。"],
    ["Lesson 2", "baby 與 boy 的複數形各怎麼拼？", "babies（子音+y 去 y 加 ies）；boys（母音+y 直接加 s）。"],
    ["Lesson 2", "man, woman, child 的複數形各為何？", "men, women, children。"],
    ["Lesson 2", "mouse, foot, tooth 的複數形各為何？", "mice, feet, teeth。"],
    ["Lesson 2", "sheep 與 deer 的複數形為何？", "sheep, deer（單複數同形）。"],
    ["Lesson 2", "a 與 an 怎麼判斷使用時機？", "看後方單字的「開頭發音」（母音發音用 an，子音發音用 a）。"],
    ["Lesson 2", "hour（小時）與 honest（誠實的）前面用 a 還是 an？", "an（因為 h 不發音，開頭為母音）。"],
    ["Lesson 2", "useful 與 university 前面用 a 還是 an？", "a（因為開頭發 /ju/ 子音）。"],
    ["Lesson 2", "「我姐姐們的房間」所有格怎麼寫？", "my sisters' room（字尾已有 s 只加 '）。"],
    ["Lesson 2", "「兒童節」Children's Day 的所有格怎麼寫？", "Children's（字尾沒有 s 要加 's）。"],
    ["Lesson 2", "「Amy 和 Ben 共同的房間」與「各自不同的房間」怎麼區分？", "共有：Amy and Ben's room；各自：Amy's and Ben's rooms。"],
    ["Lesson 2", "What is that? 回答時主詞用什麼？", "It（It is...）。"],
    ["Lesson 2", "zebra 與 giraffe 的複數直接加什麼？", "直接加 -s（zebras, giraffes）。"],
    ["Lesson 2", "my cat and my dog 當主詞時，Be 動詞用哪一個？", "are（以 and 連接的複數主詞）。"],
  ]),
  quiz: buildQuiz(quizRows, 2),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "文法精講", title: "指示代名詞 this/that/these/those 與名詞複數", source: "YouTube 搜尋", desc: "輕鬆分清複數拼法與所有格規則。", queryUrl: yt("國中英語 this that these those 複數") },
  ],
};
