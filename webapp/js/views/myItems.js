(function () {
  function render(container) {
    const items = PB.data.getTagItems();
    const grouped = {};
    items.forEach((item) => {
      grouped[item.type] = grouped[item.type] || [];
      grouped[item.type].push(item);
    });
    const types = Object.keys(grouped).sort();

    container.innerHTML = `
      <header class="page-header">
        <h1>マイアイテム</h1>
        <a href="#/myitems/new" class="header-action">＋ 追加</a>
      </header>
    `;

    if (items.length === 0) {
      container.innerHTML +=
        '<p class="empty-state">まだ何も登録されていません。「＋追加」からホテル名や持ち物を登録できます。</p>';
      return;
    }

    types.forEach((type) => {
      const section = document.createElement("section");
      section.className = "section";
      section.innerHTML = `<h2 class="section-title">${PB.utils.escapeHtml(PB.constants.TAG_TYPE_LABELS[type] || type)}</h2>`;

      const list = document.createElement("div");
      list.className = "list";
      grouped[type].forEach((item) => {
        const row = document.createElement("div");
        row.className = "my-item-row";
        row.innerHTML = `
          <a href="#/myitems/edit/${item.id}" class="my-item-text">
            <span class="phrase-en">${PB.utils.escapeHtml(item.labelEn)}</span>
            <span class="phrase-ja">${PB.utils.escapeHtml(item.labelJa)}</span>
          </a>
          <button class="icon-btn delete-btn" data-id="${PB.utils.escapeAttr(item.id)}">🗑</button>
        `;
        list.appendChild(row);
      });
      section.appendChild(list);
      container.appendChild(section);
    });

    container.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (confirm("このアイテムを削除しますか？")) {
          PB.data.deleteTagItem(btn.dataset.id);
          render(container);
        }
      });
    });
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.myItems = render;
})();
