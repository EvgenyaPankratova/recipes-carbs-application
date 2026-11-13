import type { ComponentProps, ReactNode } from "react";

type InputType = 'text' | 'email' | 'password';

type InputFieldProps = {
  label?: string;
  error?: string;
  hint?: string;
  labelAction?: ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
} & Omit<ComponentProps<"input">, "type"> & {
  type?: InputType;
};

export type { InputFieldProps, InputType };
