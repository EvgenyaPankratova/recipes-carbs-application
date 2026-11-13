"use server";

import { z } from "zod";
import type { currentUserType } from "@/commonTypes/users.types";
import type { FormStateType } from "@/components/smallBlocks/PersonalForm/PersonalForm.types";
import { authSchema } from "@/lib/schemas/auth";
import { users } from "@/lib/users";

export async function signup(
  _prevState: FormStateType,
  formData: FormData,
): Promise<FormStateType> {
  const parsed = authSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    const fieldErrors = z.flattenError(parsed.error).fieldErrors;
    const errors: Record<string, string[]> = {};

    for (const [field, messages] of Object.entries(fieldErrors)) {
      if (messages?.length) {
        errors[field] = messages;
      }
    }

    return {
      success: false,
      message: "Проверьте поля формы",
      errors,
    };
  }

  const { mode, email, password } = parsed.data;

  // Имитация запроса к API.
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (mode === "register") {
    return {
      success: true,
      message: "Регистрация прошла успешно. Теперь можно войти.",
    };
  }

  const currentUser: currentUserType =
    users.find((user) => user.email === email && user.password === password) ??
    null;

  if (!currentUser) {
    return {
      success: false,
      message: "Неверный email или пароль",
    };
  }

  return {
    success: true,
    message: `Добро пожаловать, ${currentUser.name}!`,
  };
}
