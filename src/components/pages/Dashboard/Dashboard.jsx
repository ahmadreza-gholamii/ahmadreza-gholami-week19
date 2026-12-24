import {
  FiPackage,
  FiLayers,
  FiAlertTriangle,
  FiDollarSign,
  FiArrowUpLeft,
} from "react-icons/fi";
const statistics = [
  {
    title: "تعداد محصولات",
    value: "—",
    description: "مجموع محصولات ثبت‌شده",
    icon: FiPackage,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "موجودی انبار",
    value: "—",
    description: "مجموع واحدهای موجود",
    icon: FiLayers,
    iconStyle: "bg-violet-50 text-violet-600",
  },
  {
    title: "موجودی کم",
    value: "—",
    description: "محصولات نیازمند بررسی",
    icon: FiAlertTriangle,
    iconStyle: "bg-amber-50 text-amber-600",
  },
  {
    title: "ارزش موجودی",
    value: "—",
    description: "ارزش تقریبی کل انبار",
    icon: FiDollarSign,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
];
function Dashboard() {
  return (
    <div className="space-y-8">
      <section>
        <div>
          <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
            نمای کلی انبار
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            خلاصه‌ای از وضعیت محصولات و موجودی انبار شما
          </p>
        </div>
      </section>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h3 className="mt-4 text-2xl font-bold text-gray-800">
                    {item.value}
                  </h3>
                </div>
                <div
                  className={`flex size-12 items-center justify-center rounded-xl ${item.iconStyle}`}
                >
                  <Icon size={23} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-400">{item.description}</p>
            </div>
          );
        })}
      </section>
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h3 className="font-bold text-gray-800">آخرین محصولات</h3>
            <p className="mt-1 text-xs text-gray-400">
              آخرین محصولات ثبت‌شده در سیستم
            </p>
          </div>
          <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
            محصولات
          </span>
        </div>
        <div className="flex min-h-52 flex-col items-center justify-center p-6 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
            <FiPackage size={27} />
          </div>
          <p className="mt-4 text-sm font-semibold text-gray-700">
            هنوز اطلاعاتی برای نمایش وجود ندارد
          </p>
          <p className="mt-2 text-xs text-gray-400">
            پس از اتصال بخش مدیریت محصولات، اطلاعات این قسمت نمایش داده می‌شود.
          </p>
        </div>
      </section>
    </div>
  );
}
export default Dashboard;
