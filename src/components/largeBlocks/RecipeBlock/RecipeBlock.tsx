"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { recipeItemType } from "@/commonTypes/recipes.types";
import type { RecipeBlockProps } from "@/components/largeBlocks/RecipeBlock/RecipeBlock.types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Heart from "@/svg/heart.svg";
import RestangleStep from "@/svg/rectangleStep.svg";
import { CommonButton } from "../../ui/Button/CommonButton";
import {ruPlural} from "@/helpers/plural/plural";

const RecipeBlock = ({ recipe }: RecipeBlockProps) => {
  const router = useRouter();

  const [savedRecipes, setSavedRecipes] = useLocalStorage<recipeItemType[]>(
    "recipes",
    [],
  );

  const isRecipeInFavorites = savedRecipes.find(
    (favRec: recipeItemType) => favRec.id === recipe.id,
  );

  const handleToggleSaveRecipe = () => {
    if (isRecipeInFavorites) {
      setSavedRecipes(
        savedRecipes.filter(
          (favRec: recipeItemType) => favRec.id !== recipe.id,
        ),
      );
    } else {
      setSavedRecipes([...savedRecipes, recipe]);
    }
  };

  return (
    <section
      id="printarea"
      className="flex flex-col gap-16 print:gap-20 mt-18 print:mt-20"
    >
      <CommonButton
        theme="default"
        onClick={() => router.back()}
        className={"print:hidden"}
      >
        Назад
      </CommonButton>

      <div className="flex flex-col lg:flex-row print:flex-row gap-12">
        <div className="rounded-4xl w-full lg:w-1/2 print:w-1/2 border-4 border-orange  shadow-[0_4px_10px_rgba(0,0,0,0.25)] overflow-hidden cursor-pointer">
          <div className="relative rounded-4xl  w-full h-[126px] lg:h-[476px] print:h-[310px]">
            <Image
              src={recipe.img}
              alt="recipe"
              fill
              className="object-cover"
              priority
              unoptimized
            />
            <button
              type="button"
              onClick={handleToggleSaveRecipe}
              className="absolute block right-8 top-8 text-lightPink hover:scale-125"
            >
              <Heart className="w-14 h-14" />
            </button>
          </div>
        </div>

        <div className="flex gap-2 w-1/2 flex-shrink-0">
          <div className="flex flex-col gap-16">
            <div className="text-6xl print:text-5xl">{recipe.title}</div>

            <div className={'text-[clamp(1.5rem,2vw,1.8rem)]'}>{recipe.kcal} ккал / 100 г.</div>
            <div className="font-spectral text-[clamp(1rem,2vw,1.7rem)]">
              {recipe.description}
            </div>

            <div className="font-spectral text-[clamp(1rem,2vw,1.2rem)]"> {ruPlural(recipe.ingredients.length, { one: 'ингредиент', few: 'ингредиента', many: 'ингредиентов' })}</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row print:flex-row justify-between">
        <div className="flex flex-col gap-y-6">
          <div className="text-2xl print:text-3xl">Ингредиенты:</div>
          <div
            className={`
          grid grid-cols-1 gap-x-4 gap-y-8`}
          >
            {recipe.ingredients.map(({ id, item, img }) => {
              return (
                <button
                  type={"button"}
                  key={id}
                  className={`
          flex gap-x-2 font-spectral lowercase text-[1.3rem] items-center rounded-4xl p-2 bg-lightPink text-black shadow-[0_4px_10px_rgba(0,0,0,0.25)]   px-4`}
                >
                  <div className="relative w-9 h-8 lg:h-9 rounded-full overflow-hidden">
                    {img && (
                      <Image
                        src={img}
                        alt={item}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="">{item}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-y-6 w-1/2">
          <div className="text-2xl print:text-3xl">Шаги:</div>

          <div className="font-spectral flex flex-col gap-10 text-[1.3rem] print:text-[1.8rem]">
            {recipe.preparationMethod.map((item, index) => (
              <div key={item.id} className="flex gap-4">
                {/* SVG-подложка с цифрой внутри */}
                <div className="relative flex-r-center w-20 h-20 shrink-0">
                  <RestangleStep className="absolute w-20 h-20"></RestangleStep>

                  <span className="relative z-10 text-orange font-bold text-6xl">
                    {index + 1}
                  </span>
                </div>

                <div className="">{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CommonButton
        theme="default"
        className="self-center print:hidden"
        onClick={() => {
          document.documentElement.style.setProperty("--size", "A4 portrait");
          window.print();
        }}
      >
        Распечатать pdf
      </CommonButton>
    </section>
  );
};

export default RecipeBlock;
