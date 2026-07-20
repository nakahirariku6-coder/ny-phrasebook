(function () {
  const STORAGE_KEYS = {
    favorites: "pb_favorite_ids",
    tagItems: "pb_tag_items"
  };

  const TAG_TYPE_LABELS = {
    hotel: "ホテル",
    place: "場所",
    food: "食べ物・飲み物",
    item: "持ち物",
    name: "名前",
    number: "数字",
    time: "時間"
  };
  const FREE_TEXT_TYPES = new Set(["number", "time"]);
  const ALL_TAG_TYPES = ["hotel", "place", "food", "item", "name", "number", "time"];

  let seed = null;

  async function loadSeed() {
    if (seed) return seed;
    const res = await fetch("data/seed_data.json");
    seed = await res.json();
    seed.situations.sort((a, b) => a.sortOrder - b.sortOrder);

    if (!localStorage.getItem(STORAGE_KEYS.tagItems)) {
      localStorage.setItem(STORAGE_KEYS.tagItems, JSON.stringify(seed.tagItems));
    }
    if (!localStorage.getItem(STORAGE_KEYS.favorites)) {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([]));
    }
    return seed;
  }

  function getSituations() {
    return seed.situations;
  }

  function getSituationById(id) {
    return seed.situations.find((s) => s.id === id);
  }

  function getAllPhrases() {
    return seed.phrases;
  }

  function getPhraseById(id) {
    return seed.phrases.find((p) => p.id === id);
  }

  function getPhrasesBySituation(situationId) {
    return seed.phrases.filter((p) => p.situationId === situationId);
  }

  function searchPhrases(query) {
    if (!query) return [];
    const lowered = query.toLowerCase();
    return seed.phrases.filter(
      (p) => p.templateEn.toLowerCase().includes(lowered) || p.templateJa.includes(query)
    );
  }

  function getFavoriteIds() {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]"));
  }

  function isFavorite(phraseId) {
    return getFavoriteIds().has(phraseId);
  }

  function toggleFavorite(phraseId) {
    const ids = getFavoriteIds();
    if (ids.has(phraseId)) {
      ids.delete(phraseId);
    } else {
      ids.add(phraseId);
    }
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(Array.from(ids)));
    return ids.has(phraseId);
  }

  function getFavoritePhrases() {
    const ids = getFavoriteIds();
    return seed.phrases.filter((p) => ids.has(p.id));
  }

  function getTagItems() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.tagItems) || "[]");
  }

  function saveTagItems(items) {
    localStorage.setItem(STORAGE_KEYS.tagItems, JSON.stringify(items));
  }

  function getTagItemsByTypes(types) {
    if (!types || types.length === 0) return [];
    return getTagItems().filter((t) => types.includes(t.type));
  }

  function getTagItemById(id) {
    return getTagItems().find((t) => t.id === id);
  }

  function addTagItem({ type, labelEn, labelJa }) {
    const items = getTagItems();
    const newItem = {
      id: "custom_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      type,
      labelEn,
      labelJa
    };
    items.push(newItem);
    saveTagItems(items);
    return newItem;
  }

  function updateTagItem(id, { type, labelEn, labelJa }) {
    const items = getTagItems();
    const idx = items.findIndex((t) => t.id === id);
    if (idx === -1) return;
    items[idx] = { ...items[idx], type, labelEn, labelJa };
    saveTagItems(items);
  }

  function deleteTagItem(id) {
    saveTagItems(getTagItems().filter((t) => t.id !== id));
  }

  window.PB = window.PB || {};
  window.PB.constants = { TAG_TYPE_LABELS, FREE_TEXT_TYPES, ALL_TAG_TYPES };
  window.PB.data = {
    loadSeed,
    getSituations,
    getSituationById,
    getAllPhrases,
    getPhraseById,
    getPhrasesBySituation,
    searchPhrases,
    getFavoriteIds,
    isFavorite,
    toggleFavorite,
    getFavoritePhrases,
    getTagItems,
    getTagItemsByTypes,
    getTagItemById,
    addTagItem,
    updateTagItem,
    deleteTagItem
  };
})();
