"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { ModalWindowProps } from "@/components/ui/ModalWindow/ModalWindow.types";
import Close from "@/svg/close.svg";

export const ModalWindow = ({
  className,
  children,
  onClose,
  title,
}: ModalWindowProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();

    const body = document.body;
    const prev = body.style.overflow;
    body.style.overflow = "hidden";

    return () => {
      if (dialog.open) dialog.close();
      body.style.overflow = prev;
    };
  }, [mounted]);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    dialog.close();
    onClose?.();
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
      aria-labelledby={title ? titleId : undefined}
      className="m-auto max-h-[90dvh] max-w-[90vw] p-0 bg-transparent text-black backdrop:bg-black/10 backdrop:backdrop-blur-xs"
    >
      <div className="w-full min-w-[300px] max-w-[500px] max-h-[90dvh] rounded-4xl bg-lightBlue border-4 border-orange backdrop-blur-[6px]">
        <div className="h-full p-14 overflow-x-hidden flex flex-col justify-center items-center gap-12">
          {title && (
            <h2 id={titleId} className="text-2xl text-orange">
              {title}
            </h2>
          )}

          <div
            className={`flex justify-center items-center flex-1 min-h-0 flex-col gap-6 ${className ?? ""}`}
          >
            {children}
          </div>

          <button
            type="button"
            className="absolute right-3 top-3 flex items-center justify-center w-8 h-8 p-1 cursor-pointer bg-orange text-white hover:text-black rounded-full transition-colors duration 300"
            onClick={requestClose}
            aria-label="Закрыть"
          >
            <Close className="w-full h-full stroke-2">✕</Close>
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};
