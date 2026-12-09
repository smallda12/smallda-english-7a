import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e01-check": {
    title: "🧠 Lesson 1 Be 動詞與代名詞快篩",
    items: [
      { stmt: "「My sister and I」是兩個人，所以後面的 Be 動詞要用 are。", ans: true, why: "A and B 為複數主詞，搭配複數 Be 動詞 are。" },
      { stmt: "問句「Are you a student?」的肯定簡答可以縮寫成「Yes, I'm.」。", ans: false, why: "大陷阱！Be 動詞在肯定簡答句尾「絕對不可以縮寫」，必須寫成 Yes, I am.！" },
      { stmt: "「Who is he?」用來詢問某人的姓名或與自己的關係。", ans: true, why: "Who + be + 主詞? 回答人名（He is Tom.）或關係（He is my cousin.）。" },
      { stmt: "「her」既是「她的（所有格）」，也是「她（受格）」，後面接名詞時是所有格。", ans: true, why: "例如 her name（她的名字）；I know her（我認識她）。" },
    ],
  },
};

const quizRows = [
  ["Lesson 1", "My father ______ a doctor, and my parents ______ very busy.", ["is / are", "are / is", "am / are", "is / am"], "father 是單數，parents（父母兩人）是複數。", "單數用 is，複數 parents 用 are。"],
  ["Lesson 1", "A: Are you a junior high school student?  B: Yes, ______.", ["I am", "I'm", "you are", "he is"], "肯定簡答時，Be 動詞不可以縮寫！", "Yes, I am.（不可縮寫成 Yes, I'm.）。"],
  ["Lesson 1", "A: ______ is that tall boy?  B: He is my cousin, Leo.", ["Who", "What", "Where", "How"], "回答是人名與親戚關係，疑問詞用誰？", "詢問「誰」用 Who。"],
  ["Lesson 1", "______ name is Kevin, and ______ is twelve years old.", ["His / he", "He / his", "His / his", "He / he"], "名詞 name 前面要用所有格；動詞 is 前面要用主格。", "His name（他的名字）、he is（他是）。"],
  ["Lesson 1", "下列哪一個單字指的是「堂／表兄弟姊妹」？", ["cousin", "uncle", "aunt", "husband"], "不分男女也不分堂表。", "cousin 指堂／表兄弟姊妹；uncle 叔伯舅；aunt 姑姨嬸。"],
  ["Lesson 1", "A: Is Mrs. Lin your English teacher?  B: No, ______.", ["she isn't", "he isn't", "she is", "I'm not"], "Mrs. Lin 是女性，且否定簡答為 No, she isn't。", "No, she isn't.（＝ No, she is not.）。"],
  ["Lesson 1", "「她是一個漂亮的女孩。」下列哪一個英文句子順序「正確」？", ["She is a pretty girl.", "She is pretty a girl.", "She is a girl pretty.", "She a pretty girl is."], "形容詞放在名詞前面（a/an ＋ 形容詞 ＋ 單數名詞）。", "She is a pretty girl.。"],
  ["Lesson 1", "Tom and I ______ in the same class, and we ______ good friends.", ["are / are", "is / are", "am / are", "are / is"], "Tom and I 是兩個人（＝ we），Be 動詞用 are。", "兩格皆用 are。"],
  ["Lesson 1", "下列哪一組「否定縮寫」是錯誤的？", ["am not → amn't", "is not → isn't", "are not → aren't", "I am not → I'm not"], "am not 沒有「amn't」這種縮寫！", "am not 只能縮寫主詞與 am（I'm not），沒有 amn't。"],
  ["Lesson 1", "「How old is your sister?」這句話是在問什麼？", ["你妹妹／姐姐幾歲了？", "你妹妹叫什麼名字？", "你妹妹在哪裡？", "你妹妹高嗎？"], "How old...? 詢問年齡。", "How old is...? ＝ 幾歲？"],
  ["Lesson 1", "下列單字與中文配對，何者正確？", ["handsome（英俊的）／kind（親切的）", "short（長的）／young（老的）", "teacher（學生）／nurse（醫生）", "son（女兒）／wife（丈夫）"], "short 是矮的／短的，young 是年輕的。", "handsome（英俊的）、kind（親切仁慈的）完全正確。"],
  ["Lesson 1", "I ______ a student, and you ______ my classmate.", ["am / are", "is / are", "are / am", "am / is"], "I 配 am，you 配 are。", "I am..., and you are...。"],
  ["Lesson 1", "「這隻狗很可愛。」的英文若把形容詞放 Be 動詞後，怎麼寫？", ["The dog is cute.", "The cute is dog.", "Is the dog cute.", "The dog are cute."], "主詞 ＋ Be 動詞 ＋ 形容詞。", "The dog is cute.。"],
  ["Lesson 1", "「他是你的爺爺嗎？」疑問句 Be 動詞要放哪裡？", ["Is he your grandfather?", "He is your grandfather?", "Are he your grandfather?", "Does he your grandfather?"], "Be 動詞疑問句：Be 動詞移到主詞前面。", "Is he your grandfather?。"],
  ["Lesson 1", "「他們的老師」用英文所有格怎麼表示？", ["their teacher", "they teacher", "them teacher", "theirs teacher"], "they（他們，主格）→ their（他們的，所有格）。", "their teacher。"],
  ["Lesson 1", "A: Who are they?  B: ______", ["They are my parents.", "Yes, they are.", "He is my father.", "It's a book."], "Who 問句不可以用 Yes/No 回答！", "Who 問「他們是誰」，直接回答身分：They are my parents.。"],
];

