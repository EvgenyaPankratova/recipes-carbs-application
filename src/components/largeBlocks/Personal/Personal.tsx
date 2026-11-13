"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import CommonBlock from "@/components/largeBlocks/CommonBlock/CommonBlock";
import { Avatar } from "@/components/smallBlocks/Avatar/Avatar";
import { InputField } from "@/components/ui/Input/InputField";
import { type ProfileFormValues, profileSchema } from "@/lib/schemas/profile";
import { CommonButton } from "../../ui/Button/CommonButton";

const Personal = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const email = watch("email");

  const onSubmit = (data: ProfileFormValues) => {
    console.log("Сохраненные данные:", data);
    alert(`Привет, ${data.email}! Данные отправлены в консоль.`);
  };

  return (
    <CommonBlock mainTitle={`Настройки профиля ${email}`} hasBreadCrumbs={false}>
      <div className="flex flex-col gap-12">
        <div className="grid grid-rows-2 gap-12 xl:gap-0 xl:grid-rows-1 grid-cols-1 xl:grid-cols-[1fr_0.2fr_0.5fr] justify-between w-full">
          <div className="flex flex-col gap-10  w-full bg-white rounded-4xl border-2 border-black/20 p-14">
            <div className="self-center">Изменить данные профиля</div>

            <div className="flex justify-between">
              <form
                className="flex flex-col items-end  gap-10 "
                onSubmit={handleSubmit(onSubmit)}
                noValidate
              >
                <InputField
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="lalala@email.ru"
                  required
                  error={errors.email?.message}
                  {...register("email")}
                />
                <InputField
                  label="Пароль"
                  type="password"
                  autoComplete="current-password"
                  placeholder="пароль"
                  required
                  error={errors.password?.message}
                  {...register("password")}
                />
                <CommonButton
                  theme="default"
                  className="self-center"
                  type={"submit"}
                >
                  Сохранить
                </CommonButton>
              </form>

              <div>Вы ещё не добавили свои рецепты</div>
            </div>
          </div>

          <div className="relative w-full h-[100px] lg:h-[330px] max-w-[330px] rotate-90 lg:rotate-0">
            <Image
              src={"/img/strelka.png"}
              fill
              alt="avatar"
              className="object-contain"
            ></Image>
          </div>

          <Avatar email={email} />
        </div>

        <CommonButton theme="default" className="self-center">
          Добавить свой рецепт
        </CommonButton>
      </div>
    </CommonBlock>
  );
};

export default Personal;
