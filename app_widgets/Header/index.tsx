"use client";
import Image from "next/image";
import { FC, useMemo } from "react";
import Menu, { IMenuItem } from "./Menu";
import Lng from "@/features/changeLanguage/ui/Lng";
import { useTranslation } from "react-i18next";
import useUser from "@/models/User/store/useUser";
import { usePathname } from "next/navigation";

const Header: FC = () => {
  const { t } = useTranslation("main");
  const { user } = useUser();

  const currentPage = usePathname();

  const lngRu = useMemo(() => <Lng to="ru" />, []);
  const lngEn = useMemo(() => <Lng to="en" />, []);

  const menuItems = useMemo(() => {
    const list: IMenuItem[] = [
      {
        id: "home",
        href: "/",
        render: t("header.menu.home"),
        isActive: currentPage === "/",
      },
      {
        id: "about",
        href: "/about",
        render: t("header.menu.about"),
        isActive: currentPage === "/about",
      },
      {
        id: "lk",
        href: "/lk",
        render: user ? t("header.menu.logout") : t("header.menu.login"),
        isActive: currentPage === "/lk",
      },
      {
        id: "ru",
        render: lngRu,
      },
      {
        id: "en",
        render: lngEn,
      },
    ];
    if (user) {
      list.push({
        id: "email",
        href: "mailto:" + user.email,
        render: user.email,
      });
    }
    return list;
  }, [t, lngRu, lngEn, user]);

  return (
    <header className="w-full h-auto bg-white sm:h-40 flex flex-col">
      <div
        className="
        flex flex-1 flex-col items-center justify-center gap-4 p-4
        sm:flex-row sm:items-center sm:justify-center
      "
      >
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <h1 className="text-2xl text-black text-center sm:text-left">
          {t("header.title")}
        </h1>
      </div>
      <Menu items={menuItems} />
    </header>
  );
};

export default Header;
