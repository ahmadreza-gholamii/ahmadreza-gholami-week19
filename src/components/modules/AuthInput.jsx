import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

/* eslint-disable react/prop-types */
function AuthInput({
  label,
  type = "text",
  placeholder,
  registration,
  error,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();
  const inputId = props.id ?? registration?.name;
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;
  return (
    <div className="space-y-2">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      <div
        className={`flex items-center rounded-xl border transition focus-within:ring-2 ${error ? "border-red-300 bg-red-50/40 focus-within:border-red-400 focus-within:ring-red-100" : "border-transparent bg-[var(--color-surface-muted)] focus-within:border-blue-300 focus-within:bg-[var(--color-surface)] focus-within:ring-blue-100"}`}
      >
        <input
          {...registration}
          {...props}
          id={inputId}
          type={inputType}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm app-text outline-none placeholder:text-[var(--color-text-muted)]"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="px-4 text-slate-400 transition hover:text-blue-600"
            aria-label={
              showPassword ? t("auth.hidePassword") : t("auth.showPassword")
            }
          >
            {showPassword ? <FiEyeOff size={19} /> : <FiEye size={19} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}
export default AuthInput;
