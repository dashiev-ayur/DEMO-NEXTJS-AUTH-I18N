import useUser from "@/models/User/store/useUser";
import { FC, useCallback } from "react";
import Button from "@/shared/ui/Button";
import useLogout from "../hooks/useLogout";
import { useTranslation } from "react-i18next";

const LogoutButton: FC = () => {
  const { t } = useTranslation("main");
  
  const { signOut } = useUser();
  const logoutQuery = useLogout();
  
  const handleLogout = useCallback(() => {
    logoutQuery.mutateAsync().then(() => {
      signOut();
    });
  }, [signOut, logoutQuery]);

  return (
    <Button onClick={handleLogout}>{t("features.logoutButton.title")}</Button>
  );
};

export default LogoutButton;
