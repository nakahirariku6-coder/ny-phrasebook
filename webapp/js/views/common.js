(function () {
  function phraseRow(phrase) {
    const isFav = PB.data.isFavorite(phrase.id);
    const a = document.createElement("a");
    a.href = "#/phrase/" + phrase.id;
    a.className = "phrase-row";
    a.innerHTML = `
      <span class="badge ${phrase.speaker === "other" ? "badge-other" : "badge-self"}">${phrase.speaker === "other" ? "相手" : "自分"}</span>
      <span class="phrase-row-text">
        <span class="phrase-en">${PB.utils.escapeHtml(phrase.templateEn)}</span>
        <span class="phrase-ja">${PB.utils.escapeHtml(phrase.templateJa)}</span>
      </span>
      ${isFav ? '<span class="star">★</span>' : ""}
    `;
    return a;
  }

  window.PB = window.PB || {};
  window.PB.views = window.PB.views || {};
  window.PB.views.phraseRow = phraseRow;
})();
