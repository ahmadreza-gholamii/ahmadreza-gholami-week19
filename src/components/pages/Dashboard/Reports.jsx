/* eslint-disable react/prop-types */
import { lazy, Suspense, useMemo, useState } from "react";
import {
  FiAlertTriangle,
  FiBarChart2,
  FiPackage,
  FiRefreshCw,
  FiXCircle,
} from "react-icons/fi";
import { useInventoryAnalytics } from "../../../hooks/queries/productQueries";
import {
  LOW_STOCK_THRESHOLD,
  STOCK_STATUS,
} from "../../../constants/inventory";
import { getStockStatus } from "../../../utils/stockStatus";
import getApiError from "../../../utils/getApiError";
import {
  buildQuantityChart,
  buildStockDistribution,
  buildValueChart,
  calculateInventoryMetrics,
  safeNumber,
} from "../../../utils/inventoryAnalytics";
import { useLanguage } from "../../../context/LanguageContext";
import ProductDetailsModal from "./ProductDetailsModal";
import ProductForm from "../../modules/ProductForm";
import StockAdjustmentModal from "../../modules/StockAdjustmentModal";

const InventoryCharts = lazy(() => import("../../modules/InventoryCharts"));
const EMPTY_PRODUCTS = [];

function InsightCard({ title, products, emptyText, getValue, onSelect }) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <h3 className="border-b border-gray-100 px-4 py-3 font-semibold text-gray-800">
        {title}
      </h3>
      {products.length ? (
        <ul className="divide-y divide-gray-100">
          {products.map((product) => (
            <li key={product.id}>
              <button
                type="button"
                onClick={() => onSelect(product.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start transition hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                <span className="min-w-0 truncate text-sm font-medium text-gray-700">
                  {product.name}
                </span>
                <span className="shrink-0 text-xs text-gray-500">
                  {getValue(product)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-4 py-4 text-sm text-gray-500">{emptyText}</p>
      )}
    </section>
  );
}

function Reports() {
  const { t, formatNumber, language } = useLanguage();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useInventoryAnalytics();
  const [detailsProductId, setDetailsProductId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [adjustingProduct, setAdjustingProduct] = useState(null);
  const products = data?.products ?? EMPTY_PRODUCTS;
  const metrics = useMemo(
    () => calculateInventoryMetrics(products, data?.totalProducts ?? 0),
    [products, data?.totalProducts],
  );

  const quantityData = useMemo(
    () => buildQuantityChart(products, t),
    [products, t],
  );
  const valueData = useMemo(() => buildValueChart(products, t), [products, t]);
  const stockData = useMemo(
    () => buildStockDistribution(metrics, t),
    [metrics, t],
  );
  const formatCurrency = (value) =>
    `${formatNumber(safeNumber(value))} ${t("common.currency")}`;

  const lowestQuantity = [...products]
    .filter((product) => safeNumber(product.quantity) > 0)
    .sort(
      (first, second) =>
        safeNumber(first.quantity) - safeNumber(second.quantity),
    )
    .slice(0, 5);
  const highestValue = [...products]
    .sort(
      (first, second) =>
        safeNumber(second.price) * safeNumber(second.quantity) -
        safeNumber(first.price) * safeNumber(first.quantity),
    )
    .slice(0, 5);
  const outOfStock = products
    .filter(
      (product) =>
        getStockStatus(product.quantity) === STOCK_STATUS.OUT_OF_STOCK,
    )
    .slice(0, 5);
  if (isLoading) {
    return (
      <div className="space-y-5" aria-label={t("reports.title")}>
        <div className="h-16 animate-pulse rounded-xl bg-gray-100" />
        <div className="grid gap-5 xl:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-80 animate-pulse rounded-xl bg-gray-100"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center rounded-xl border border-red-100 bg-white p-8 text-center">
        <FiXCircle size={38} className="text-red-400" />
        <p className="mt-4 font-semibold text-gray-800">
          {t("reports.loadError")}
        </p>
        <p className="mt-2 text-sm text-red-600">{getApiError(error)}</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm text-white"
        >
          {t("common.retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2">
            <FiBarChart2 className="text-blue-600" size={22} />
            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
              {t("reports.title")}
            </h2>
          </div>
          <p className="mt-2 text-sm text-gray-500">
            {t("reports.description")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          <FiRefreshCw className={isFetching ? "animate-spin" : ""} />
          {t("common.refresh")}
        </button>
      </header>

      {data?.isComplete === false && (
        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <FiAlertTriangle className="mt-0.5 shrink-0" />
          <p>
            {t("dashboard.partialNotice")}{" "}
            {t("dashboard.failedPages", {
              pages: data.failedPages.join(language === "fa" ? "، " : ", "),
            })}
          </p>
        </div>
      )}

      {products.length === 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
          <FiPackage className="text-gray-400" />
          {t("reports.empty")}
        </div>
      )}

      <Suspense
        fallback={
          <div className="grid gap-5 xl:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        }
      >
        <InventoryCharts
          quantityData={quantityData}
          valueData={valueData}
          stockData={stockData}
        />
      </Suspense>

      <section>
        <h3 className="mb-4 text-lg font-bold text-gray-800">
          {t("reports.insights")}
        </h3>
        <div className="grid gap-4 xl:grid-cols-2">
          <InsightCard
            title={t("dashboard.lowestQuantity")}
            products={lowestQuantity}
            emptyText={t("dashboard.noLowStock")}
            onSelect={setDetailsProductId}
            getValue={(product) =>
              t("dashboard.quantityLabel", {
                quantity: safeNumber(product.quantity),
              })
            }
          />
          <InsightCard
            title={t("dashboard.highestValue")}
            products={highestValue}
            emptyText={t("dashboard.noValueData")}
            onSelect={setDetailsProductId}
            getValue={(product) =>
              formatCurrency(
                safeNumber(product.price) * safeNumber(product.quantity),
              )
            }
          />
          <InsightCard
            title={t("dashboard.outOfStockList")}
            products={outOfStock}
            emptyText={t("dashboard.noOutOfStock")}
            onSelect={setDetailsProductId}
            getValue={() => t("dashboard.zeroStock")}
          />
        </div>
        <p className="mt-4 text-xs text-gray-500">
          {t("reports.lowStockThreshold", {
            threshold: formatNumber(LOW_STOCK_THRESHOLD),
          })}
        </p>
      </section>

      {detailsProductId && (
        <ProductDetailsModal
          productId={detailsProductId}
          onClose={() => setDetailsProductId(null)}
          onEdit={(product) => {
            setDetailsProductId(null);
            setEditingProduct(product);
          }}
          onAdjust={(product) => {
            setDetailsProductId(null);
            setAdjustingProduct(product);
          }}
        />
      )}
      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
        />
      )}
      {adjustingProduct && (
        <StockAdjustmentModal
          product={adjustingProduct}
          onClose={() => setAdjustingProduct(null)}
        />
      )}
    </div>
  );
}

export default Reports;
