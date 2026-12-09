import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e00-check": {
    title: "🧠 Get Ready 基礎句型快篩",
    items: [
      { stmt: "「What's your name?」中的 What's 是 What is 的縮寫。", ans: true, why: "What's ＝ What is；My name's ＝ My name is。" },
      { stmt: "別人對你說「Nice to meet you.」，你只要回答「Thank you.」最標準。", ans: false, why: "最自然道地的回應是「Nice to meet you, too.」（也很高興認識你）。" },
      { stmt: "「Good evening.」是晚上見面打招呼；睡前道晚安則說「Good night.」。", ans: true, why: "Good evening 用於見面問候，Good night 用於睡前道別。" },
      { stmt: "教室用語「Please stand up.」如果要改寫，Please 也可以放在句尾變成「Stand up, please.」。", ans: true, why: "Please 放在句尾時前面要加逗號「, please.」。" },
    ],
  },
};

const quizRows = [
  ["Get Ready", "A: What's your name?  B: ______, Amy.", ["I'm Amy", "You're Amy", "He's Amy", "It's Amy"], "回答「你叫什麼名字」要用第一人稱 I。", "I'm Amy.（＝ I am Amy.）或 My name is Amy.。"],
  ["Get Ready", "A: Nice to meet you!  B: ______", ["Nice to meet you, too.", "I'm fine, thank you.", "Goodbye!", "You're welcome."], "回應「很高興認識你」。", "Nice to meet you, too.。"],
  ["Get Ready", "晚上在補習班剛見到老師，應該怎麼打招呼最禮貌？", ["Good evening, Ms. Lin.", "Good night, Ms. Lin.", "Good morning, Ms. Lin.", "See you tomorrow."], "見面問候用 Good evening；睡前道別才用 Good night。", "晚上見面問候為 Good evening。"],
  ["Get Ready", "上課了，老師請全班同學「起立」，應該說哪一句？", ["Stand up, please.", "Sit down, please.", "Open your book.", "Close the door."], "stand up（站起來）、sit down（坐下）。", "Stand up, please.。"],
  ["Get Ready", "當同學把你的鉛筆撿起來還給你，你應該說什麼？", ["Thank you.", "I'm sorry.", "Excuse me.", "Look at me."], "表達感謝。", "Thank you. / Thanks.。"],
  ["Get Ready", "請問英文中「What is your name?」縮寫後怎麼寫？", ["What's your name?", "Whats your name?", "What're your name?", "What'm your name?"], "What ＋ is 縮寫為 What's。", "What's your name?。"],
  ["Get Ready", "老師說「Open your books, please.」，這句話是什麼意思？", ["請打開你們的課本。", "請闔上你們的課本。", "請看黑板。", "請把書收起來。"], "open（打開）vs close（關上／闔上）。", "Open your books, please.＝請打開課本。"],
  ["Get Ready", "下列哪一個單字指的是「橡皮擦」？", ["eraser", "ruler", "marker", "pencil case"], "擦掉鉛筆字的工具。", "eraser（橡皮擦）；ruler（尺）；marker（麥克筆）。"],
  ["Get Ready", "英文 26 個字母中，哪 5 個是母音字母（vowels）？", ["A, E, I, O, U", "A, B, C, D, E", "A, E, I, O, Y", "B, C, D, F, G"], "常見的五大母音字母。", "a, e, i, o, u 為母音字母。"],
  ["Get Ready", "英文數字「11、12、13」的正確拼法為何？", ["eleven, twelve, thirteen", "ten-one, ten-two, thirteen", "eleven, twenty, thirty", "eleben, twleve, thirteen"], "注意 12 (twelve) 與 13 (thirteen) 拼法。", "eleven (11), twelve (12), thirteen (13)。"],
  ["Get Ready", "「Excuse me.」通常在什麼情況下使用？", ["借過、打擾一下或請問問題前", "剛睡醒的時候", "晚上要睡覺的時候", "回答謝謝的時候"], "禮貌引起別人注意或借過。", "Excuse me.（不好意思／借過一下）。"],
  ["Get Ready", "A: How are you?  B: ______, thank you.", ["I'm fine", "I'm Amy", "Yes, I do", "Nice to meet you"], "問候「你好嗎？」的標準回答。", "I'm fine, thank you.（或 I'm great / good）。"],
  ["Get Ready", "教室用語「Listen carefully.」的意思是什麼？", ["仔細聽。", "大聲唸出來。", "寫在筆記本上。", "舉起你的手。"], "listen（聽）、carefully（仔細地）。", "Listen carefully.＝仔細聽。"],
  ["Get Ready", "「Raise your hand.」是什麼意思？", ["舉起你的手。", "拍拍手。", "坐下。", "看著老師。"], "raise（舉起）、hand（手）。", "Raise your hand.＝舉手。"],
  ["Get Ready", "下列哪一組縮寫是「錯誤」的？", ["Iam → I'm（少了一個空格，但縮寫 I'm 正確；找真正錯的：What is → Whats'）", "My name is → My name's", "You are → You're", "It is → It's"], "注意撇號（apostrophe）的位置！", "What is 應縮寫為 What's（撇號在 t 與 s 之間），不是 Whats'。"],
  ["Get Ready", "「書包」與「鉛筆盒」的英文分別是什麼？", ["schoolbag / pencil case", "blackboard / desk", "eraser / ruler", "notebook / marker"], "bag（袋子）、case（盒）。", "schoolbag（書包）、pencil case（鉛筆盒）。"],
];

