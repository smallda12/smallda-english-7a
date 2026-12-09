import { buildCards, buildOriginals, buildQuiz, mediaPaths, yt } from "./build.js";

const simDefs = {
  "e06-check": {
    title: "🧠 Lesson 6 There is / There are 快篩",
    items: [
      { stmt: "「公園裡有一座池塘」標準英文是「There is a pond in the park.」，不可以寫成「There has a pond...」。", ans: true, why: "There is/are 裡的動詞固定是 Be 動詞，絕不可換成 have/has！" },
      { stmt: "「桌上有一支筆和兩本書」要寫成「There are a pen and two books on the desk.」。", ans: false, why: "大考點！就近一致原則：緊鄰 There 的第一個名詞是單數 a pen，所以要用 There is！" },
      { stmt: "「Are there any ducks on the pond?」如果沒有半隻鴨子，簡答寫「No, there aren't.」。", ans: true, why: "用 Are there...? 問，簡答主詞依然維持 there：Yes, there are. / No, there aren't.。" },
      { stmt: "「some」通常用在肯定句；「any」通常用在疑問句與否定句。", ans: true, why: "例如 There are some fish... / Are there any fish...? / There aren't any fish...。" },
    ],
  },
};

const quizRows = [
  ["Lesson 6", "______ a beautiful pond in the park near my school.", ["There is", "There are", "There has", "It have"], "表示某處「有……」且後方為單數 a pond。", "There is（不可用 There has）。"],
  ["Lesson 6", "Look! ______ many cute koalas in the tree.", ["There are", "There is", "They have", "There have"], "many cute koalas 是複數名詞。", "There are。"],
  ["Lesson 6", "______ a ruler and three pencils in my pencil case.", ["There is", "There are", "They are", "It is"], "「就近一致原則」：緊接在動詞後的是單數 a ruler！", "離得最近的是 a ruler（單數），故用 There is。"],
  ["Lesson 6", "A: Are there ______ snacks in the kitchen?  B: No, there aren't ______.", ["any / any", "some / some", "some / any", "any / some"], "疑問句與否定句通常搭配 any（肯定句才用 some）。", "疑問句與否定句皆用 any。"],
  ["Lesson 6", "A: Is there a bank near here?  B: Yes, ______.", ["there is", "it is", "there's", "there are"], "There is 問句簡答時，不可縮寫成 there's，且主詞維持 there！", "Yes, there is.。"],
  ["Lesson 6", "There are ______ boys playing soccer on the playground.", ["some", "any", "a", "an"], "肯定句＋複數名詞，用 some（一些）。", "some。"],
  ["Lesson 6", "下列哪一句的英文「文法完全錯誤」？", ["There have two supermarkets on this street.", "There are two supermarkets on this street.", "There is a supermarket on this street.", "Are there two supermarkets on this street?"], "「某處有……」絕不可用 There have / There has！", "There have 是標準中式英文錯誤。"],
  ["Lesson 6", "「我的房間裡沒有任何漫畫書。」下列翻譯何者正確？", ["There aren't any comic books in my room.", "There isn't any comic books in my room.", "There don't have any comic books in my room.", "There are not some comic books in my room."], "comic books 是複數，用 aren't，否定句用 any。", "There aren't any comic books in my room.。"],
  ["Lesson 6", "A: ______ students are there in your class?  B: Thirty.", ["How many", "How much", "How old", "What"], "詢問可數名詞「有多少個」用哪個疑問詞？", "How many + 複數名詞 + are there...?。"],
  ["Lesson 6", "There is ______ water in the bottle. Let's buy a new one.", ["not any (或 no)", "many", "a", "aren't"], "water 是不可數名詞，搭配單數動詞 is！", "There is not any water...（或 no water）。"],
  ["Lesson 6", "「公園裡有一隻狗在樹下睡覺。」結合動作強調，下列哪一句最自然？", ["There is a dog sleeping under the tree in the park.", "There is a dog sleeps under the tree in the park.", "There is a dog sleep under the tree in the park.", "There has a dog sleeping under the tree in the park."], "一個句子不能同時有兩個主要動詞（is 和 sleeps），後面動作要改為現在分詞 V-ing！", "There is a dog sleeping...（強調動作的 there is 句型）。"],
  ["Lesson 6", "「桌上有一些牛奶。」milk（牛奶）是不可數名詞，There 後面要用 is 還是 are？", ["There is some milk on the table.", "There are some milk on the table.", "There is some milks on the table.", "There are a milk on the table."], "不可數名詞視為單數，不加 s，Be 動詞用 is！", "There is some milk on the table.。"],
  ["Lesson 6", "「夜市場裡有很多美味的小吃。」下列單字中哪一個表示「夜市」？", ["night market", "post office", "department store", "train station"], "night（夜晚）＋ market（市場）。", "night market。"],
  ["Lesson 6", "「這裡附近有洗手間嗎？」最道地禮貌的問法為何？", ["Excuse me. Is there a restroom near here?", "Excuse me. Does here have a restroom?", "Excuse me. Where is there a restroom?", "Excuse me. Are there a restroom?"], "詢問附近有沒有某設施：Is there a/an... near here?", "Excuse me. Is there a restroom near here?。"],
  ["Lesson 6", "「在池塘裡有很多魚」若寫成「There are many ______ in the pond.」，空格應填？", ["fish", "a fish", "fishs", "fishes（除非強調多種魚，一般數量用 fish）"], "fish 指魚的數量時單複數同形。", "fish。"],
  ["Lesson 6", "如果想把「There is a book on the desk.」改寫成強調地點的倒裝句，課本補充怎麼寫？", ["On the desk is a book.", "On the desk there is a book.", "A book there is on the desk.", "Is on the desk a book."], "地點介系詞片語移到句首，省略 there 並倒裝（On the desk is a book.）。", "On the desk is a book.。"],
];

