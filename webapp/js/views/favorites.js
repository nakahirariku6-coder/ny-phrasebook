(function () {
  function render(container) {
    const favorites = PB.data.getFavoritePhrases();
    container.innerHTML = '<header class="page-header"><h1>お気に入り</h1></header>';

    if (favorites.length === 0) {
      container.innerHTML += '<p class="empty-state">お気に入りはまだありません</p>';
      return;
    }

    const list = document.createElement("div");
    list.className = "list";
    favorites.forEach((p) => list.appendChild(PB.views.phraseRow(p)));
    container.appendChild(list);
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.favorites = render;
})();
