import { z } from "zod";

export const authSchema = z
  .object({
    mode: z.enum(["login", "register"]),
    email: z.email("Введите корректный email"),
    password: z.string().min(6, "Пароль должен содержать минимум 6 символов"),
    confirmPassword: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.mode !== "register") return;

    if (!data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Повторите пароль",
      });
      return;
    }

    if (data.confirmPassword !== data.password) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "Пароли не совпадают",
      });
    }
  });

export type AuthFormValues = z.infer<typeof authSchema>;
export type AuthMode = AuthFormValues["mode"];
