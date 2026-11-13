type ClassValue = string | false | null | undefined;

/**
 * Склеивает классы, отбрасывая пустые значения.
 * Без внешних зависимостей — достаточно для условных Tailwind-классов.
 */
export const cn = (...classes: ClassValue[]) =>
  classes.filter(Boolean).join(" ");
