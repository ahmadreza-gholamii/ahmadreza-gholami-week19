import * as yup from "yup";

export const getLoginSchema = (t) =>
  yup.object({
    username: yup.string().trim().required(t("validation.usernameRequired")),
    password: yup.string().required(t("validation.passwordRequired")),
  });

export const getRegisterSchema = (t) =>
  yup.object({
    username: yup
      .string()
      .trim()
      .required(t("validation.usernameRequired"))
      .min(3, t("validation.usernameMin", { min: 3 })),
    password: yup
      .string()
      .required(t("validation.passwordRequired"))
      .min(8, t("validation.passwordMin", { min: 8 })),
    confirmPassword: yup
      .string()
      .required(t("validation.confirmPasswordRequired"))
      .oneOf([yup.ref("password")], t("validation.passwordMismatch")),
  });
