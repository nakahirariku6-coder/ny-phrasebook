(function () {
  function fill(template, replacement) {
    if (!replacement || !replacement.trim()) return template;
    return template.replace(/\{\{[A-Z]+\}\}/g, replacement);
  }

  function fillEnglish(template, { item, freeText } = {}) {
    return fill(template, item ? item.labelEn : freeText);
  }

  function fillJapanese(template, { item, freeText } = {}) {
    return fill(template, item ? item.labelJa : freeText);
  }

  window.PB = window.PB || {};
  window.PB.templateFiller = { fillEnglish, fillJapanese };
})();
