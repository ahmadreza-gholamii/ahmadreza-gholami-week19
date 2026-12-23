import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../../../validations/authSchema";
import { useAuth } from "../../../context/AuthContext";
import AuthLayout from "../../layouts/AuthLayout";
import AuthInput from "../../modules/AuthInput";
import authService from "../../../services/authServices";
import getApiError from "../../../utils/getApiError";
import { toast } from "react-hot-toast";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });
  const onSubmit = async (credentials) => {
    try {
      setIsLoading(true);
      const { token } = await authService.login(credentials);
      login(token);
      toast.success("با موفقیت وارد حساب شدید.");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(getApiError(error));
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthLayout
      title="ورود به حساب کاربری"
      description="برای ورود به پنل مدیریت، اطلاعات خود را وارد کنید."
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
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "در حال ورود..." : "ورود"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">
        حساب کاربری ندارید؟
        <Link to="/register" className="mr-1 font-semibold text-blue-600">
          ثبت‌نام
        </Link>
      </p>
    </AuthLayout>
  );
}
export default Login;