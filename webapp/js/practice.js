(function () {
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function randomFreeTextValue(type) {
    if (type === "number") {
      return String(Math.floor(Math.random() * 13) + 2); // 2〜14
    }
    if (type === "time") {
      const times = ["7 AM", "8 AM", "9 AM", "10 AM", "12 PM", "1 PM", "3 PM", "6 PM", "7 PM", "9 PM"];
      return times[Math.floor(Math.random() * times.length)];
    }
    return "";
  }

  /**
   * プレースホルダーがあれば、マイアイテムからランダムに1つ選んで穴埋めする。
   * 該当するマイアイテムが1件も登録されていないタグ種別の場合は出題対象外(null)にする。
   * 数字・時間の枠はマイアイテムを使わずランダムな値を自動生成する。
   */
  function buildCard(phrase) {
    if (phrase.placeholderTags.length === 0) {
      return { phrase, filledEn: phrase.templateEn, filledJa: phrase.templateJa };
    }

    const freeType = phrase.placeholderTags.find((t) => PB.constants.FREE_TEXT_TYPES.has(t));
    if (freeType) {
      const value = randomFreeTextValue(freeType);
      return {
        phrase,
        filledEn: PB.templateFiller.fillEnglish(phrase.templateEn, { freeText: value }),
        filledJa: PB.templateFiller.fillJapanese(phrase.templateJa, { freeText: value })
      };
    }

    const candidates = PB.data.getTagItemsByTypes(phrase.placeholderTags);
    if (candidates.length === 0) return null;

    const item = candidates[Math.floor(Math.random() * candidates.length)];
    return {
      phrase,
      filledEn: PB.templateFiller.fillEnglish(phrase.templateEn, { item }),
      filledJa: PB.templateFiller.fillJapanese(phrase.templateJa, { item })
    };
  }

  function buildQueue({ situationId }) {
    const source =
      situationId && situationId !== "all"
        ? PB.data.getPhrasesBySituation(situationId)
        : PB.data.getAllPhrases();

    return shuffle(source)
      .map(buildCard)
      .filter((card) => card !== null);
  }

  window.PB = window.PB || {};
  window.PB.practice = { buildQueue };
})();