const origExams = buildOriginals([
  ["開學第一天，新同學 Lisa 走進教室，想禮貌地向鄰座同學介紹自己並詢問對方名字，下列哪一組對話最自然？", ["Hi! I'm Lisa. What's your name?", "Good night! I'm Lisa. Who are you?", "Excuse me. Sit down, please.", "Thank you. Nice to meet you, too."], "初次見面先打招呼、報上名字再問 What's your name? 最自然禮貌。"],
  ["英語課上老師說：\"Put away your comic books and open your English books to page 10.\" 請問老師要學生做什麼？", ["把漫畫書收起來，並把英語課本翻到第 10 頁", "拿出漫畫書唸給大家聽", "把英語課本闔上放進書包", "站起來回答第 10 題"], "put away（收起來）、open... to page 10（翻到第 10 頁）。"],
  ["當你在走廊不小心撞到同學時，應該說什麼比較禮貌？", ["I'm sorry.", "You're welcome.", "Good morning.", "Stand up."], "撞到人表示歉意應說 I'm sorry.。"],
  ["下列英文數字拼寫與阿拉伯數字的配對，何者完全正確？", ["fifteen (15) / twenty (20)", "fourteen (40) / twelve (12)", "eighteen (80) / eleven (11)", "thirteen (30) / nineteen (19)"], "fourteen 是 14、eighteen 是 18、thirteen 是 13；唯有 fifteen (15) / twenty (20) 正確。"],
], 0);

