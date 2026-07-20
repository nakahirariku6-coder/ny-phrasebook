(function () {
  function render(container) {
    container.innerHTML = `
      <header class="page-header"><h1>検索</h1></header>
      <div class="search-bar">
        <input id="search-input" type="search" placeholder="英語 or 日本語で検索" />
      </div>
      <div id="search-results" class="list"></div>
      <p id="search-empty" class="empty-state">キーワードを入力してください</p>
    `;

    const input = container.querySelector("#search-input");
    const results = container.querySelector("#search-results");
    const empty = container.querySelector("#search-empty");

    input.addEventListener("input", () => {
      const q = input.value.trim();
      results.innerHTML = "";
      if (!q) {
        empty.textContent = "キーワードを入力してください";
        empty.style.display = "block";
        return;
      }
      const matches = PB.data.searchPhrases(q);
      if (matches.length === 0) {
        empty.textContent = "一致するフレーズが見つかりません";
        empty.style.display = "block";
        return;
      }
      empty.style.display = "none";
      matches.forEach((p) => results.appendChild(PB.views.phraseRow(p)));
    });

    input.focus();
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.search = render;
})();
