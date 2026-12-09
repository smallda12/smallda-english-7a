import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e04-check": {
    title: "🧠 Lesson 4 Can 與祈使句快篩",
    items: [
      { stmt: "助動詞 can 後面必須接「原形動詞」，例如 Tina can be a good teacher.。", ans: true, why: "Be 動詞的原形就是 be，不可寫成 Tina can is...。" },
      { stmt: "當主詞是第三人稱單數 he/she 時，can 要加上 s 變成 cans。", ans: false, why: "大陷阱！助動詞 can 沒有任何單複數變化，所有人稱一律用 can！" },
      { stmt: "否定祈使句是在原形動詞前面加上 Don't，例如 Don't eat or drink in class.。", ans: true, why: "注意否定句中的「和」要改用 or（不可飲食＝eat or drink）。" },
      { stmt: "Let's (= Let us) 的否定句型是在句首加 Don't，寫成 Don't let's go.。", ans: false, why: "標準文法為 Let's not + 原形動詞（如 Let's not talk in the library.）！" },
    ],
  },
};

const quizRows = [
  ["Lesson 4", "My little brother is only three, but he ______ count from 1 to 50.", ["can", "cans", "is can", "can to"], "助動詞 can 不因主詞變化，且後直接接原形動詞。", "can（不加 s 也不加 to）。"],
  ["Lesson 4", "Tina ______ a great singer in the future.", ["can be", "can is", "can are", "is can"], "can 後面要接 Be 動詞的「原形 be」。", "can be。"],
  ["Lesson 4", "Students ______ eat or drink on the MRT.", ["can't", "can", "aren't", "don't can"], "捷運上禁止飲食（不能吃或喝）。", "can't（＝ cannot，注意不可以寫成 don't can）。"],
  ["Lesson 4", "A: Can you play basketball?  B: Yes, ______.", ["I can", "I do", "I am", "you can"], "用 Can 問，就用 can 簡答！", "Yes, I can.。"],
  ["Lesson 4", "______ run in the hallway, boys and girls! It's very dangerous.", ["Don't", "No", "Not", "Can't"], "否定祈使句：Don't + 原形動詞。", "Don't run in the hallway!。"],
  ["Lesson 4", "______ quiet in the library, please.", ["Be", "Is", "Are", "Do"], "quiet 是形容詞！祈使句開頭沒有動作動詞時，要用 Be 動詞原形「Be」。", "Be quiet（請安靜）。"],
  ["Lesson 4", "It's raining outside. ______ go out to play.", ["Let's not", "Don't let", "Let's don't", "No let's"], "Let's 的否定形式是 Let's not + 原形動詞。", "Let's not go out to play.。"],
  ["Lesson 4", "「請小心！」用英文祈使句怎麼說（careful 是形容詞）？", ["Be careful, please.", "Careful, please.", "Is careful, please.", "You careful, please."], "形容詞前一定要補上原形 Be！", "Be careful, please.。"],
  ["Lesson 4", "下列哪一個單字的組合是「can + not」的正確連寫形式？", ["cannot", "can not't", "cann't", "don't can"], "can 與 not 連寫為一個字 cannot（簡寫為 can't）。", "cannot。"],
  ["Lesson 4", "A: ______ I use your eraser, please?  B: Sure, here you are.", ["Can", "Am", "Do", "Are"], "用來禮貌請求許可「我可以借用……嗎？」。", "Can I use...?。"],
  ["Lesson 4", "在教室規則「上課不要說話和吃東西」中，連接詞要用什麼？", ["Don't talk or eat in class.", "Don't talk and eat in class.", "Not talk or eat in class.", "No talk and eat in class."], "否定句列舉兩件都不可以做的事，要用「or」連接！", "Don't talk or eat in class.。"],
  ["Lesson 4", "「我們一起去公園吧！」英文怎麼說？", ["Let's go to the park!", "Let's going to the park!", "Let's to go to the park!", "We let's go to the park!"], "Let's 後面直接接原形動詞！", "Let's go to the park!。"],
  ["Lesson 4", "稱呼語「Amy」放在祈使句前面或後面時，必須注意什麼標點符號？", ["Amy 與句子之間要用逗號隔開（Amy, close the door.）", "不用加任何標點", "要用頓號", "Amy 要放動詞後面"], "祈使句的稱呼語與命令句之間一定要有逗號！", "Amy, close the door. 或 Close the door, Amy.。"],
  ["Lesson 4", "「聽他們唱歌」英文「聽（某人／音樂）」的動詞片語搭配什麼介系詞？", ["listen to", "listen at", "listen on", "listen in"], "listen 是不及物動詞，後接賓語要加介系詞 to！", "listen to their songs。"],
  ["Lesson 4", "A: Can your dog swim?  B: No, ______.", ["it can't", "he isn't", "it doesn't", "she don't"], "dog（動物）用代名詞 it，Can 問用 can't 答。", "No, it can't.。"],
  ["Lesson 4", "「在舞台上彈吉他」英文「彈奏樂器」時，樂器前面通常要加什麼冠詞？", ["the（play the guitar）", "a（play a guitar）", "不用加任何冠詞", "an"], "球類運動不加 the（play basketball）；彈奏樂器要加 the（play the guitar/piano）！", "play the guitar。"],
];

