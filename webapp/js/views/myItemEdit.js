(function () {
  function render(container, params) {
    const isNew = !params || !params.id;
    const existing = isNew ? null : PB.data.getTagItemById(params.id);

    if (!isNew && !existing) {
      container.innerHTML = '<p class="empty-state">アイテムが見つかりません</p>';
      return;
    }

    const typeOptions = PB.constants.ALL_TAG_TYPES.map(
      (t) =>
        `<option value="${t}" ${existing && existing.type === t ? "selected" : ""}>${PB.utils.escapeHtml(PB.constants.TAG_TYPE_LABELS[t])}</option>`
    ).join("");

    container.innerHTML = `
      <header class="page-header">
        <a href="#/myitems" class="back-link">‹ マイアイテム</a>
        <h1>${isNew ? "アイテムを追加" : "アイテムを編集"}</h1>
      </header>
      <div class="card">
        <label class="field-label" for="type-select">種類</label>
        <select id="type-select">${typeOptions}</select>
        <label class="field-label" for="label-en">英語表記</label>
        <input id="label-en" type="text" placeholder="例: Hilton Times Square" value="${existing ? PB.utils.escapeAttr(existing.labelEn) : ""}" />
        <label class="field-label" for="label-ja">日本語表記</label>
        <input id="label-ja" type="text" placeholder="例: ヒルトン タイムズスクエア" value="${existing ? PB.utils.escapeAttr(existing.labelJa) : ""}" />
        <div class="button-row">
          <button id="save-btn" class="primary-btn">保存</button>
          ${!isNew ? '<button id="delete-btn" class="danger-btn">削除</button>' : ""}
        </div>
      </div>
    `;

    container.querySelector("#save-btn").addEventListener("click", () => {
      const type = container.querySelector("#type-select").value;
      const labelEn = container.querySelector("#label-en").value.trim();
      const labelJa = container.querySelector("#label-ja").value.trim();
      if (!labelEn) {
        alert("英語表記を入力してください");
        return;
      }
      if (isNew) {
        PB.data.addTagItem({ type, labelEn, labelJa });
      } else {
        PB.data.updateTagItem(existing.id, { type, labelEn, labelJa });
      }
      PB.router.navigate("/myitems");
    });

    const deleteBtn = container.querySelector("#delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", () => {
        if (confirm("このアイテムを削除しますか？")) {
          PB.data.deleteTagItem(existing.id);
          PB.router.navigate("/myitems");
        }
      });
    }
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.myItemEdit = render;
})();
