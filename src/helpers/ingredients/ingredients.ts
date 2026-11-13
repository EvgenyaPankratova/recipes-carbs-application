export const normalizeIngredient = (value: string) =>
  value.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();

export const splitIngredients = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
