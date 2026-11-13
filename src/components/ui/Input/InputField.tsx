"use client";

import { useId } from "react";
import {
  inputBaseClasses,
  inputStateClasses,
} from "@/components/ui/Input/Input.styles";
import type {InputFieldProps, InputType} from "@/components/ui/Input/Input.types";
import { cn } from "@/lib/cn";


export const InputField = ({
  label,
  error,
  hint,
  labelAction,
  containerClassName,
  labelClassName,
  errorClassName,
  id,
  required,
  className,
  placeholder,
  type,
  ...props
}: InputFieldProps) => {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const DEFAULT_PLACEHOLDERS: Partial<Record<InputType, string>> = {
    email: 'test@email.ru',
    password: '*******',
    text: 'something'
  };

  return (
    <div className={cn("w-full", containerClassName)}>
      {label ? (
        <div className="mb-2 flex items-end justify-between gap-4">
          <label htmlFor={inputId} className={cn("block", labelClassName)}>
            {label}
            {required ? (
              <span aria-hidden="true" className="ml-1 text-red-700">
                *
              </span>
            ) : null}
          </label>
          {labelAction}
        </div>
      ) : null}

      <input
        {...props}
        type={type}
        placeholder={placeholder ?? DEFAULT_PLACEHOLDERS[type as InputType]}
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={cn(
          inputBaseClasses,
          error ? inputStateClasses.error : inputStateClasses.normal,
          className,
        )}
      />

      {error ? (
        <p
          id={errorId}
          role="alert"
          className={cn("mt-2 text-xs text-red-700", errorClassName)}
        >
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-2 text-xs text-black/60">
          {hint}
        </p>
      ) : null}
    </div>
  );
};
