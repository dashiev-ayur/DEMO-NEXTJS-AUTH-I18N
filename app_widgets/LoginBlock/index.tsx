"use client";
import { FC } from "react";
import useUser from "@/models/User/store/useUser";
import Stack from "@/shared/ui/Stack";
import LoginForm from "@/features/login/ui/LoginForm";
import LogoutButton from "@/features/logout/ui/LogoutButton";
import { useTranslation } from "react-i18next";

const LoginBlock: FC = () => {
  const { user } = useUser();
  const { t } = useTranslation("main");
  return (
    <>
      <Stack>
        <h2>{t("widget.loginBlock.title")}</h2>
      </Stack>
      <Stack>
        {user ? (
          <Stack>
            <p>
              {t("Login")}: {user.login}
              <br />
              {t("Email")}: {user.email}
            </p>
            <LogoutButton />
          </Stack>
        ) : (
          <LoginForm />
        )}
      </Stack>
    </>
  );
};

export default LoginBlock;
