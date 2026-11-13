"use client";

import { useEffect } from "react";

export const useFixJumpingBackground = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const body = document.body;
    const originalBodyOverflow = body.style.overflow;

    body.style.overflow = "hidden";

    return () => {
      body.style.overflow = originalBodyOverflow;
    };
  }, []);
};
