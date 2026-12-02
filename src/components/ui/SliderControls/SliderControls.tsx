import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import Arrow from "@/svg/arrow.svg";

const buttonClass =
  "flex h-10 w-10 items-center justify-center rounded-full bg-orange text-white shadow-[0_4px_10px_rgba(0,0,0,0.25)] transition-colors duration-300 hover:text-black cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

export const SliderControls = () => {
  const swiper = useSwiper();
  const [isBeginning, setIsBeginning] = useState(swiper.isBeginning);
  const [isEnd, setIsEnd] = useState(swiper.isEnd);

  useEffect(() => {
    const update = () => {
      setIsBeginning(swiper.isBeginning);
      setIsEnd(swiper.isEnd);
    };

    update();
    swiper.on("slideChange", update);
    swiper.on("resize", update);

    return () => {
      swiper.off("slideChange", update);
      swiper.off("resize", update);
    };
  }, [swiper]);

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        aria-label="Предыдущий слайд"
        className={buttonClass}
        disabled={isBeginning}
        onClick={() => swiper.slidePrev()}
      >
        <Arrow className="h-4 w-4 rotate-180" />
      </button>

      <button
        type="button"
        aria-label="Следующий слайд"
        className={buttonClass}
        disabled={isEnd}
        onClick={() => swiper.slideNext()}
      >
        <Arrow className="h-4 w-4" />
      </button>
    </div>
  );
};
