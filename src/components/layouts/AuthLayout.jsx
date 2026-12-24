import logo from "../../assets/icons/Union.svg";
import { useLanguage } from "../../context/LanguageContext";
/* eslint-disable react/prop-types */

function AuthLayout({ children, title, description }) {
  const { t } = useLanguage();
  return (
    <main
      className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-8 sm:py-12"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="relative z-10 w-full max-w-[440px]">
        <div className="mb-7 text-center">
          <p className="text-sm font-bold tracking-wide app-text">
            {t("auth.brand")}
          </p>
        </div>
        <section className="rounded-[26px] border p-7 app-surface sm:p-9">
          <div className="mb-7 text-center">
            <img
              src={logo}
              alt="Warehouse Admin logo"
              className="mx-auto mb-4 h-[68px] w-16"
            />
            <h1 className="text-xl font-bold app-text sm:text-2xl">{title}</h1>
            {description && (
              <p className="mx-auto mt-2 max-w-xs text-sm leading-6 app-muted-text">
                {description}
              </p>
            )}
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
export default AuthLayout;
