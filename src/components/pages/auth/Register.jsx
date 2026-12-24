import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate } from "react-router-dom";
import { getRegisterSchema } from "../../../validations/authSchema";
import AuthLayout from "../../layouts/AuthLayout";
import AuthInput from "../../modules/AuthInput";
import { showApiErrorToast } from "../../../utils/getApiError";
import { toast } from "react-hot-toast";
import { useRegisterMutation } from "../../../hooks/queries/authQueries";
import { useLanguage } from "../../../context/LanguageContext";
import Button from "../../ui/Button";

function Register() {
  const navigate = useNavigate();
  const registerMutation = useRegisterMutation();
  const { t } = useLanguage();
  const schema = useMemo(() => getRegisterSchema(t), [t]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const onSubmit = async ({ username, password }) => {
    try {
      await registerMutation.mutateAsync({ username, password });
      toast.success(t("auth.registerSuccess"));
      navigate("/login");
    } catch (error) {
      showApiErrorToast(error);
    }
  };
  return (
    <AuthLayout
      title={t("auth.registerTitle")}
      description={t("auth.registerDescription")}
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
        <AuthInput
          label={t("auth.confirmPassword")}
          type="password"
          placeholder={t("auth.confirmPasswordPlaceholder")}
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
        <Button
          type="submit"
          disabled={registerMutation.isPending}
          size="lg"
          className="w-full"
        >
          {registerMutation.isPending
            ? t("auth.creatingAccount")
            : t("auth.createAccount")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-500">
        {t("auth.haveAccount")}
        <Link to="/login" className="mr-1 font-semibold text-blue-600">
          {t("auth.login")}
        </Link>
      </p>
    </AuthLayout>
  );
}
export default Register;
