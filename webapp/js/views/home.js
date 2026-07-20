(function () {
  function render(container) {
    container.innerHTML = '<header class="page-header"><h1>シチュエーション</h1></header>';

    const list = document.createElement("div");
    list.className = "list";
    PB.data.getSituations().forEach((s) => {
      const a = document.createElement("a");
      a.href = "#/situation/" + s.id;
      a.className = "list-item";
      a.innerHTML = `
        <span class="list-item-icon">${s.icon}</span>
        <span class="list-item-title">${PB.utils.escapeHtml(s.name)}</span>
        <span class="chevron">›</span>
      `;
      list.appendChild(a);
    });
    container.appendChild(list);
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.home = render;
})();