const origExams = buildOriginals([
  ["閱讀對話：\nAmy: Look at the photo! Who is that tall man?\nBen: Oh, he is my uncle, Jack. He is a police officer.\n請問對話中的 Jack 是 Amy 的誰？", ["是 Ben 的叔叔／舅舅（文中並未說是 Amy 的親戚）", "是 Amy 的爸爸", "是 Amy 的表哥", "是 Ben 的爺爺"], "對話明確說 he is my (Ben's) uncle, Jack，且職業是警察。"],
  ["下列英文句子中，哪一句的「文法完全正確」？", ["Are you and your brother happy? Yes, we are.", "Is you a good student? Yes, I'm.", "My mother are a nice nurse.", "Who are she? She is my aunt."], "B 錯在 Is you 與肯定簡答縮寫 I'm；C 錯在 mother 用 are；D 錯在 she 用 are。"],
  ["在自我介紹卡片上寫著：「Hello! My name is Kevin. I'm 13. My father is an engineer, and my mother is a cook.」請問這張卡片沒有提到下列哪一項資訊？", ["Kevin 就讀的學校名稱", "Kevin 的名字", "Kevin 的年齡", "Kevin 父母的職業"], "卡片只提到名字、年齡 13 歲與父母職業，沒提學校名稱。"],
  ["若要把肯定句「Mr. Wang is our PE teacher.」改成「否定句」，應該怎麼改寫？", ["Mr. Wang is not (isn't) our PE teacher.", "Mr. Wang not is our PE teacher.", "Mr. Wang are not our PE teacher.", "Mr. Wang doesn't our PE teacher."], "Be 動詞句改否定，直接在 Be 動詞後方加 not。"],
], 1);

