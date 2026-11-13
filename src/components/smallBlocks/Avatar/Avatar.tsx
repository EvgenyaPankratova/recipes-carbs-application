"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CommonButton } from "@/components/ui/Button/CommonButton";
import { DoubleBorderContainer } from "@/components/ui/DoubleBorderContainer/DoubleBorderContainer";
import { ModalWindow } from "@/components/ui/ModalWindow/ModalWindow";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import User from "@/svg/user.svg";

export const Avatar = ({ email }: { email: string }) => {
  const [avatar, setAvatar] = useLocalStorage<string | null>(
    "userAvatar",
    null,
  );
  const [preview, setPreview] = useState<string | null>(null);

  const [iModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (avatar) setPreview(avatar);
  }, [avatar]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 500 * 1024) {
      alert("Максимум 500KB");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPreview(base64);
      setAvatar(base64);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col justify-center items-center bg-white  rounded-4xl border-2 border-black/20 p-14">
      {preview ? (
        <div className="relative w-full h-[300px] xl:w-[300px] rounded-4xl">
          <Image
            src={preview}
            fill
            alt="avatar"
            className="object-cover"
          ></Image>
        </div>
      ) : (
        <div className="h-[220px] w-[220px] xl:h-[300px] xl:w-[300px] ">
          <User className="w-full h-full p-14" />
        </div>
      )}

      <div className="text-center text-4xl">{email}</div>

      <div className="flex justify-around items-centerw-full">
        <CommonButton className="!max-w-[70%]" theme="default">
          <div className="relative flex items-center  !cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute opacity-0 w-full "
              multiple={false}
            />
            <p className="w-full text-[clamp(1rem,2.5vw,1.2rem)] text-center">
              {!avatar ? "Выбрать фото" : "Заменить фото"}
            </p>
          </div>
        </CommonButton>

        {avatar && (
          <CommonButton onClick={() => setIsModalOpen((prev) => !prev)}>
            Удалить
          </CommonButton>
        )}
        {iModalOpen && (
          <ModalWindow
            title="Точно удалить?"
            onClose={() => setIsModalOpen(false)}
          >
            <div className="flex gap-8">
              <CommonButton
                onClick={() => {
                  setAvatar(null);
                  setIsModalOpen(false);
                }}
              >
                Да
              </CommonButton>
              <CommonButton onClick={() => setIsModalOpen(false)}>
                Нет
              </CommonButton>
            </div>
          </ModalWindow>
        )}
      </div>
    </div>
  );
};
