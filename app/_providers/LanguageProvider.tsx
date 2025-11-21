"use client";

import useLng from "@/models/Language/store/useLng";
import { FC, ReactNode, useEffect } from "react";
import i18n from "../../shared/locales";
import { I18nextProvider } from "react-i18next";

interface IProps {
  children: ReactNode;
}

const LanguageProvider: FC<IProps> = ({ children }) => {
  const { lng } = useLng();

  useEffect(() => {
    if (i18n.language !== lng) {
      i18n.changeLanguage(lng);
    }
  }, [lng]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};

export default LanguageProvider;