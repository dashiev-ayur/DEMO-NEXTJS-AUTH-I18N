"use client";
import { FC, useMemo } from "react";
import useLogin from "../hooks/useLogin";
import { SubmitHandler, useForm } from "react-hook-form";
import Button from "@/shared/ui/Button";
import Input from "@/shared/ui/Input";
import Stack from "@/shared/ui/Stack";
import useUser from "@/models/User/store/useUser";
import { useTranslation } from "react-i18next";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputError from "@/shared/ui/InputError";
import { getValSchema } from "../validate/getValSchema";
import useLng from "@/models/Language/store/useLng";

const valSchema = getValSchema();
type IForm = z.infer<typeof valSchema>;


const LoginForm: FC = () => {
  const { t } = useTranslation("main");

  const { signIn } = useUser();
  const loginQuery = useLogin();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<IForm>({
    resolver: zodResolver(valSchema),
  });

  const onSubmit: SubmitHandler<IForm> = async (data) => {
    const authData = await loginQuery.mutateAsync(data);
    if (authData.accessToken && authData.user) {
      signIn(authData);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack>
        <p>
          {t("features.loginForm.description")}
          <br />
          {t("features.loginForm.demoLogin")}
        </p>

        <Input
          type="text"
          placeholder={t("features.loginForm.loginPlaceholder")}
          {...register("login")}
        />
        {errors.login && <InputError>{t(`features.loginForm.loginError`)}</InputError>}

        <Input
          type="password"
          placeholder={t("features.loginForm.passwordPlaceholder")}
          {...register("password")}
        />
        {errors.password && <InputError>{t(`features.loginForm.passwordError`)}</InputError>}

        <Button type="submit">{t("features.loginForm.title")}</Button>
      </Stack>
    </form>
  );
};

export default LoginForm;
