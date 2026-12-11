// 單字專區：查閱（搜尋、聽發音、例句）＋練習（看英選中、看中選英、聽音選字、拼寫）
import { VOCAB } from "../data/vocab.js";
import { CURRICULUM } from "../data/curriculum.js";

const KNOWN_KEY = "kangxuan_eng7a_vocab_known_v1";
const ROUND = 10;
const MODES = [
  { id: "en2zh", label: "👀 看英文選中文" },
  { id: "zh2en", label: "🀄 看中文選英文" },
  { id: "listen", label: "👂 聽聲音選單字" },
  { id: "spell", label: "⌨️ 拼拼看" },
];

const ALL = Object.entries(VOCAB).flatMap(([cid, list]) => {
  const code = CURRICULUM.find((c) => c.id === cid)?.code || cid;
  return list.map((w) => ({ ...w, cid, code }));
});

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// 句型類的標示（...）與括號補充不需要唸出來、也不列入拼寫
const sayable = (word) => word.replace(/\s*\(.*?\)/g, "").replace(/\.\.\./g, " ");
const spellable = (w) => !/[.()?]/.test(w.word);
const norm = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();

function shuffle(a) {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function loadKnown() {
  try {
    return new Set(JSON.parse(localStorage.getItem(KNOWN_KEY)) || []);
  } catch {
    return new Set();
  }
}

export function renderVocabView(container, chapter, getRate) {
  const known = loadKnown();
  let scope = "lesson"; // lesson | all
  let view = "list"; // list | practice
  let keyword = "";
  let hideKnown = false;
  let mode = "en2zh";
  let round = null; // { items, idx, score, wrong, picked, options }

  const pool = () => (scope === "all" ? ALL : ALL.filter((w) => w.cid === chapter.id));

  function saveKnown() {
    try {
      localStorage.setItem(KNOWN_KEY, JSON.stringify([...known]));
    } catch {}
  }

  function say(text) {
    if (!("speechSynthesis" in window)) {
      alert("此瀏覽器不支援語音朗讀功能。");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = getRate() * 0.9;
    window.speechSynthesis.speak(u);
  }

  function render() {
    const list = pool();
    const knownCount = list.filter((w) => known.has(w.id)).length;
    container.innerHTML = `
      <div class="card vocab">
        <div class="card-header">
          <div>
            <span class="section-pill">${scope === "all" ? "全冊 GR～L6" : chapter.code}</span>
            <h2>🔤 單字專區（已記住 ${knownCount} / ${list.length} 個）</h2>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${list.length ? Math.round((knownCount / list.length) * 100) : 0}%"></div></div>
        <div class="subnav">
          <button class="subnav-btn ${view === "list" ? "active" : ""}" data-view="list">📖 查單字</button>
          <button class="subnav-btn ${view === "practice" ? "active" : ""}" data-view="practice">✏️ 練單字</button>
          <button class="subnav-btn ${scope === "lesson" ? "active" : ""}" data-scope="lesson">本課</button>
          <button class="subnav-btn ${scope === "all" ? "active" : ""}" data-scope="all">全冊</button>
        </div>
        <div id="vocabBody"></div>
      </div>`;

    container.querySelectorAll("[data-view]").forEach((b) =>
      b.addEventListener("click", () => {
        view = b.dataset.view;
        round = null;
        render();
      })
    );
    container.querySelectorAll("[data-scope]").forEach((b) =>
      b.addEventListener("click", () => {
        scope = b.dataset.scope;
        round = null;
        render();
      })
    );

    const body = container.querySelector("#vocabBody");
    if (view === "list") renderList(body);
    else if (!round) renderStart(body);
    else if (round.idx >= round.items.length) renderResult(body);
    else renderQuestion(body);
  }

  /* ---------- 查閱 ---------- */
  function renderList(body) {
    body.innerHTML = `
      <div class="vocab-tools">
        <input type="search" id="vocabSearch" class="vocab-input" placeholder="🔍 輸入英文或中文查單字" aria-label="查單字" value="${esc(keyword)}" />
        <button class="subnav-btn ${hideKnown ? "active" : ""}" id="vocabHide">🎯 只看還沒記住的</button>
      </div>
      <div id="vocabGrid" class="vocab-grid"></div>`;
    const grid = body.querySelector("#vocabGrid");

    function fill() {
      const k = norm(keyword);
      const rows = pool().filter(
        (w) => (!hideKnown || !known.has(w.id)) && (!k || norm(w.word).includes(k) || w.zh.toLowerCase().includes(k))
      );
      grid.innerHTML = rows.length
        ? rows
            .map(
              (w) => `
          <div class="vocab-item ${known.has(w.id) ? "known" : ""}">
            <div class="vocab-top">
              <span class="vocab-word">${esc(w.word)}</span>
              <button class="vocab-sound" data-say="${esc(sayable(w.word))}" aria-label="聽 ${esc(w.word)} 的發音">🔊</button>
            </div>
            <div class="vocab-zh"><small>${esc(w.pos)}</small> ${esc(w.zh)}</div>
            <button class="vocab-ex" data-say="${esc(w.ex)}" title="點一下聽例句">🔈 ${esc(w.ex)}<span>${esc(w.exZh)}</span></button>
            <div class="vocab-foot">
              <span class="muted">${w.code}</span>
              <button class="subnav-btn ${known.has(w.id) ? "active" : ""}" data-know="${esc(w.id)}">${known.has(w.id) ? "✅ 記住了" : "☐ 記住了嗎"}</button>
            </div>
          </div>`
            )
            .join("")
        : `<p class="muted">找不到符合的單字${scope === "lesson" ? "，可以改按「全冊」再查一次。" : "。"}</p>`;
    }

    fill();
    grid.addEventListener("click", (e) => {
      const s = e.target.closest("[data-say]");
      if (s) return say(s.dataset.say);
      const kb = e.target.closest("[data-know]");
      if (!kb) return;
      const id = kb.dataset.know;
      known.has(id) ? known.delete(id) : known.add(id);
      saveKnown();
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
    });
    // 只重畫清單，輸入框才不會失去焦點（中文輸入法組字不中斷）
    body.querySelector("#vocabSearch").addEventListener("input", (e) => {
      keyword = e.target.value;
      fill();
    });
    body.querySelector("#vocabHide").addEventListener("click", () => {
      hideKnown = !hideKnown;
      render();
    });
  }

  /* ---------- 練習 ---------- */
  function renderStart(body) {
    const todo = pool().filter((w) => !known.has(w.id)).length;
    body.innerHTML = `
      <div class="vocab-stage">
        <p>選一種練習方式，每回合最多 ${ROUND} 題。還沒記住的單字會先出現。</p>
        <div class="vocab-modes">
          ${MODES.map((m) => `<button class="vocab-big" data-mode-v="${m.id}">${m.label}</button>`).join("")}
        </div>
        <p class="muted">這個範圍還有 ${todo} 個單字沒記住。</p>
      </div>`;
    body.querySelectorAll("[data-mode-v]").forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.dataset.modeV;
        start();
      })
    );
  }

  function start(items) {
    if (!items) {
      const base = mode === "spell" ? pool().filter(spellable) : pool();
      const fresh = shuffle(base.filter((w) => !known.has(w.id)));
      const old = shuffle(base.filter((w) => known.has(w.id)));
      items = [...fresh, ...old].slice(0, ROUND);
    }
    round = { items, idx: 0, score: 0, wrong: [], picked: null, options: null };
    render();
    autoSay();
  }

  const autoSay = () => {
    if (mode === "listen" && round && round.idx < round.items.length) say(sayable(round.items[round.idx].word));
  };

  function optionsFor(w) {
    const field = mode === "en2zh" ? "zh" : "word";
    const others = [];
    const seen = new Set([w[field]]);
    // 干擾選項優先取同一課，不足再從全冊補
    for (const o of [...shuffle(pool()), ...shuffle(ALL)]) {
      if (others.length === 3) break;
      if (seen.has(o[field]) || o.zh === w.zh) continue;
      seen.add(o[field]);
      others.push(o);
    }
    return shuffle([w, ...others]);
  }

  function renderQuestion(body) {
    const w = round.items[round.idx];
    const done = round.picked !== null;
    const right = done && round.picked.ok;
    const head = `<div class="muted">第 ${round.idx + 1} / ${round.items.length} 題｜答對 ${round.score} 題</div>`;
    let prompt;
    if (mode === "en2zh") prompt = `<div class="vocab-q">${esc(w.word)} <button class="vocab-sound" data-say="${esc(sayable(w.word))}" aria-label="聽發音">🔊</button></div>`;
    else if (mode === "listen") prompt = `<button class="vocab-big vocab-listen" data-say="${esc(sayable(w.word))}">🔊 再聽一次</button>`;
    else prompt = `<div class="vocab-q">${esc(w.zh)}</div><div class="muted">${esc(w.pos)}</div>`;

    let answerArea;
    if (mode === "spell") {
      const hint = `${w.word[0]}${w.word.slice(1).replace(/[A-Za-z]/g, " _")}`;
      answerArea = `
        <div class="vocab-hint">${esc(hint)}</div>
        <form id="vocabSpell">
          <input class="vocab-input vocab-spell" id="vocabAnswer" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="拼出英文單字" ${done ? "disabled" : ""} value="${done ? esc(round.picked.text) : ""}" />
          ${done ? "" : `<button class="btn-primary" type="submit">送出</button>`}
        </form>
        <button class="btn-outline" data-say="${esc(sayable(w.word))}">🔊 聽發音提示</button>`;
    } else {
      round.options = round.options || optionsFor(w);
      answerArea = `<div class="vocab-opts">${round.options
        .map((o, i) => {
          const cls = !done ? "" : o.id === w.id ? "correct" : round.picked.id === o.id ? "wrong" : "";
          return `<button class="vocab-big ${cls}" data-opt="${i}" ${done ? "disabled" : ""}>${esc(mode === "en2zh" ? o.zh : o.word)}</button>`;
        })
        .join("")}</div>`;
    }

    body.innerHTML = `
      <div class="vocab-stage">
        ${head}
        ${prompt}
        ${answerArea}
        ${
          done
            ? `<div class="vocab-feedback ${right ? "ok" : "no"}" role="status">
                 <strong>${right ? "⭕ 答對了！" : "❌ 再記一次"}</strong>
                 <div class="vocab-q">${esc(w.word)}</div>
                 <div>${esc(w.zh)}</div>
                 <button class="vocab-ex" data-say="${esc(w.ex)}">🔈 ${esc(w.ex)}<span>${esc(w.exZh)}</span></button>
                 <button class="btn-primary" id="vocabNext">${round.idx + 1 === round.items.length ? "看成績" : "下一題 →"}</button>
               </div>`
            : ""
        }
      </div>`;

    body.querySelectorAll("[data-say]").forEach((b) => b.addEventListener("click", () => say(b.dataset.say)));
    body.querySelectorAll("[data-opt]").forEach((b) =>
      b.addEventListener("click", () => {
        const o = round.options[Number(b.dataset.opt)];
        judge(w, o.id === w.id, { id: o.id });
      })
    );
    const form = body.querySelector("#vocabSpell");
    if (form) {
      const input = form.querySelector("#vocabAnswer");
      if (!done) input.focus();
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!input.value.trim()) return;
        judge(w, norm(input.value) === norm(w.word), { text: input.value });
      });
    }
    const next = body.querySelector("#vocabNext");
    if (next) {
      next.focus();
      next.addEventListener("click", () => {
        round.idx++;
        round.picked = null;
        round.options = null;
        render();
        autoSay();
      });
    }
  }

  function judge(w, ok, picked) {
    round.picked = { ...picked, ok };
    if (ok) {
      round.score++;
      known.add(w.id);
    } else {
      round.wrong.push(w);
      known.delete(w.id);
    }
    saveKnown();
    render();
    if (mode !== "en2zh") say(sayable(w.word));
  }

  function renderResult(body) {
    body.innerHTML = `
      <div class="vocab-stage">
        <div style="font-size:3rem;">${round.wrong.length ? "💪" : "🎉"}</div>
        <div class="vocab-q">答對 ${round.score} / ${round.items.length} 題</div>
        ${
          round.wrong.length
            ? `<p>要再練的單字：</p><ul class="vocab-wrong">${round.wrong.map((w) => `<li><strong>${esc(w.word)}</strong>　${esc(w.zh)}</li>`).join("")}</ul>
               <button class="btn-primary" id="vocabRetry">只練答錯的</button>`
            : "<p>全部答對，太棒了！</p>"
        }
        <button class="btn-outline" id="vocabAgain">再來一回合</button>
        <button class="btn-outline" id="vocabBack">換練習方式</button>
      </div>`;
    body.querySelector("#vocabRetry")?.addEventListener("click", () => start(shuffle(round.wrong)));
    body.querySelector("#vocabAgain").addEventListener("click", () => start());
    body.querySelector("#vocabBack").addEventListener("click", () => {
      round = null;
      render();
    });
  }

  render();
}
