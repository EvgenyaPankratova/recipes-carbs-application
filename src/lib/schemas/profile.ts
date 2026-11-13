import { z } from "zod";

export const profileSchema = z.object({
  email: z.email("Введите корректный email"),
  password: z.string().min(6, "Пароль должен содержать минимум 6 символов"),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
