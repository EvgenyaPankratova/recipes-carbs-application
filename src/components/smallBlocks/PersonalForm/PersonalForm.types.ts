import type { AuthMode } from "@/lib/schemas/auth";

type FormStateType = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

type SubmitButtonProps = {
  label: string;
  pending: boolean;
};

type AuthFormProps = {
  mode: AuthMode;
};

export type { AuthFormProps, FormStateType, SubmitButtonProps };
