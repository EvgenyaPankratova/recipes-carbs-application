import {RuPluralForms} from "@/helpers/plural/plural.types";

const ruRules = new Intl.PluralRules('ru-RU');

export const ruPlural = (count: number, forms: RuPluralForms): string => {
    const category = ruRules.select(count) as keyof RuPluralForms;
    const word = forms[category] ?? forms.many;
    return `${count} ${word}`;
}