export const ENG_GR = {
  id: "eng-gr",
  code: "Get Ready",
  unitWord: "單元",
  title: "認識與問候",
  lead: "從校園打招呼、詢問姓名、教室用語到基礎數字與字母，輕鬆跨出國中英語的第一步！",
  examTabNote: "4 題素養練習",
  media: {
    ...mediaPaths("e00", "e00_classroom_greeting.jpg"),
    audioDesc: "Nice to meet you! 一次掌握早中晚問候、What's your name 縮寫與必備教室指令！",
    audioOutline: [
      { section: "Get Ready", sectionId: "sec-e00a", title: "日常問候與詢問姓名", desc: "早中晚問候語差異，What's your name? 與縮寫規則。" },
      { section: "Get Ready", sectionId: "sec-e00b", title: "教室用語與文具數字", desc: "Open your book / Stand up / 文具單字與 1～20 拼法。" },
    ],
    simsHeading: "問候與教室用語・即時互動實驗室",
    simsIntro: "切換不同情境按鈕，聽看最道地的打招呼與教室指令句型！",
  },
  sections: [
    {
      id: "sec-e00a",
      pill: "核心對話",
      title: "打招呼、道別與詢問姓名",
      img: "assets/e00/e00_classroom_greeting.jpg",
      imgCap: "開學在校園微笑揮手說 Hello 與 Nice to meet you!",
      points: [
        "<strong>早中晚問候</strong>：<code>Good morning.</code>（早安）／<code>Good afternoon.</code>（午安）／<code>Good evening.</code>（晚安見面問候）／<code>Good night.</code>（睡前道晚安）。",
        "<strong>詢問姓名</strong>：<code>What's your name?</code>（＝ What is your name?）→ 回答 <code>My name is...</code> 或 <code>I'm...</code>。",
        "<strong>初次見面</strong>：<code>Nice to meet you.</code> → 回應 <code>Nice to meet you, too.</code>。",
      ],
      sim: "e00-greet",
      trap: "⚠️ 易錯提醒：Good evening 用在晚上「見面」打招呼，Good night 才是晚上「道別或睡前」說晚安！",
    },
    {
      id: "sec-e00b",
      pill: "教室用語與字彙",
      title: "教室指令、文具單字與數字 1～20",
      img: "assets/e00/e00_school_supplies.jpg",
      imgCap: "pencil case, eraser, ruler 與 notebook 都是每天課桌必備文具",
      points: [
        "<strong>常用教室用語</strong>：<code>Stand up.</code>（起立）、<code>Sit down.</code>（坐下）、<code>Open / Close your book.</code>（打開／闔上課本）、<code>Raise your hand.</code>（舉手）、<code>Listen carefully.</code>（仔細聽）。",
        "<strong>必背文具</strong>：<code>eraser</code>（橡皮擦）、<code>ruler</code>（尺）、<code>marker</code>（麥克筆）、<code>pencil case</code>（鉛筆盒）、<code>schoolbag</code>（書包）。",
        "<strong>易錯數字拼法</strong>：<code>eleven</code> (11)、<code>twelve</code> (12)、<code>thirteen</code> (13)、<code>fifteen</code> (15)、<code>twenty</code> (20)。",
      ],
      sim: "e00-check",
      trap: "⚠️ 易錯提醒：13 是 thirteen、15 是 fifteen，不要拼成 threteen 或 fiveteen！",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "問候與自我介紹", color: "#0284c7", sectionId: "sec-e00a",
        children: [
          { id: "b1_1", label: "What's your name?", detail: "My name is... / I'm...", examTip: "What's = What is。" },
          { id: "b1_2", label: "Nice to meet you.", detail: "回應加 too。", examTip: "Good evening vs Good night。" },
        ],
      },
      {
        id: "b2", label: "教室用語與文具", color: "#059669", sectionId: "sec-e00b",
        children: [
          { id: "b2_1", label: "教室指令", detail: "Stand up / Sit down / Raise your hand.", examTip: "Please 可放句首或句尾加逗號。" },
          { id: "b2_2", label: "文具與數字", detail: "eraser, ruler, twelve(12), fifteen(15).", examTip: "五大母音 A, E, I, O, U。" },
        ],
      },
    ],
  },
  flashcards: buildCards("e00", [
    ["Get Ready", "What's your name? 的完整寫法是什麼？", "What is your name?（你叫什麼名字？）"],
    ["Get Ready", "Nice to meet you. 的標準回應是？", "Nice to meet you, too."],
    ["Get Ready", "晚上見面問候與睡前道晚安分別怎麼說？", "見面用 Good evening.；睡前用 Good night."],
    ["Get Ready", "「請起立」與「請坐下」英文怎麼說？", "Stand up, please. / Sit down, please."],
    ["Get Ready", "「舉起你的手」英文怎麼說？", "Raise your hand."],
    ["Get Ready", "「翻開課本到第 10 頁」怎麼說？", "Open your book to page 10."],
    ["Get Ready", "「仔細聽」英文怎麼說？", "Listen carefully."],
    ["Get Ready", "「借過／請問一下」英文怎麼說？", "Excuse me."],
    ["Get Ready", "「不好意思／對不起」英文怎麼說？", "I'm sorry."],
    ["Get Ready", "「不客氣」英文怎麼說？", "You're welcome."],
    ["Get Ready", "eraser 和 ruler 各是什麼文具？", "eraser＝橡皮擦；ruler＝尺。"],
    ["Get Ready", "pencil case 和 schoolbag 各是什麼？", "pencil case＝鉛筆盒；schoolbag＝書包。"],
    ["Get Ready", "五大母音字母是哪五個？", "A, E, I, O, U。"],
    ["Get Ready", "數字 11, 12, 13, 15 怎麼拼？", "eleven, twelve, thirteen, fifteen。"],
    ["Get Ready", "How are you? 的常見禮貌回答是？", "I'm fine, thank you.（或 I'm great.）"],
    ["Get Ready", "Please 放在句尾時要注意什麼標點？", "前面要加逗號（如 Sit down, please.）。"],
  ]),
  quiz: buildQuiz(quizRows, 0),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "基礎發音", title: "國中英語 Get Ready 問候與教室用語", source: "YouTube 搜尋", desc: "練習自然發音與校園常用英語對話。", queryUrl: yt("國中英語 Get Ready 教室用語") },
  ],
};
