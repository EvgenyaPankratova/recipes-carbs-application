import Link from "next/link";
import Heart from "@/svg/heart.svg";
import Home from "@/svg/home.svg";
import Search from "@/svg/search.svg";
import User from "@/svg/user.svg";

export const Footer = () => {
  const ICONS = {
    User: <User />,
    Heart: <Heart />,
    Search: <Search />,
    Home: <Home />,
  } as const;

  const NAV_ICONS = [
    {
      id: "Главная",
      href: "/",
      label: "Главная",
      icon: "Home",
    },
    {
      id: "Поиск",
      href: "/search",
      label: "Поиск",
      icon: "Search",
    },
    {
      id: "кабинет",
      href: "/account",
      label: "Личный кабинет",
      icon: "User",
    },
    {
      id: "Избранное",
      href: "/favorites",
      label: "Избранное",
      icon: "Heart",
    },
  ] as const;

  return (
    <footer className="fixed print:hidden z-[3] bottom-0 inset-x-0 md:hidden w-full bg-beige py-2 px-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.2)]">
      <div className="flex justify-around items-center gap-6">
        {NAV_ICONS.map((navIcon) => {
          return (
            <Link
              key={navIcon.href}
              href={navIcon.href}
              className={"bg-orange rounded-4xl p-3 "}
            >
              <div className="*:w-6 *:h-6">{ICONS[navIcon.icon]}</div>
            </Link>
          );
        })}
      </div>
    </footer>
  );
};