const origExams = buildOriginals([
  ["圖書館門口貼著三條規定：\n1. Be quiet.\n2. Don't eat or drink here.\n3. Please put the books back.\n請問下列哪一個行為符合規定？", ["安靜地把看完的書放回書架上", "和朋友在裡面大聲聊天", "邊看漫畫邊喝珍珠奶茶", "把書直接丟在地上"], "1 要安靜、2 不可飲食、3 請把書放回原處。"],
  ["Mom: Ken, ______ late for school!  Ken: OK, Mom.\n請問媽媽要提醒 Ken「不要遲到」，空格應填入什麼？", ["don't be", "don't", "not be", "can't be"], "late 是形容詞，祈使句需用 be，否定為 don't be late!。"],
  ["對話：\nLily: Look at that poster! There is a talent show on Saturday. Can you play the piano, Max?\nMax: No, I can't, but I can sing and play the guitar.\n請問 Max 會做什麼才藝表演？", ["唱歌和彈吉他", "彈鋼琴", "跳舞和畫畫", "什麼都不會"], "Max 回答 I can sing and play the guitar.。"],
  ["下列英文句子中，哪一句的文法「完全正確」？", ["Let's not open the window. It's cold.", "She cans speak English very well.", "Don't to run in the classroom.", "Can you swimming? Yes, I can."], "B 錯在 cans；C 錯在 Don't 後不能接 to；D 錯在 Can 後不能接 V-ing。唯有 A（Let's not + 原形動詞）完全正確。"],
], 0);

