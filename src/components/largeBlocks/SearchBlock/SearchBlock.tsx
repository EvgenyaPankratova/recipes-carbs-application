"use client";
import Image from "next/image";
import { useState } from "react";
import type { ingredientItem } from "@/commonTypes/ingredients.types";
import type { recipeItemType } from "@/commonTypes/recipes.types";
import FoundedRecipes from "@/components/largeBlocks/FoundedRecipes/FoundedRecipes";
import {
  normalizeIngredient,
  splitIngredients,
} from "@/helpers/ingredients/ingredients";
import { CommonButton } from "../../ui/Button/CommonButton";

const SearchBlock = ({
  ingredients,
  recipes,
}: {
  ingredients: ingredientItem[];
  recipes: recipeItemType[];
}) => {
  const [activeIngredients, setActiveIngredients] = useState<ingredientItem[]>(
    [],
  );
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleActiveIngredients = (ingredient: ingredientItem) => {
    setActiveIngredients((prev) =>
      prev.some((elem) => elem.id === ingredient.id)
        ? prev.filter((elem) => elem.id !== ingredient.id)
        : [...prev, ingredient],
    );
  };

  const handleCommit = (rawValue: string) => {
    const values = splitIngredients(rawValue);

    if (values.length === 0) {
      setError(null);
      return;
    }

    const matched: ingredientItem[] = [];
    const unknown: string[] = [];

    for (const value of values) {
      const ingredient = ingredients.find(
        (elem) => normalizeIngredient(elem.item) === normalizeIngredient(value),
      );

      if (ingredient) {
        matched.push(ingredient);
      } else {
        unknown.push(value);
      }
    }

    if (matched.length > 0) {
      setActiveIngredients((prev) => {
        const next = [...prev];

        for (const ingredient of matched) {
          if (!next.some((elem) => elem.id === ingredient.id)) {
            next.push(ingredient);
          }
        }

        return next;
      });
    }

    if (unknown.length > 0) {
      setError(
        unknown.length === 1
          ? `Ингредиент «${unknown[0]}» не найден. Проверьте название.`
          : `Не найдены ингредиенты: ${unknown.map((item) => `«${item}»`).join(", ")}.`,
      );
      setInputValue(unknown.join(", "));
      return;
    }

    setError(null);
    setInputValue("");
  };

  const handleSearch = (formData: FormData) => {
    handleCommit(String(formData.get("ingredients") ?? ""));
  };

  return (
    <section className="flex flex-col justify-center items-center gap-24 md:gap-20 my-12 md:my-22 lg:my-36">
      <div className="flex flex-col sm:flex-row justify-center items-center">
        <div className="relative sm:left-10 md:left-20 text-[clamp(1.5625rem,1.0846rem+2.3894vw,3.25rem)]  z-3">
          Поиск рецептов <br /> по ингредиентам
        </div>
        <div className="relative w-[200px] h-[236px]  md:h-[276px] md:w-[250px] lg:h-[426px] lg:w-[400px] z-2">
          <Image
            src={"/img/searchBar.png"}
            alt="promotion"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full md:max-w-[60%]">
        {activeIngredients.length > 0 && (
          <ul
            className="flex flex-wrap gap-2"
            aria-label="Выбранные ингредиенты"
          >
            {activeIngredients.map((ingredient) => (
              <li key={ingredient.id}>
                <button
                  type="button"
                  onClick={() => handleActiveIngredients(ingredient)}
                  className="flex items-center gap-2 bg-orange text-white text-[1.1rem] rounded-4xl px-4 py-2 shadow-[0_4px_10px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:bg-orange/80 cursor-pointer"
                  aria-label={`Удалить ингредиент ${ingredient.item}`}
                >
                  <span>{ingredient.item}</span>
                  <span aria-hidden="true" className="text-xl leading-none">
                    ×
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <form action={handleSearch} className="flex gap-2 md:gap-4 w-full">
          <input
            name="ingredients"
            value={inputValue}
            onChange={(event) => {
              setInputValue(event.target.value);
              if (error) setError(null);
            }}
            onKeyDown={(event) => {
              if (event.key === "," && !event.nativeEvent.isComposing) {
                event.preventDefault();
                handleCommit(inputValue);
              }
            }}
            onPaste={(event) => {
              const pastedValue = event.clipboardData.getData("text");

              if (!pastedValue.includes(",")) return;

              event.preventDefault();
              handleCommit(`${inputValue}${pastedValue}`);
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "search-ingredients-error" : undefined}
            className={`flex-1 bg-white rounded-4xl shadow-[0_4px_10px_rgba(0,0,0,0.25)] placeholder:pl-4 focus:outline-none md:p-2 xl:p-6 border transition-colors duration-200 ${
              error
                ? "border-red-700 focus:border-red-700"
                : "border-white focus:border-orange"
            }`}
            type="search"
            placeholder="Введите ингредиенты через запятую: томат, сыр…"
            autoComplete="off"
          />
          <CommonButton
            type="submit"
            theme="default"
            className="flex-shrink-0 self-center !text-[clamp(0.875rem,0.7688rem+0.531vw,1.25rem)]"
          >
            Искать
          </CommonButton>
        </form>

        {error && (
          <p
            id="search-ingredients-error"
            role="alert"
            className="text-[clamp(0.8rem,1.5vw,1rem)] text-red-700"
          >
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-col md:flex-row md:gap-20 md:justify-center md:items-center w-full">
        <div>
          <div className="mb-4 md:mb-12 text-center text-[clamp(1.2rem,0.5835rem+1.7699vw,2.1875rem)]">
            Какие ингредиенты у вас есть?
          </div>

          <div
            className={`
          grid  md:grid-cols-3 gap-x-8 gap-y-6 max-h-[350px] md:max-h-full md:gap-y-2 text-black scrollbar-pink cursor-pointer overflow-auto py-10 md:py-2 px-4 lg:px-0`}
          >
            {ingredients.map((ingredient) => (
              <button
                type={"button"}
                key={ingredient.id}
                className={`
            ${activeIngredients.find((elem) => elem.id === ingredient.id) ? "bg-orange" : "bg-lightPink"}
          flex gap-x-2 items-center font-spectral lowercase text-[1.3rem] rounded-4xl py-2 transition duration-300 hover:bg-orange bg-lightPink  text-black cursor-pointer shadow-[0_4px_10px_rgba(0,0,0,0.25)]  px-4
     
          `}
                onClick={() => handleActiveIngredients(ingredient)}
              >
                <div className="relative w-9 h-8 lg:h-9 rounded-full overflow-hidden">
                  <Image
                    src={ingredient.img}
                    alt="promotion"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="ml-2">{ingredient.item}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="relative hidden md:block w-96 h-60 lg:h-[500px] overflow-hidden ">
          <Image
            src={"/img/refrigerator.png"}
            alt="promotion"
            fill
            className="object-cover [filter:drop-shadow(4px_0_0_pink)_drop-shadow(-4px_0_0_pink)_drop-shadow(0_4px_0_pink)_drop-shadow(0_-4px_0_pink)]"
          />
        </div>
      </div>

      <FoundedRecipes
        selectedIngredients={activeIngredients}
        recipes={recipes}
      />
    </section>
  );
};

export default SearchBlock;
