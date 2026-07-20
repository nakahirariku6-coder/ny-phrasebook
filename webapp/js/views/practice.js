(function () {
  function renderSetup(container) {
    const situations = PB.data.getSituations();
    const options = situations
      .map((s) => `<option value="${s.id}">${s.icon} ${PB.utils.escapeHtml(s.name)}</option>`)
      .join("");

    container.innerHTML = `
      <header class="page-header"><h1>練習モード</h1></header>
      <div class="card">
        <label class="field-label" for="hide-select">何を隠して練習しますか？</label>
        <select id="hide-select">
          <option value="ja">日本語を隠す（英語を見て日本語を当てる）</option>
          <option value="en">英語を隠す（日本語を見て英語を当てる）</option>
        </select>

        <label class="field-label" for="situation-select">出題範囲</label>
        <select id="situation-select">
          <option value="all">すべてのシチュエーション</option>
          ${options}
        </select>

        <button id="start-btn" class="primary-btn">練習を始める</button>
        <p class="hint">プレースホルダー付きのフレーズは、マイアイテムに登録した単語からランダムに選んで出題されます。未登録のフレーズは自動的にスキップされます。</p>
      </div>
    `;

    container.querySelector("#start-btn").addEventListener("click", () => {
      const hide = container.querySelector("#hide-select").value;
      const situationId = container.querySelector("#situation-select").value;
      const queue = PB.practice.buildQueue({ situationId });
      if (queue.length === 0) {
        alert(
          "出題できるフレーズがありません。プレースホルダー付きのフレーズを練習するには、先に「マイアイテム」タブで単語を登録してください。"
        );
        return;
      }
      renderSession(container, { queue, hide, index: 0, revealed: false });
    });
  }

  function renderSession(container, state) {
    const { queue, hide, index, revealed } = state;
    const total = queue.length;
    const card = queue[index];
    const phrase = card.phrase;

    const questionIsEnglish = hide === "ja";
    const questionText = questionIsEnglish ? card.filledEn : card.filledJa;
    const answerText = questionIsEnglish ? card.filledJa : card.filledEn;

    container.innerHTML = `
      <header class="page-header">
        <a href="#/practice" class="back-link">‹ 設定に戻る</a>
        <h1>練習モード（${index + 1} / ${total}）</h1>
      </header>
      <div class="card">
        <span class="badge ${phrase.speaker === "other" ? "badge-other" : "badge-self"}">
          ${phrase.speaker === "other" ? "相手が言う" : "自分が言う"}
        </span>
        <p class="filled-en" id="question-text">${PB.utils.escapeHtml(questionText)}</p>
        ${revealed ? `<p class="filled-ja" id="answer-text">${PB.utils.escapeHtml(answerText)}</p>` : ""}
        ${revealed ? '<button id="speak-btn" class="primary-btn">🔊 英語を読み上げる</button>' : ""}
      </div>
      <div class="button-row">
        ${
          revealed
            ? `<button id="next-btn" class="primary-btn">${index + 1 < total ? "次へ ›" : "結果を見る"}</button>`
            : '<button id="reveal-btn" class="primary-btn">答えを見る</button>'
        }
      </div>
    `;

    if (!revealed) {
      container.querySelector("#reveal-btn").addEventListener("click", () => {
        renderSession(container, { ...state, revealed: true });
      });
      return;
    }

    container.querySelector("#speak-btn").addEventListener("click", (e) => {
      e.target.disabled = true;
      PB.speech.speak(card.filledEn, {
        onEnd: () => {
          e.target.disabled = false;
        }
      });
    });

    container.querySelector("#next-btn").addEventListener("click", () => {
      if (index + 1 < total) {
        renderSession(container, { ...state, index: index + 1, revealed: false });
      } else {
        renderComplete(container, state);
      }
    });
  }

  function renderComplete(container, state) {
    container.innerHTML = `
      <header class="page-header"><h1>練習モード</h1></header>
      <div class="card card-center">
        <p class="filled-en">お疲れさまでした！</p>
        <p class="hint">${state.queue.length}問終えました</p>
      </div>
      <div class="button-row">
        <button id="restart-btn" class="primary-btn">もう一度</button>
        <a href="#/practice" class="danger-btn button-link">設定に戻る</a>
      </div>
    `;
    container.querySelector("#restart-btn").addEventListener("click", () => {
      renderSetup(container);
    });
  }

  function render(container) {
    renderSetup(container);
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.practice = render;
})();
