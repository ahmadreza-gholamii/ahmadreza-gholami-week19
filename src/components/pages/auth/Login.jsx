import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { getLoginSchema } from "../../../validations/authSchema";
import { useAuth } from "../../../context/AuthContext";
import AuthLayout from "../../layouts/AuthLayout";
import AuthInput from "../../modules/AuthInput";
import { showApiErrorToast } from "../../../utils/getApiError";
import { toast } from "react-hot-toast";
import { useLoginMutation } from "../../../hooks/queries/authQueries";
import { useLanguage } from "../../../context/LanguageContext";
import Button from "../../ui/Button";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const loginMutation = useLoginMutation();
  const { t } = useLanguage();
  const schema = useMemo(() => getLoginSchema(t), [t]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = async (credentials) => {
    try {
      const { token } = await loginMutation.mutateAsync(credentials);
      login(token);
      toast.success(t("auth.loginSuccess"));
      const intendedPath = location.state?.from?.pathname;
      navigate(intendedPath || "/dashboard", { replace: true });
    } catch (error) {
      showApiErrorToast(error);
    }
  };
  return (
    <AuthLayout
      title={t("auth.loginTitle")}
      description={t("auth.loginDescription")}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          label={t("auth.username")}
          type="text"
          placeholder={t("auth.usernamePlaceholder")}
          registration={register("username")}
          error={errors.username?.message}
        />
        <AuthInput
          label={t("auth.password")}
          type="password"
          placeholder={t("auth.passwordPlaceholder")}
          registration={register("password")}
          error={errors.password?.message}
        />
        <Button
          type="submit"
          disabled={loginMutation.isPending}
          size="lg"
          className="w-full"
        >
          {loginMutation.isPending ? t("auth.signingIn") : t("auth.signIn")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">
        {t("auth.noAccount")}
        <Link to="/register" className="mr-1 font-semibold text-blue-600">
          {t("auth.register")}
        </Link>
      </p>
    </AuthLayout>
  );
}
export default Login;
