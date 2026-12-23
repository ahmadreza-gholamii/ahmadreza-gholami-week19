import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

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
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;
  return (
    <div className="space-y-2">
      <label
        htmlFor={props.id}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      <div
        className={`flex items-center rounded-xl border bg-white transition-all duration-200 focus-within:ring-4 ${error ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-100" : "border-slate-200 focus-within:border-blue-500 focus-within:ring-blue-100"}`}
      >
        <input
          {...registration}
          {...props}
          type={inputType}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="px-4 text-slate-400 transition hover:text-blue-600"
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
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
