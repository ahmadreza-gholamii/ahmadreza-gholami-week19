import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiUserPlus } from "react-icons/fi";
import AuthLayout from "../../layouts/AuthLayout";
import AuthInput from "../../modules/AuthInput";
import { registerSchema } from "../../../validations/authSchema";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onTouched",
  });
  const onSubmit = async (data) => {
    const { confirmPassword, ...accountData } = data;
    console.log("Register form data:", accountData);
  };
  return (
    <AuthLayout
      title="ایجاد حساب کاربری"
      description="برای شروع مدیریت محصولات و موجودی انبار حساب خود را بسازید."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          id="username"
          label="نام کاربری"
          placeholder="یک نام کاربری انتخاب کنید"
          registration={register("username")}
          error={errors.username?.message}
        />
        <AuthInput
          id="password"
          label="رمز عبور"
          type="password"
          placeholder="حداقل ۸ کاراکتر"
          registration={register("password")}
          error={errors.password?.message}
        />
        <AuthInput
          id="confirmPassword"
          label="تکرار رمز عبور"
          type="password"
          placeholder="رمز عبور خود را مجدداً وارد کنید"
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiUserPlus size={19} />
          {isSubmitting ? "در حال ثبت‌نام..." : "ایجاد حساب کاربری"}
        </button>
      </form>
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs text-slate-400">قبلاً ثبت‌نام کرده‌اید؟</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      <Link
        to="/login"
        className="flex items-center justify-center gap-2 rounded-xl border border-blue-100 bg-blue-50 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100"
      >
        ورود به حساب کاربری
        <FiArrowLeft size={17} />
      </Link>
    </AuthLayout>
  );
}
export default Register;
