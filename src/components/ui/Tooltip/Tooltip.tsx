'use client';

import { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import {TooltipProps} from "@/components/ui/Tooltip/Tooltip.types";

export function Tooltip({ children, text, isTooltipOnTop = false }: TooltipProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0 });
    const triggerRef = useRef<HTMLSpanElement | null>(null);

    useLayoutEffect(() => {
        if (!isVisible || !triggerRef.current) return;
        const elem = triggerRef.current;

        const updatePosition = () => {
            const rect = elem.getBoundingClientRect();
            const gapFromBlock = 8;

            setCoords({
                left: rect.left + rect.width / 2,
                top: isTooltipOnTop ? rect.top - gapFromBlock : rect.bottom + gapFromBlock,
            });
        };

        updatePosition();

        window.addEventListener("scroll", updatePosition, true);
        window.addEventListener("resize", updatePosition);

        return () => {
            window.removeEventListener("scroll", updatePosition, true);
            window.removeEventListener("resize", updatePosition);
        };
    }, [isVisible, isTooltipOnTop]);

    return (
        <span
            ref={triggerRef}
            className="relative cursor-pointer"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}

            {

                createPortal(
                    <div
                        style={{
                            position: "fixed",
                            left: coords.left,
                            top: coords.top,
                            transform: isTooltipOnTop
                                ? "translate(-50%, -100%)"
                                : "translate(-50%, 0)",
                        }}
                        className={`
              z-50 max-w-[300px]
              bg-lightPink/80 rounded-lg border-2 border-orange p-2
              text-[clamp(0.5rem,1.6vw,0.8rem)]
              transition-opacity duration-300 
               text-orange
              ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"}
            `}
                    >
                        {text}
                    </div>,
                    document.body
                )}
        </span>
    );
}
