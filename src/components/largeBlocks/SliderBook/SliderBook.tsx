"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { A11y, EffectCards } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SliderBookProps } from "@/components/largeBlocks/SliderBook/SliderBook.types";
import { CommonButton } from "@/components/ui/Button/CommonButton";
import { SliderControls } from "@/components/ui/SliderControls/SliderControls";
import useMediaQuery from "@/hooks/useMediaQuery";
import Close from "@/svg/close.svg";

export const SliderBook = ({ recipes }: SliderBookProps) => {
  const isLg = useMediaQuery("(min-width : 1024px)");
  const isSm = useMediaQuery("(max-width : 512px)");
  const renderControls = recipes.length > 1;
  const isControlsHidden =
    (isLg && recipes.length <= 3) || (isSm && recipes.length <= 2);
  const [isActive, setIsActive] = useState(false);

  const slides = recipes.map((recipe) => (
    <Link
      href={"/recipes/" + recipe.slug}
      key={recipe.id}
      className="bg-lightPink flex flex-col rounded-2xl p-2 lg:p-4 h-full select-none"
    >
      {recipe.img && (
        <div className="relative rounded-lg h-full overflow-hidden">
          <Image
            src={recipe.img}
            alt="promotion"
            fill
            className="object-cover"
          />
        </div>
      )}

      <div className="py-2 mt-2">
        <div className="text-xl">{recipe.title}</div>
        <div className="flex justify-between mt-4">
          <CommonButton className={"!text-[10px]"}>Смотреть</CommonButton>

          <div className="text-3xl">
            {recipe.kcal} <span className="text-lg">ккал</span>
          </div>
        </div>
      </div>
    </Link>
  ));

  return (
    <>
      {isActive ? (
        <div
          className={`${isActive ? "opacity-100" : "opacity-0"} fixed z-10 left-1 md:left-5 lg:left-10 top-1/3 h-fit  lg:top-[45%] transition duration-300 overflow-hidden bg-white rounded-3xl shadow-[0_0.4px_14px_rgba(0,0,0,0.25)] p-3 lg:p-8 max-w-3/4 md:max-w-[315px] xl:max-w-[600px]`}
        >
          <button
            type="button"
            aria-label="Закрыть"
            className="absolute right-[13.8px] top-[13.8px] cursor-pointer flex items-center justify-center w-8 h-8 p-1 bg-orange text-white hover:text-black rounded-full transition-colors duration 300"
            onClick={() => setIsActive(false)}
          >
            <Close
              className="w-full h-full stroke-2"
              aria-hidden="true"
            ></Close>
          </button>
          <div className="mb-1.5">Мало калорий!</div>
          <div className="relative w-[400px] h-fit mt-6">
            <Swiper
              modules={[A11y, EffectCards]}
              speed={500}
              effect={"cards"}
              cardsEffect={{
                slideShadows: false,
                perSlideOffset: 8,
                perSlideRotate: 1,
              }}
              slidesOffsetAfter={12}
              grabCursor
            >
              {slides.map((slide, index) => (
                <SwiperSlide
                  className="flex rounded-2xl shadow-[0_0_4px_rgba(0,0,0,0.25)] !h-[238px] overflow-hidden"
                  key={index}
                >
                  {slide}
                </SwiperSlide>
              ))}
              <div className="flex justify-between items-center mt-8">
                {renderControls && (
                  <div className={isControlsHidden ? "hidden" : undefined}>
                    <SliderControls />
                  </div>
                )}
                <Link
                  href={"/recipes"}
                  className="underline underline-offset-8 cursor-pointer"
                >
                  Другие рецепты
                </Link>
              </div>
            </Swiper>
          </div>
        </div>
      ) : (
        <div className="fixed z-10 left-1 md:left-18 top-[85%]">
          <CommonButton
            onClick={() => setIsActive(true)}
            className={"py-8 !text-[10px] !rounded-full"}
          >
            Рецепты
            <br />
            до 400 ккал
          </CommonButton>
        </div>
      )}
    </>
  );
};
