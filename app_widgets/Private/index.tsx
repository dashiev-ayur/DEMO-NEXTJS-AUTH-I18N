"use client";
import useUser from "@/models/User/store/useUser";
import { FC } from "react";
import { useTranslation } from "react-i18next";

interface IProps {
  children: React.ReactNode;
}

const Private: FC<IProps> = ({ children }) => {
  const { user } = useUser();
  const { t } = useTranslation('main');
  if(!user) {
    return <div className="text-red-500 p-4">{t('widget.private.title')}</div>;
  }
  return children;
};

export default Private;