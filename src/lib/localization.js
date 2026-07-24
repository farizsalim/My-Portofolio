export function normalizeLocalizedText(value, fallback = '') {
  if (!value && value !== 0) {
    return { id: fallback, en: fallback };
  }

  if (typeof value === 'string') {
    return { id: value, en: value };
  }

  if (typeof value === 'object') {
    return {
      id: value.id ?? value.idText ?? value.idValue ?? fallback,
      en: value.en ?? value.enText ?? value.enValue ?? value.id ?? fallback,
    };
  }

  return { id: fallback, en: fallback };
}

export function getLocalizedText(value, lang = 'id', fallback = '') {
  const normalized = normalizeLocalizedText(value, fallback);
  return normalized[lang] || normalized.id || normalized.en || fallback;
}

export function createLocalizedText(id = '', en = '') {
  return { id, en };
}