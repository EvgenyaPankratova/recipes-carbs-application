import type { ingredientItem } from "@/commonTypes/ingredients.types";

type preparationStepType = {
  id: number;
  step: number;
  description: string;
};

type recipeItemType = {
  id: number;
  slug: string;
  title: string;
  kcal: number;
  ingredients: ingredientItem[];
  img: string;
  description: string;
  preparationMethod: preparationStepType[];
};

export type { preparationStepType, recipeItemType };
