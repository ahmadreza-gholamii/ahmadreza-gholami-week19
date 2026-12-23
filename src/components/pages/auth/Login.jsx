import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiArrowLeft, FiLogIn } from "react-icons/fi";
import AuthLayout from "../../layouts/AuthLayout";
import AuthInput from "../../modules/AuthInput";
import { loginSchema } from "../../../validations/authSchema";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onTouched",
  });
  const onSubmit = async (data) => {
    console.log("Login form data:", data);
  };
  return (
    <AuthLayout
      title="خوش آمدید!"
      description="برای ورود به حساب کاربری خود اطلاعات زیر را وارد کنید."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          id="username"
          label="نام کاربری"
          placeholder="نام کاربری خود را وارد کنید"
          registration={register("username")}
          error={errors.username?.message}
        />
        <AuthInput
          id="password"
          label="رمز عبور"
          type="password"
          placeholder="رمز عبور خود را وارد کنید"
          registration={register("password")}
          error={errors.password?.message}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiLogIn size={19} />
          {isSubmitting ? "در حال بررسی..." : "ورود به حساب کاربری"}
        </button>
      </form>
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-400">حساب کاربری ندارید؟</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      <Link
        to="/register"
        className="flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
      >
        ساخت حساب کاربری
        <FiArrowLeft size={17} />
      </Link>
    </AuthLayout>
  );
}
export default Login;
