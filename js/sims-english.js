// 英語 1 上專用互動 SVG 與文法實驗室（Get Ready + Lesson 1～6）
export function mountEnglishSim(el, type) {
  const fn = {
    "e00-greet": renderE00Greet,
    "e01-beverb": renderE01BeVerb,
    "e02-plural": renderE02Plural,
    "e03-prep": renderE03Prep,
    "e04-can": renderE04Can,
    "e05-ing": renderE05Ing,
    "e06-there": renderE06There,
  }[type];
  if (!fn) return false;
  fn(el);
  return true;
}

function renderTabs(el, title, items) {
  let idx = 0;
  function draw() {
    const it = items[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">${title}</div>
          <div class="diagram-controls">
            ${items.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-i="${i}">${x.label}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 165" aria-label="${title}">
              <rect width="360" height="165" rx="14" fill="#f0f9ff" />
              <text x="180" y="38" text-anchor="middle" font-size="14.5" font-weight="800" fill="#0369a1">${it.head}</text>
              <rect x="20" y="54" width="320" height="90" rx="10" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5" />
              <text x="180" y="92" text-anchor="middle" font-size="15.5" font-weight="800" fill="#0f172a">${it.en}</text>
              <text x="180" y="122" text-anchor="middle" font-size="13" fill="#475569">${it.zh}</text>
            </svg>
          </div>
          <div class="info-readout">
            <p><strong>文法重點</strong>：${it.exp}</p>
            <p class="muted">💡 切換上方按鈕，對照不同人稱、時態或句型結構！</p>
          </div>
        </div>
      </div>`;
    el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => { idx = Number(b.dataset.i); draw(); }));
  }
  draw();
}

function renderE00Greet(el) {
  renderTabs(el, "👋 問候與教室用語實驗室", [
    { label: "詢問姓名", head: "What's your name?", en: "My name is Amy. / I am Amy.", zh: "我叫作 Amy。（What's = What is）", exp: "詢問對方名字用 What's your name?，回答可用 My name is... 或 I'm...。" },
    { label: "早中晚問候", head: "Good morning / afternoon / evening!", en: "Nice to meet you, too!", zh: "很高興認識你！（回應加 too）", exp: "初次見面說 Nice to meet you.，對方回應 Nice to meet you, too." },
    { label: "教室指令", head: "Stand up / Sit down / Open your book.", en: "Please look at the blackboard.", zh: "請看黑板。（祈使句用原形動詞開頭）", exp: "加上 Please 可讓語氣更禮貌客氣，放句首或句尾皆可。" },
  ]);
}

function renderE01BeVerb(el) {
  renderTabs(el, "🔗 Be 動詞 (am / is / are) 配對器", [
    { label: "I + am", head: "第一人稱單數", en: "I am a junior high school student.", zh: "我是一名國中生。（縮寫 I'm）", exp: "主詞是 I 時，現在式 Be 動詞固定用 am；否定為 I am not（I'm not）。" },
    { label: "He/She/It + is", head: "第三人稱單數", en: "Who is he? He is my cousin.", zh: "他是誰？他是我的表哥。", exp: "單數名詞與 he/she/it 搭配 is；Who 問人名或關係，句型 Who + be + 主詞?" },
    { label: "You/We/They + are", head: "第二人稱與複數", en: "Are you happy? Yes, I am.", zh: "你開心嗎？是的，我很開心。", exp: "Are you...? 問單數「你」時，簡答要改用 Yes, I am. / No, I'm not.。" },
  ]);
}

function renderE02Plural(el) {
  renderTabs(el, "📦 指示代名詞與單複數轉換器", [
    { label: "this / these (近)", head: "單數 this → 複數 these", en: "What are these? They are boxes.", zh: "這些是什麼？牠／它們是盒子。", exp: "What is this? 回答用 It is...；What are these? 回答必須改用 They are...！" },
    { label: "that / those (遠)", head: "單數 that → 複數 those", en: "Those are my sisters' watches.", zh: "那些是我姐姐們的手錶。", exp: "字尾為 s/x/sh/ch/o 時複數加 -es（如 box → boxes, watch → watches）。" },
    { label: "不規則複數", head: "單複數同形與不規則變化", en: "man → men / child → children", zh: "sheep, deer, fish 單複數同形", exp: "不規則複數不可加 -s：man→men, woman→women, mouse→mice, foot→feet。" },
  ]);
}

function renderE03Prep(el) {
  let prep = "on";
  const info = {
    on: { zh: "在……上面（有接觸）", ex: "The watch is on the desk.", box: [155, 72] },
    in: { zh: "在……裡面", ex: "The watch is in the box.", box: [250, 92] },
    under: { zh: "在……下面", ex: "The watch is under the desk.", box: [155, 134] },
    "next to": { zh: "在……旁邊", ex: "The box is next to the desk.", box: [100, 96] },
  };
  function draw() {
    const it = info[prep];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">📍 地方介系詞空間定位實驗室</div>
          <div class="diagram-controls">
            ${Object.keys(info).map((k) => `<button class="sim-btn ${k === prep ? "active" : ""}" data-p="${k}">${k}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 165" aria-label="地方介系詞圖解">
              <rect width="360" height="165" rx="14" fill="#f0fdf4" />
              <rect x="115" y="88" width="80" height="30" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="2" />
              <line x1="122" y1="118" x2="122" y2="145" stroke="#d97706" stroke-width="3" />
              <line x1="188" y1="118" x2="188" y2="145" stroke="#d97706" stroke-width="3" />
              <text x="155" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">Desk</text>
              <rect x="225" y="74" width="52" height="44" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
              <text x="251" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Box</text>
              <circle cx="${it.box[0]}" cy="${it.box[1]}" r="11" fill="#dc2626" />
              <text x="${it.box[0]}" y="${it.box[1] + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">⌚</text>
              <text x="180" y="28" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">${it.ex}</text>
            </svg>
          </div>
          <div class="info-readout">
            <p><strong>介系詞</strong>：<code>${prep}</code>（${it.zh}）</p>
            <p class="muted">💡 詢問位置用 Where is / are...?；回答時記得「on（接觸表面）vs over/above（上方不接觸）」。</p>
          </div>
        </div>
      </div>`;
    el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { prep = b.dataset.p; draw(); }));
  }
  draw();
}

function renderE04Can(el) {
  renderTabs(el, "🎸 助動詞 Can 與祈使句實驗室", [
    { label: "能力肯定", head: "主詞 + can + 原形動詞", en: "Tina can sing and dance well.", zh: "Tina 很會唱歌和跳舞。", exp: "can 是助動詞，沒有人稱單複數變化，後面必須接「原形動詞」！" },
    { label: "否定與疑問", head: "Can + 主詞 + 原形動詞?", en: "Can he swim? No, he can't.", zh: "他會游泳嗎？不，他不會。", exp: "can not 連寫為 cannot，縮寫為 can't；否定句「不可飲食」用 or 連接。" },
    { label: "祈使句與 Let's", head: "原形動詞開頭 / Let's + V", en: "Don't run! Let's walk quietly.", zh: "不要跑！我們安靜地走吧。", exp: "否定祈使句在句首加 Don't；Let's (= Let us) 否定為 Let's not + 原形動詞。" },
  ]);
}

function renderE05Ing(el) {
  renderTabs(el, "⏱️ 現在進行式 (be + V-ing) 實驗室", [
    { label: "直接加 -ing", head: "一般動詞 + ing", en: "They are reading comic books now.", zh: "他們現在正在看漫畫書。", exp: "看到 now, Look!, Listen! 等時間或提示字，多使用現在進行式 be + V-ing。" },
    { label: "去 e 加 -ing", head: "字尾不發音的 e → 去 e + ing", en: "write → writing / dance → dancing", zh: "正在寫字／正在跳舞", exp: "注意 see → seeing、be → being 字尾發音，不可去 e！" },
    { label: "重複字尾 + ing", head: "短母音 + 單子音 → 重複字尾", en: "run → running / swim → swimming", zh: "sit → sitting / shop → shopping", exp: "口訣：短母音結尾單音節字，重複字尾再加 -ing。" },
  ]);
}

function renderE06There(el) {
  renderTabs(el, "🌳 There is / There are 存在句型實驗室", [
    { label: "There is (單數)", head: "There is + a/an + 單數名詞 + 地點", en: "There is a cute pond in the park.", zh: "公園裡有一個可愛的池塘。", exp: "There is/are 表示「某處有……」，切記不可寫成 There have...！" },
    { label: "There are (複數)", head: "There are + 複數名詞 + 地點", en: "Are there any ducks on the pond?", zh: "池塘上有任何鴨子嗎？", exp: "肯定句常用 some，疑問句與否定句通常改用 any。" },
    { label: "就近一致原則", head: "兩個以上主詞以第一個名詞決定 be", en: "There is a pen and two books on it.", zh: "上面有一支筆和兩本書。", exp: "距離 There 最近的是單數 a pen，所以動詞用 is！" },
  ]);
}
