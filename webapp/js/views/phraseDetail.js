(function () {
  function render(container, params) {
    const phrase = PB.data.getPhraseById(params.id);
    if (!phrase) {
      container.innerHTML = '<p class="empty-state">フレーズが見つかりません</p>';
      return;
    }

    let selectedItemId = null;
    let freeText = "";

    const usesFreeText = phrase.placeholderTags.some((t) => PB.constants.FREE_TEXT_TYPES.has(t));
    const candidates = usesFreeText ? [] : PB.data.getTagItemsByTypes(phrase.placeholderTags);

    function placeholderSectionHtml() {
      if (phrase.placeholderTags.length === 0) return "";
      if (usesFreeText) {
        return `
          <div class="card">
            <label class="field-label" for="free-text-input">差し込む単語(数字・時間など)</label>
            <input id="free-text-input" type="text" placeholder="例: 3, 7 PM" />
          </div>
        `;
      }
      if (candidates.length === 0) {
        return `
          <div class="card">
            <p class="hint">マイアイテムに該当する単語がまだ登録されていません。「マイアイテム」タブから登録できます。</p>
          </div>
        `;
      }
      const options = candidates
        .map(
          (c) =>
            `<option value="${PB.utils.escapeAttr(c.id)}">${PB.utils.escapeHtml(c.labelEn)}（${PB.utils.escapeHtml(c.labelJa)}）</option>`
        )
        .join("");
      return `
        <div class="card">
          <label class="field-label" for="tag-select">差し込む単語</label>
          <select id="tag-select">
            <option value="">未選択</option>
            ${options}
          </select>
        </div>
      `;
    }

    container.innerHTML = `
      <header class="page-header">
        <a href="#/situation/${phrase.situationId}" class="back-link">‹ 戻る</a>
        <h1>フレーズ</h1>
      </header>
      <div class="card">
        <div class="card-top-row">
          <span class="badge ${phrase.speaker === "other" ? "badge-other" : "badge-self"}">
            ${phrase.speaker === "other" ? "相手が言う" : "自分が言う"}
          </span>
          <button id="fav-btn" class="icon-btn">${PB.data.isFavorite(phrase.id) ? "★" : "☆"}</button>
        </div>
        <p id="filled-en" class="filled-en"></p>
        <p id="filled-ja" class="filled-ja"></p>
        <button id="speak-btn" class="primary-btn">🔊 読み上げる</button>
      </div>
      ${placeholderSectionHtml()}
    `;

    function currentFilled() {
      const item = selectedItemId ? PB.data.getTagItemById(selectedItemId) : null;
      const en = PB.templateFiller.fillEnglish(phrase.templateEn, { item, freeText });
      const ja = PB.templateFiller.fillJapanese(phrase.templateJa, { item, freeText });
      return { en, ja };
    }

    function updateDisplay() {
      const { en, ja } = currentFilled();
      container.querySelector("#filled-en").textContent = en;
      container.querySelector("#filled-ja").textContent = ja;
    }

    updateDisplay();

    container.querySelector("#fav-btn").addEventListener("click", (e) => {
      const nowFav = PB.data.toggleFavorite(phrase.id);
      e.target.textContent = nowFav ? "★" : "☆";
    });

    const speakBtn = container.querySelector("#speak-btn");
    speakBtn.addEventListener("click", () => {
      const { en } = currentFilled();
      speakBtn.disabled = true;
      speakBtn.textContent = "🔊 再生中...";
      PB.speech.speak(en, {
        onEnd: () => {
          speakBtn.disabled = false;
          speakBtn.textContent = "🔊 読み上げる";
        }
      });
    });

    const select = container.querySelector("#tag-select");
    if (select) {
      select.addEventListener("change", (e) => {
        selectedItemId = e.target.value || null;
        updateDisplay();
      });
    }

    const freeInput = container.querySelector("#free-text-input");
    if (freeInput) {
      freeInput.addEventListener("input", (e) => {
        freeText = e.target.value;
        updateDisplay();
      });
    }
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.phraseDetail = render;
})();
