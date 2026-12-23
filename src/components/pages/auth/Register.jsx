import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate } from "react-router-dom";
import { registerSchema } from "../../../validations/authSchema";
import AuthLayout from "../../layouts/AuthLayout";
import AuthInput from "../../modules/AuthInput";
import authService from "../../../services/authServices";
import getApiError from "../../../utils/getApiError";
import { toast } from "react-hot-toast";

function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });
  const onSubmit = async ({ username, password }) => {
    try {
      setIsLoading(true);
      await authService.register({ username, password });
      toast.success("ثبت‌نام با موفقیت انجام شد.");
      navigate("/login");
    } catch (error) {
      toast.error(getApiError(error));
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthLayout
      title="ایجاد حساب کاربری"
      description="برای دسترسی به پنل مدیریت، حساب خود را بسازید."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          label="نام کاربری"
          type="text"
          placeholder="نام کاربری خود را وارد کنید"
          registration={register("username")}
          error={errors.username?.message}
        />
        <AuthInput
          label="رمز عبور"
          type="password"
          placeholder="رمز عبور خود را وارد کنید"
          registration={register("password")}
          error={errors.password?.message}
        />
        <AuthInput
          label="تکرار رمز عبور"
          type="password"
          placeholder="رمز عبور را مجدداً وارد کنید"
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "در حال ثبت‌نام..." : "ثبت‌نام"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">
        قبلاً حساب ساخته‌اید؟
        <Link to="/login" className="mr-1 font-semibold text-blue-600">
          ورود
        </Link>
      </p>
    </AuthLayout>
  );
}
export default Register;