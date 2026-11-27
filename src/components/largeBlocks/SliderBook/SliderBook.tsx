"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { A11y, EffectCards } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { CommonButton } from "@/components/ui/Button/CommonButton";
import useMediaQuery from "@/hooks/useMediaQuery";
import Close from "@/svg/close.svg";

export const SliderBook = ({ recipes }) => {
  const isLg = useMediaQuery("(min-width : 1024px)");
  const isSm = useMediaQuery("(max-width : 512px)");
  const renderControls = recipes.length > 1;
  const isControlsHidden =
    (isLg && recipes.length <= 3) || (isSm && recipes.length <= 2);
  const [isActive, setIsActive] = useState(false);
  const autoOpenTimerRef = useRef<NodeJS.Timeout | null>(null);

  const clearAutoOpenTimer = () => {
    if (autoOpenTimerRef.current) {
      clearTimeout(autoOpenTimerRef.current);
      autoOpenTimerRef.current = null;
    }
  };

  const handleToggle = () => {
    setIsActive((prev) => !prev);
    clearAutoOpenTimer();
  };

  const handleClose = () => {
    setIsActive(false);
    sessionStorage.setItem("isPromotionsClosed", "true");
    clearAutoOpenTimer();
  };

  useEffect(() => {
    const alreadyShown =
      sessionStorage.getItem("isPromotionsClosed") === "true";

    if (alreadyShown) return;

    autoOpenTimerRef.current = setTimeout(() => {
      setIsActive(true);
      sessionStorage.setItem("isPromotionsClosed", "false");
    }, 10000);

    return () => clearAutoOpenTimer();
  }, []);

  const slides = recipes.map((recipe, ind) => (
    <Link
      href={"/recipes/" + recipe.slug}
      key={recipe.id}
      className="bg-lightPink flex flex-col rounded-2xl p-2 h-full"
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

      <div className="mt-2 ">{recipe.title}</div>
      <div className="flex justify-between mt-4">
        <CommonButton className={"!text-[10px]"}>Смотреть</CommonButton>

        <div className="text-2xl">
          {recipe.kcal} <span className="text-sm">ккал</span>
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
          <div
            className="absolute right-[13.8px] top-[13.8px] cursor-pointer flex items-center justify-center w-8 h-8 p-1 bg-orange text-white hover:text-black rounded-full transition-colors duration 300"
            onClick={handleClose}
          >
            <Close className="w-full h-full stroke-2"></Close>
          </div>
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
                    {"-->"}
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
        <div className="fixed z-10 left-1 md:left-5 top-[90%]">
          <CommonButton
            onClick={handleToggle}
            className={"py-8 !text-[10px] !rounded-full"}
          >
            Рецепты до 400 ккал
          </CommonButton>
        </div>
      )}
    </>
  );
};
