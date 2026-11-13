import type { ingredientItem } from "@/commonTypes/ingredients.types";
import type { recipeItemType } from "@/commonTypes/recipes.types";
import { recipes as localRecipes } from "@/lib/recipes";

const localIngredients: ingredientItem[] = Array.from(
  new Map(
    localRecipes
      .flatMap((recipe) => recipe.ingredients)
      .map((ingredient) => [ingredient.id, ingredient]),
  ).values(),
).sort((a, b) => a.id - b.id);

export const getIngredients = async (): Promise<ingredientItem[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...localIngredients]);
    }, 100);
  });
};

export const getRecipes = async (): Promise<recipeItemType[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...localRecipes]);
    }, 150);
  });
};

export const getRecipeBySlug = async (
  slug: string,
): Promise<recipeItemType | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const recipe = localRecipes.find((r) => r.slug === slug) || null;
      resolve(recipe);
    }, 100);
  });
};