const origExams = buildOriginals([
  ["旅遊導覽介紹一個臺灣公園：\"Welcome to Green Park! There is a clean pond in the middle of the park, and there are many colorful fish swimming in it. Next to the pond, there are two wooden benches, and there is a small night market across from the park.\" 請問這座公園裡「沒有」提到什麼？", ["公園裡面有一間圖書館", "公園中央有一個池塘", "池塘裡有許多魚在游", "池塘旁有兩張木頭長椅"], "原文提到 pond、fish、benches 與對面的 night market，並未提及 library（圖書館）。"],
  ["下列四個英文句子中，哪一句的「Be 動詞單複數」完全正確？", ["There is a pen and two erasers in my pencil case.", "There are a desk and four chairs in the room.", "There are some juice in the glass.", "Are there a supermarket near your home?"], "依「就近一致原則」，A 的第一項是單數 a pen 用 is（正確）；B 第一項是 a desk 卻用 are（錯）；C juice 不可數卻用 are（錯）；D a supermarket 卻用 Are（錯）。"],
  ["Amy: Mom, I'm hungry. Are there any apples on the table?\nMom: No, there aren't, ______ there is some bread in the kitchen.\n請問空格中最適合填入哪一個連接詞（表語氣轉折「但是」）？", ["but", "and", "or", "so"], "前面說「沒有蘋果」，後面轉折說「但是廚房有一些麵包」，應填 but。"],
  ["若想詢問「你們學校附近有捷運站嗎？」，下列哪一句英文最正確？", ["Is there an MRT station near your school?", "Does your school have an MRT station near?", "Are there an MRT station near your school?", "There is an MRT station near your school?"], "詢問某處是否有某設施，使用 Is there a/an + 單數名詞 + 地點?；MRT 開頭字母 M 發 /ɛm/ 母音，故用 an。"],
], 3);