export const ENG_L4 = {
  id: "eng-l4",
  code: "Lesson 4",
  unitWord: "課",
  title: "I Can Listen to Their Songs",
  lead: "掌握助動詞 can 的能力與請求用法，並學會祈使句（Don't be...）與 Let's 建議句型！",
  examTabNote: "4 題素養練習",
  media: {
    ...mediaPaths("e04", "e04_talent_show.jpg"),
    audioDesc: "I can sing and play the guitar! 記住 can 後面接原形動詞、祈使句形容詞前加 Be、否定句用 or 的三大必考規則！",
    audioOutline: [
      { section: "Lesson 4", sectionId: "sec-e04a", title: "助動詞 Can 的三大重點", desc: "無人稱變化、後接原形動詞（含 be），表能力與請求許可。" },
      { section: "Lesson 4", sectionId: "sec-e04b", title: "祈使句與 Let's 句型", desc: "Be quiet! / Don't be late! / Let's not + V / play the + 樂器。" },
    ],
    simsHeading: "助動詞 Can 與祈使句・即時互動實驗室",
    simsIntro: "切換肯定、否定、疑問與祈使句按鈕，對照原形動詞與 or 連接詞規則！",
  },
  sections: [
    {
      id: "sec-e04a",
      pill: "核心文法 1",
      title: "助動詞 can 的用法（能力／請求許可）",
      img: "assets/e04/e04_talent_show.jpg",
      imgCap: "才藝表演舞台上，大家各展所長：sing, dance, play the guitar",
      points: [
        "<strong>無人稱變化＋原形動詞</strong>：不管主詞是誰，一律用 <code>can</code>（不可寫 cans），後面必須接<strong>原形動詞</strong>（如 <code>can be</code>, <code>can dance</code>）。",
        "<strong>兩大語意</strong>：① 表「能力」（會、能夠）；② 表「請求／許可」（<code>Can I go home now?</code>）。",
        "<strong>否定與簡答</strong>：否定為 <code>cannot / can't</code>；<code>Can you...?</code> 問句要用 <code>Yes, I can. / No, I can't.</code> 回答。",
      ],
      sim: "e04-can",
      trap: "⚠️ 易錯提醒：玩球類不加 the（play basketball），但彈奏樂器必須加 the（play the guitar / play the piano）！",
    },
    {
      id: "sec-e04b",
      pill: "核心文法 2",
      title: "祈使句（Be / Don't）與 Let's 建議句",
      img: "assets/e04/e04_classroom_rules.jpg",
      imgCap: "Be quiet! Don't eat or drink in class! 教室規則是最常見的祈使句情境",
      points: [
        "<strong>祈使句規則</strong>：省略主詞 you，以<strong>原形動詞</strong>開頭；若後面是形容詞（如 quiet, careful, late），開頭要用 <code>Be</code>（<code>Be quiet!</code> / <code>Don't be late!</code>）。",
        "<strong>否定連接詞用 or</strong>：<code>Don't eat or drink in class.</code>（不可飲食，否定列舉用 or 不用 and）。",
        "<strong>Let's 句型</strong>：<code>Let's (= Let us) ＋ 原形動詞</code>；否定形式為 <code>Let's not ＋ 原形動詞</code>。",
      ],
      sim: "e04-check",
      trap: "⚠️ 易錯提醒：祈使句前面或後面加上「人名（稱呼語）」時，人名與祈使句之間一定要用逗號隔開！如「Ken, sit down.」。",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "助動詞 Can", color: "#0284c7", sectionId: "sec-e04a",
        children: [
          { id: "b1_1", label: "can + 原形動詞", detail: "無人稱變化；Be 動詞用原形 be。", examTip: "否定為 cannot / can't。" },
          { id: "b1_2", label: "listen to / play the", detail: "listen to music；play the guitar。", examTip: "樂器加 the，球類不加 the。" },
        ],
      },
      {
        id: "b2", label: "祈使句與 Let's", color: "#059669", sectionId: "sec-e04b",
        children: [
          { id: "b2_1", label: "原形 V / Be + adj.", detail: "Don't be late! 否定加 Don't。", examTip: "否定列舉用 or（eat or drink）。" },
          { id: "b2_2", label: "Let's + V / Let's not + V", detail: "表示「我們……吧！」。", examTip: "人名與祈使句之間加逗號。" },
        ],
      },
    ],
  },
  flashcards: buildCards("e04", [
    ["Lesson 4", "助動詞 can 後面要接什麼形式的動詞？", "原形動詞（Be 動詞用 be）。"],
    ["Lesson 4", "主詞是 he 或 she 時，can 要加 s 嗎？", "不用！助動詞無人稱單複數變化。"],
    ["Lesson 4", "can not 連寫成一個字怎麼拼？", "cannot（縮寫為 can't）。"],
    ["Lesson 4", "「不要在教室飲食」英文怎麼寫（注意連接詞）？", "Don't eat or drink in class.（否定用 or）。"],
    ["Lesson 4", "「請安靜」為什麼要寫 Be quiet. 而不是 Quiet.？", "quiet 是形容詞，祈使句開頭必須有原形動詞 Be。"],
    ["Lesson 4", "「不要遲到！」英文怎麼寫？", "Don't be late!"],
    ["Lesson 4", "Let's 是哪兩個字的縮寫？後面動詞用什麼形？", "Let us；後面一律接原形動詞。"],
    ["Lesson 4", "Let's 的否定句型怎麼寫？", "Let's not + 原形動詞（如 Let's not run.）。"],
    ["Lesson 4", "「彈吉他」與「打籃球」冠詞 the 有何不同？", "play the guitar（樂器加 the）；play basketball（球類不加 the）。"],
    ["Lesson 4", "listen 後面接「音樂／歌曲」要加什麼介系詞？", "listen to（如 listen to their songs）。"],
    ["Lesson 4", "Amy, open the window. 中 Amy 後面為什麼要加逗號？", "Amy 是稱呼語（並非主詞），必須用逗號與祈使句隔開。"],
    ["Lesson 4", "Can I go home now? 在這裡表達什麼意思？", "請求／許可（我現在可以回家了嗎？）。"],
    ["Lesson 4", "Can he swim? 的否定簡答怎麼寫？", "No, he can't."],
    ["Lesson 4", "Please 在祈使句中可以放哪裡？", "放句首（Please sit down.）或放句尾加逗號（Sit down, please.）。"],
    ["Lesson 4", "「小心！」用形容詞 careful 怎麼說祈使句？", "Be careful!"],
    ["Lesson 4", "「我們去游泳吧！」怎麼說？", "Let's go swimming! / Let's swim!"],
  ]),
  quiz: buildQuiz(quizRows, 1),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "文法精講", title: "助動詞 can 與祈使句 Let's 完整教學", source: "YouTube 搜尋", desc: "徹底掌握原形動詞與否定連接詞 or 規則。", queryUrl: yt("國中英語 can 祈使句 Let's") },
  ],
};
