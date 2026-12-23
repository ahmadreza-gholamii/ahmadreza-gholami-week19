import { FiPackage } from "react-icons/fi";
/* eslint-disable react/prop-types */

function AuthLayout({ children, title, description }) {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10"
    >
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-100/70 blur-3xl" />
      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
            <FiPackage size={28} />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-800">
            {title}
          </h1>
        </div>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-8">
          {children}
        </section>
      </div>
    </main>
  );
}
export default AuthLayout;
