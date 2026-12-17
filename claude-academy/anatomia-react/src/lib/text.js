// Lowercase text without accents, for searching ("quadríceps" matches "quadriceps").
export function normalizeText(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
