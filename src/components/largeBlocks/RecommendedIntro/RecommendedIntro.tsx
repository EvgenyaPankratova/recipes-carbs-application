"use client";

import Image from "next/image";
import { useState } from "react";
import type { recipeItemType } from "@/commonTypes/recipes.types";
import { Recommended } from "@/components/largeBlocks/Recommended/Recommended";
import { CommonButton } from "@/components/ui/Button/CommonButton";

const RecommendedIntro = ({ recipes }: { recipes: recipeItemType[] }) => {
  const [isRecommendedOpen, setIsRecommendedOpen] = useState(false);

  return (
    <section className="section-gutter flex  flex-col justify-center items-center  min-h-[250px] pt-18 md:pt-32 lg:pt-64">
      <div
        className={`${!isRecommendedOpen ? "block" : "hidden"} relative flex justify-center items-center w-full max-w-[50rem]`}
      >
        <div className="z-[2]">
          <CommonButton
            theme="transparent"
            onClick={() => setIsRecommendedOpen(!isRecommendedOpen)}
          >
            Рекомендуемые рецепты
          </CommonButton>
        </div>

        <div className="absolute right-[5%] sm:right-[25%] bottom-[2%] sm:-bottom-[25%] w-44 h-[146px] rounded-3xl overflow-hidden shadow-[0_4px_8px_rgba(0,0,0,0.25)]">
          <Image
            src="/img/cocktail.png"
            alt="cocktail"
            fill
            className="object-cover blur-[2px]"
          />
        </div>

        <div className="absolute left-0 xs:left-[15%] sm:left-[25%] w-44 h-[130px] rounded-3xl overflow-hidden">
          <Image
            src="/img/pizza.jpg"
            alt="pizza"
            fill
            className="object-cover blur-[2px]"
          />
        </div>
      </div>

      {isRecommendedOpen && (
        <Recommended
          recipes={recipes}
          setIsRecommendedOpen={setIsRecommendedOpen}
          isRecommendedOpen={isRecommendedOpen}
        />
      )}
    </section>
  );
};

export default RecommendedIntro;
