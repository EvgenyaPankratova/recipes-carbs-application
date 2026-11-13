"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { signup } from "@/actions/signup";
import CommonBlock from "@/components/largeBlocks/CommonBlock/CommonBlock";
import type {
  AuthFormProps,
  FormStateType,
  SubmitButtonProps,
} from "@/components/smallBlocks/PersonalForm/PersonalForm.types";
import { DoubleBorderContainer } from "@/components/ui/DoubleBorderContainer/DoubleBorderContainer";
import { InputField } from "@/components/ui/Input/InputField";
import Tabs from "@/components/ui/Tabs/Tabs";
import {
  type AuthFormValues,
  type AuthMode,
  authSchema,
} from "@/lib/schemas/auth";
import { CommonButton } from "../../ui/Button/CommonButton";

const initialState: FormStateType = {
  success: false,
  message: "",
};

const TAB_LABELS: Record<AuthMode, string> = {
  login: "Войти",
  register: "Регистрация",
};

const SubmitButton = ({ label, pending }: SubmitButtonProps) => (
  <CommonButton
    theme="default"
    type="submit"
    disabled={pending}
    className="mx-auto mt-auto"
  >
    {pending ? "Загрузка..." : label}
  </CommonButton>
);

const AuthForm = ({ mode }: AuthFormProps) => {
  const [actionState, formAction, isPending] = useActionState(
    signup,
    initialState,
  );

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    mode: "onTouched",
    defaultValues: {
      mode,
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Ошибки с сервера складываем в react-hook-form,
  // чтобы все сообщения показывались одинаково.
  useEffect(() => {
    if (!actionState.errors) return;

    for (const [field, messages] of Object.entries(actionState.errors)) {
      if (messages?.[0]) {
        setError(field as keyof AuthFormValues, {
          type: "server",
          message: messages[0],
        });
      }
    }
  }, [actionState, setError]);

  const getError = (field: keyof AuthFormValues) => errors[field]?.message;

  const onSubmit = (values: AuthFormValues) => {
    const formData = new FormData();

    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value));
      }
    }

    clearErrors();
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col flex-1 gap-y-8 w-full"
    >
      <input type="hidden" {...register("mode")} />

      <InputField
        label="Email"
        type="email"
        autoComplete="email"
        required
        error={getError("email")}
        {...register("email")}
      />

      <InputField
        label="Пароль"
        type="password"
        autoComplete={mode === "login" ? "current-password" : "new-password"}
        required
        error={getError("password")}
        {...register("password")}
      />

      {mode === "register" ? (
        <InputField
          label="Повторите пароль"
          type="password"
          autoComplete="new-password"
          required
          error={getError("confirmPassword")}
          {...register("confirmPassword")}
        />
      ) : null}

      <SubmitButton
        label={mode === "login" ? "Войти" : "Зарегистрироваться"}
        pending={isPending}
      />

      {actionState.message ? (
        <p
          aria-live="polite"
          className={`-mt-4 text-center ${
            actionState.success ? "text-green-700" : "text-red-700"
          }`}
        >
          {actionState.message}
        </p>
      ) : null}
    </form>
  );
};

const PersonalForm = () => {
  const [mode, setMode] = useState<AuthMode>("login");

  const checkoutOption = (label: string) => {
    const nextMode = (Object.keys(TAB_LABELS) as AuthMode[]).find(
      (key) => TAB_LABELS[key] === label,
    );

    if (nextMode) {
      setMode(nextMode);
    }
  };

  return (
    <CommonBlock mainTitle={"Личный кабинет"}>
      <DoubleBorderContainer className="mx-auto  w-full 2xl:w-[50%] ">
        <div className="bg-lightPink p-4 lg:p-8 flex flex-col gap-y-6 justify-center items-center ">
          <div className="flex flex-col lg:flex-row gap-10 text-[clamp(1rem,4vw,1.6rem)] mb-2">
            <Tabs
              items={[
                {
                  is_active: mode === "login",
                  id: TAB_LABELS.login,
                  label: TAB_LABELS.login,
                },
                {
                  is_active: mode === "register",
                  id: TAB_LABELS.register,
                  label: TAB_LABELS.register,
                },
              ]}
              checkoutOption={checkoutOption}
              activeTabLabel={TAB_LABELS[mode]}
            />
          </div>

          <div className="flex flex-col min-h-[20rem]">
            <div className="font-spectral text-[1.3rem] mb-6">
              {mode === "login"
                ? "Войдите, чтобы сохранять понравившиеся рецепты :)"
                : "Зарегистрируйтесь и сохраняйте рецепты :)"}
            </div>

            <AuthForm key={mode} mode={mode} />
          </div>
        </div>
      </DoubleBorderContainer>
    </CommonBlock>
  );
};

export default PersonalForm;
