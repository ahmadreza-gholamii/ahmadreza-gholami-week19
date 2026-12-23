import * as yup from "yup";

export const loginSchema = yup.object({
  username: yup.string().trim().required("نام کاربری الزامی است"),
  password: yup.string().required("رمز عبور الزامی است"),
});
export const registerSchema = yup.object({
  username: yup
    .string()
    .trim()
    .required("نام کاربری الزامی است")
    .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد"),
  password: yup
    .string()
    .required("رمز عبور الزامی است")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
  confirmPassword: yup
    .string()
    .required("تکرار رمز عبور الزامی است")
    .oneOf([yup.ref("password")], "رمزهای عبور مطابقت ندارند"),
});
