/* eslint-disable react/prop-types */
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useLanguage } from "../../context/LanguageContext";

const PIE_COLORS = ["#10b981", "#f59e0b", "#ef4444"];
const truncateName = (name) =>
  String(name).length > 11 ? `${String(name).slice(0, 10)}…` : String(name);

function ChartCard({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5">
      <h3 className="font-bold text-gray-800">{title}</h3>
      {description && (
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      )}
      <div className="mt-5 h-72" dir="ltr" style={{ direction: "ltr" }}>
        {children}
      </div>
    </section>
  );
}

function InventoryCharts({ quantityData, valueData, stockData }) {
  const { t, formatNumber } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      <ChartCard
        title={t("chart.quantity")}
        description={t("chart.quantityDescription")}
      >
        {quantityData.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={quantityData}
              layout="vertical"
              margin={{ left: 8, right: 16 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tickFormatter={formatNumber} />
              <YAxis
                type="category"
                dataKey="name"
                width={78}
                tickFormatter={truncateName}
                tick={{ fontSize: 11 }}
              />
              <Tooltip
                labelFormatter={(name) => name}
                formatter={(value) => [
                  formatNumber(value),
                  t("chart.stockLabel"),
                ]}
              />
              <Bar
                dataKey="quantity"
                fill="#3b82f6"
                radius={[0, 6, 6, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            {t("chart.empty")}
          </div>
        )}
      </ChartCard>

      <ChartCard
        title={t("chart.value")}
        description={t("chart.valueDescription")}
      >
        {valueData.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={valueData}
              layout="vertical"
              margin={{ left: 8, right: 16 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" tickFormatter={formatNumber} />
              <YAxis
                type="category"
                dataKey="name"
                width={78}
                tickFormatter={truncateName}
                tick={{ fontSize: 11 }}
              />
              <Tooltip
                labelFormatter={(name) => name}
                formatter={(value) => [
                  `${formatNumber(value)} ${t("common.currency")}`,
                  t("chart.valueLabel"),
                ]}
              />
              <Bar
                dataKey="value"
                fill="#8b5cf6"
                radius={[0, 6, 6, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            {t("chart.empty")}
          </div>
        )}
      </ChartCard>

      <ChartCard
        title={t("chart.stockDistribution")}
        description={t("chart.stockDistributionDescription")}
      >
        {stockData.some((item) => item.value > 0) ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={2}
                    isAnimationActive={false}
                  >
                    {stockData.map((item, index) => (
                      <Cell key={item.status} fill={PIE_COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [
                      formatNumber(value),
                      t("chart.productCount"),
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs">
              {stockData.map((item, index) => (
                <li
                  key={item.status}
                  className="flex items-center gap-2 text-gray-600"
                >
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[index] }}
                  />
                  <span>{item.name}</span>
                  <span className="font-semibold text-gray-800">
                    {formatNumber(item.value)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            {t("chart.empty")}
          </div>
        )}
      </ChartCard>

      <ChartCard
        title={t("chart.stockRatio")}
        description={t("chart.stockDistributionDescription")}
      >
        {stockData.some((item) => item.value > 0) ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis
                allowDecimals={false}
                tickFormatter={formatNumber}
                width={44}
              />
              <Tooltip
                formatter={(value) => [
                  formatNumber(value),
                  t("chart.productCount"),
                ]}
              />
              <Bar
                dataKey="value"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
              >
                {stockData.map((item, index) => (
                  <Cell key={item.status} fill={PIE_COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            {t("chart.empty")}
          </div>
        )}
      </ChartCard>
    </div>
  );
}

export default InventoryCharts;