export const ENG_L1 = {
  id: "eng-l1",
  code: "Lesson 1",
  unitWord: "課",
  title: "Who Is He?",
  lead: "掌握 Be 動詞（am / is / are）的肯定、否定、疑問與簡答規則，學會用 Who 介紹家人與職業！",
  examTabNote: "8 題素養練習",
  media: {
    ...mediaPaths("e01", "e01_family_photo.jpg"),
    audioDesc: "I 配 am、You 配 are、單數配 is！一次搞懂 Be 動詞、Who 問句，還有「Yes, I am.」絕不能縮寫的大陷阱！",
    audioOutline: [
      { section: "Lesson 1", sectionId: "sec-e01a", title: "Be 動詞與人稱代名詞", desc: "am/is/are 配對規則，以及肯定簡答不可縮寫的必考陷阱。" },
      { section: "Lesson 1", sectionId: "sec-e01b", title: "Who 問句、家族字彙與形容詞", desc: "Who + be + 主詞? 不可用 Yes/No 回答；家族稱謂與職業。" },
    ],
    simsHeading: "Be 動詞配對・即時互動實驗室",
    simsIntro: "切換不同人稱代名詞，練習肯定、否定與疑問句的正確 Be 動詞搭配！",
  },
  sections: [
    {
      id: "sec-e01a",
      pill: "核心文法 1",
      title: "Be 動詞（am / is / are）與代名詞所有格",
      img: "assets/e01/e01_family_photo.jpg",
      imgCap: "看著全家福照片練習用 He/She is my... 介紹家人與職業",
      points: [
        "<strong>人稱搭配</strong>：<code>I → am</code>；<code>He / She / It / 單數名詞 → is</code>；<code>You / We / They / 複數名詞 → are</code>。",
        "<strong>否定與疑問</strong>：否定在 Be 動詞後加 <code>not</code>（注意 <code>am not</code> 無縮寫 <code>amn't</code>，只能寫 <code>I'm not</code>）；疑問句將 Be 動詞移至句首。",
        "<strong>人稱所有格</strong>：<code>I → my</code>、<code>you → your</code>、<code>he → his</code>、<code>she → her</code>、<code>they → their</code>（所有格後直接接名詞，不加 a/the）。",
      ],
      sim: "e01-beverb",
      trap: "⚠️ 易錯提醒：Yes/No 問句的「肯定簡答」絕對不可以縮寫！必須寫 Yes, I am. / Yes, he is.，不可寫 Yes, I'm.！",
    },
    {
      id: "sec-e01b",
      pill: "核心文法 2",
      title: "Who 問句、形容詞位置與家族職業字彙",
      img: "assets/e01/e01_park_friends.jpg",
      imgCap: "在公園聊天時，用 tall, kind, pretty 等形容詞描述朋友的外貌與個性",
      points: [
        "<strong>Who 問句</strong>：<code>Who ＋ be 動詞 ＋ 主詞?</code>（問姓名或關係），回答用人名或身分，<strong>不可以用 Yes / No 回答</strong>。",
        "<strong>形容詞兩種位置</strong>：① 放 Be 動詞後（<code>He is tall.</code>）；② 放名詞前（<code>He is a tall boy.</code>）。",
        "<strong>家族與職業必背字彙</strong>：<code>parents</code>（父母）、<code>cousin</code>（堂／表兄弟姊妹）、<code>uncle</code>（叔伯舅）、<code>aunt</code>（姑姨嬸）、<code>cook</code>（廚師）、<code>nurse</code>（護理師）。",
      ],
      sim: "e01-check",
      trap: "⚠️ 易錯提醒：「My father is a cook.」裡的 cook 當名詞是「廚師」，不是 cooker（電鍋／炊具）！",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "Be 動詞句型", color: "#0284c7", sectionId: "sec-e01a",
        children: [
          { id: "b1_1", label: "am / is / are", detail: "I am / He,She,It is / You,We,They are。", examTip: "肯定簡答不可縮寫（Yes, I am.）。" },
          { id: "b1_2", label: "所有格", detail: "my, your, his, her, our, their + 名詞。", examTip: "所有格後不加冠詞 a/an/the。" },
        ],
      },
      {
        id: "b2", label: "Who 問句與形容詞", color: "#059669", sectionId: "sec-e01b",
        children: [
          { id: "b2_1", label: "Who + be + S?", detail: "問姓名或關係，不用 Yes/No 答。", examTip: "Who are they? → They are..." },
          { id: "b2_2", label: "形容詞位置", detail: "S + be + adj. / a + adj. + N。", examTip: "a pretty girl（冠詞在最前）。" },
        ],
      },
    ],
  },
  flashcards: buildCards("e01", [
    ["Lesson 1", "現在式 Be 動詞有哪三個？", "am, is, are。"],
    ["Lesson 1", "I am not 可以縮寫成 I amn't 嗎？", "不行！只能縮寫成 I'm not。"],
    ["Lesson 1", "Are you happy? 的肯定簡答可以寫 Yes, I'm. 嗎？", "絕對不行！肯定簡答不可縮寫，必須寫 Yes, I am.。"],
    ["Lesson 1", "Tom and I 當主詞時，Be 動詞要用哪一個？", "are（複數主詞）。"],
    ["Lesson 1", "Who is he? 可以用 Yes, he is. 回答嗎？", "不行！Wh- 問句要直接回答人名或關係。"],
    ["Lesson 1", "「我的、你的、他的、她的、他們的」所有格分別是？", "my, your, his, her, their。"],
    ["Lesson 1", "「一個好老師」英文語序是 good a teacher 還是 a good teacher？", "a good teacher（冠詞在形容詞前面）。"],
    ["Lesson 1", "cousin 是指什麼親戚？", "堂兄弟姊妹或表兄弟姊妹（男女皆可）。"],
    ["Lesson 1", "cook 與 cooker 意思有何不同？", "cook 是「廚師」（或動詞煮）；cooker 是「炊具／電鍋」。"],
    ["Lesson 1", "How old is your sister? 在問什麼？", "問年齡（你妹妹幾歲？）。"],
    ["Lesson 1", "「一位工程師」要用 a 還是 an？", "an engineer（母音開頭）。"],
    ["Lesson 1", "「父母親」英文複數怎麼拼？", "parents（兩人故恆為複數，配 are）。"],
    ["Lesson 1", "handsome 和 pretty 通常分別形容誰？", "handsome 形容男生英俊；pretty 形容女生漂亮。"],
    ["Lesson 1", "「護理師」與「警察」英文怎麼說？", "nurse / police officer。"],
    ["Lesson 1", "否定簡答 No, she isn't. 的完整寫法是什麼？", "No, she is not."],
    ["Lesson 1", "所有格後面可以再加 a 或 the 嗎（如 my a book）？", "不可以！所有格與冠詞不可並用。"],
  ]),
  quiz: buildQuiz(quizRows, 1),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "文法精講", title: "國中英語 Be 動詞與 Who 問句總整理", source: "YouTube 搜尋", desc: "打好國中三年英文句型最關鍵的地基。", queryUrl: yt("國中英語 Be動詞 Who 問句") },
  ],
};
