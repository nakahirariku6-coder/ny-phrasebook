(function () {
  function render(container, params) {
    const situation = PB.data.getSituationById(params.id);
    if (!situation) {
      container.innerHTML = '<p class="empty-state">シチュエーションが見つかりません</p>';
      return;
    }
    const phrases = PB.data.getPhrasesBySituation(situation.id);

    container.innerHTML = `
      <header class="page-header">
        <a href="#/home" class="back-link">‹ シチュエーション</a>
        <h1>${situation.icon} ${PB.utils.escapeHtml(situation.name)}</h1>
      </header>
    `;

    if (phrases.length === 0) {
      container.innerHTML += '<p class="empty-state">フレーズがありません</p>';
      return;
    }

    const list = document.createElement("div");
    list.className = "list";
    phrases.forEach((p) => list.appendChild(PB.views.phraseRow(p)));
    container.appendChild(list);
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.phraseList = render;
})();
