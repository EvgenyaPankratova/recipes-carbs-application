import type { ReactNode } from "react";

type ModalWindowProps = {
  className?: string;
  children: ReactNode;
  onClose?: () => void;
  title?: string;
};

export type { ModalWindowProps };