export const ENG_L6 = {
  id: "eng-l6",
  code: "Lesson 6",
  unitWord: "課",
  title: "There Is a Pond in the Park",
  lead: "學會用 There is / There are 表達「某處有……」，掌握 some/any、不可數名詞、就近一致與 V-ing 延伸句型！",
  examTabNote: "8 題素養練習",
  media: {
    ...mediaPaths("e06", "e06_pond_park.jpg"),
    audioDesc: "公園裡有池塘、夜市裡有小吃！千萬別再說 There have！一次搞懂 There is/are 與就近一致原則！",
    audioOutline: [
      { section: "Lesson 6", sectionId: "sec-e06a", title: "There is / There are 基本結構", desc: "絕不可寫成 There have！不可數名詞配 is，簡答維持 there。" },
      { section: "Lesson 6", sectionId: "sec-e06b", title: "就近一致、some/any 與 V-ing", desc: "There is a pen and two books；肯定 some、疑問否定 any；強調動作加 V-ing。" },
    ],
    simsHeading: "There is / There are 存在句型・即時互動實驗室",
    simsIntro: "切換單數、複數與就近一致範例，徹底掌握國中英文最實用的存在句型！",
  },
  sections: [
    {
      id: "sec-e06a",
      pill: "核心文法 1",
      title: "There is / There are 的用法與簡答",
      img: "assets/e06/e06_pond_park.jpg",
      imgCap: "There is a pond in the park, and there are some ducks swimming on it.",
      points: [
        "<strong>存在句鐵則</strong>：表示「（某處）有……」時，用 <code>There is ＋ 單數／不可數名詞</code> 或 <code>There are ＋ 複數名詞</code>。<strong>絕對不可以寫成 There have / has！</strong>",
        "<strong>問句與簡答</strong>：<code>Is / Are there...?</code> → 肯定簡答 <code>Yes, there is / are.</code>（不可縮寫）；否定簡答 <code>No, there isn't / aren't.</code>。",
        "<strong>How many 問數量</strong>：<code>How many ＋ 複數名詞 ＋ are there ＋ 地點?</code>。",
      ],
      sim: "e06-there",
      trap: "⚠️ 易錯提醒：water, milk, juice 等「不可數名詞」視為單數，一律用 There is（不可加 s）！",
    },
    {
      id: "sec-e06b",
      pill: "核心文法 2",
      title: "就近一致原則、some / any 與強調動作",
      img: "assets/e06/e06_night_market.jpg",
      imgCap: "There are many delicious snacks at the night market!",
      points: [
        "<strong>就近一致原則</strong>：當列舉兩個以上名詞時，Be 動詞單複數取決於<strong>離 There 最近的第一個名詞</strong>（如 <code>There is a pen and two books...</code>）。",
        "<strong>some vs any</strong>：<code>some</code>（一些）主要用在<strong>肯定句</strong>；<code>any</code>（任何）主要用在<strong>疑問句與否定句</strong>。",
        "<strong>強調正在進行的動作</strong>：<code>There is a dog sleeping under the tree.</code>（一個句子不能有兩個動詞，後面動作改為 <code>V-ing</code>）。",
      ],
      sim: "e06-check",
      trap: "⚠️ 易錯提醒：「an MRT station」要用 an，因為 M 唸起來開頭是母音 /ɛm/！",
    },
  ],
  simDefs,
  mindmap: {
    branches: [
      {
        id: "b1", label: "There is / are 句型", color: "#0284c7", sectionId: "sec-e06a",
        children: [
          { id: "b1_1", label: "單數／不可數 vs 複數", detail: "單數與不可數用 is；複數用 are。", examTip: "絕不可寫成 There have！" },
          { id: "b1_2", label: "How many 問句", detail: "How many + 複數名詞 + are there...?", examTip: "簡答主詞維持 there，肯定不縮寫。" },
        ],
      },
      {
        id: "b2", label: "進階考點", color: "#059669", sectionId: "sec-e06b",
        children: [
          { id: "b2_1", label: "就近一致原則", detail: "看第一個名詞決定 is 或 are。", examTip: "There is a pen and two books..." },
          { id: "b2_2", label: "some / any 與 V-ing", detail: "肯定 some；疑否 any；動作加 V-ing。", examTip: "There is a dog sleeping..." },
        ],
      },
    ],
  },
  flashcards: buildCards("e06", [
    ["Lesson 6", "表示「某處有……」，為什麼不能說 There have...？", "存在句型固定用 Be 動詞（There is / There are），不可用 have/has。"],
    ["Lesson 6", "There is 與不可數名詞（如 water, milk）搭配時要用 is 還是 are？", "is（不可數名詞視為單數）。"],
    ["Lesson 6", "There ______ a pen and two books on the desk. 要填 is 還是 are？", "is（就近一致原則，看最近的第一個名詞 a pen）。"],
    ["Lesson 6", "some 與 any 在句子類型上有何差異？", "some 多用於肯定句；any 多用於疑問句與否定句。"],
    ["Lesson 6", "Is there a pond in the park? 肯定簡答怎麼寫？", "Yes, there is.（不可縮寫成 Yes, there's.）。"],
    ["Lesson 6", "詢問「教室裡有幾個學生」英文怎麼問？", "How many students are there in the classroom?"],
    ["Lesson 6", "「樹下有一隻狗正在睡覺」怎麼翻譯（注意動詞形式）？", "There is a dog sleeping under the tree.（第二個動詞改為 V-ing）。"],
    ["Lesson 6", "fish 指魚的數量時，複數怎麼拼？", "fish（單複數同形）。"],
    ["Lesson 6", "「夜市」英文怎麼說？", "night market。"],
    ["Lesson 6", "「在附近有沒有洗手間」英文怎麼問？", "Is there a restroom near here?"],
    ["Lesson 6", "「在……對面」介系詞片語怎麼寫？", "across from。"],
    ["Lesson 6", "MRT station 前面要用冠詞 a 還是 an？", "an（M 發音為 /ɛm/，母音開頭）。"],
    ["Lesson 6", "「在公園的中央」英文怎麼說？", "in the middle of the park。"],
    ["Lesson 6", "There is a book on the desk. 倒裝強調地點怎麼寫？", "On the desk is a book."],
    ["Lesson 6", "「但是」表語氣轉折的連接詞是哪一個？", "but。"],
    ["Lesson 6", "There aren't any snacks. 可以用 no 改寫嗎？", "可以：There are no snacks.（not any ＝ no）。"],
  ]),
  quiz: buildQuiz(quizRows, 3),
  exams: origExams,
  simDefs,
  videoResources: [
    { tag: "文法精講", title: "There is / There are 存在句型與就近一致", source: "YouTube 搜尋", desc: "徹底區分 There is/are 與 have/has 的差異。", queryUrl: yt("國中英語 There is There are") },
  ],
};
