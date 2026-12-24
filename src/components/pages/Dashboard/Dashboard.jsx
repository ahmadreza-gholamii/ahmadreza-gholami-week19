import { Link } from "react-router-dom";
import {
  FiAlertTriangle,
  FiDollarSign,
  FiLayers,
  FiPackage,
  FiXCircle,
} from "react-icons/fi";
import { useInventoryAnalytics } from "../../../hooks/queries/productQueries";
import {
  LOW_STOCK_THRESHOLD,
  STOCK_STATUS,
} from "../../../constants/inventory";
import getApiError from "../../../utils/getApiError";
import {
  calculateInventoryMetrics,
  safeNumber,
} from "../../../utils/inventoryAnalytics";
import { getStockStatus } from "../../../utils/stockStatus";
import { useLanguage } from "../../../context/LanguageContext";
import { useState } from "react";
import ProductDetailsModal from "./ProductDetailsModal";
import ProductForm from "../../modules/ProductForm";
import StockAdjustmentModal from "../../modules/StockAdjustmentModal";

/* eslint-disable react/prop-types */
function DashboardProductList({
  title,
  products,
  emptyText,
  getValue,
  onSelect,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4">
      <h3 className="font-semibold text-gray-800">{title}</h3>
      {products.length ? (
        <ul className="mt-3 divide-y divide-gray-100">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <button
                type="button"
                onClick={() => onSelect(product.id)}
                className="min-w-0 truncate text-start text-sm font-medium text-blue-700 hover:underline"
              >
                {product.name}
              </button>
              <span className="shrink-0 text-xs text-gray-500">
                {getValue(product)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-gray-500">{emptyText}</p>
      )}
    </section>
  );
}

function Dashboard() {
  const [detailsProductId, setDetailsProductId] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [adjustingProduct, setAdjustingProduct] = useState(null);
  const { t, formatNumber, language } = useLanguage();
  const { data, isLoading, isError, error, refetch, isFetching } =
    useInventoryAnalytics();
  const products = data?.products ?? [];
  const analytics = calculateInventoryMetrics(
    products,
    data?.totalProducts ?? 0,
  );
  const lowestQuantity = [...products]
    .filter((product) => safeNumber(product.quantity) > 0)
    .sort(
      (first, second) =>
        safeNumber(first.quantity) - safeNumber(second.quantity),
    )
    .slice(0, 3);
  const highestValue = [...products]
    .sort(
      (first, second) =>
        safeNumber(second.price) * safeNumber(second.quantity) -
        safeNumber(first.price) * safeNumber(first.quantity),
    )
    .slice(0, 3);
  const outOfStock = products
    .filter(
      (product) =>
        getStockStatus(product.quantity) === STOCK_STATUS.OUT_OF_STOCK,
    )
    .slice(0, 3);
  const formatCurrency = (value) =>
    `${formatNumber(safeNumber(value))} ${t("common.currency")}`;

  if (isLoading) {
    return (
      <div className="space-y-6" aria-label={t("dashboard.title")}>
        <div className="h-16 animate-pulse rounded-xl bg-gray-100" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-xl bg-gray-100"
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
          {t("dashboard.loadError")}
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

  const metricsComplete = data?.isComplete !== false;
  const kpis = [
    {
      title: t("dashboard.productsCount"),
      value: formatNumber(analytics.totalProducts),
      description: t("dashboard.productsCountDescription"),
      icon: FiPackage,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: t("dashboard.inventoryQuantity"),
      value: formatNumber(analytics.totalQuantity),
      description: t("dashboard.inventoryQuantityDescription"),
      icon: FiLayers,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: t("dashboard.inventoryValue"),
      value: formatCurrency(analytics.totalValue),
      description: t("dashboard.inventoryValueDescription"),
      icon: FiDollarSign,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: t("dashboard.lowStock"),
      value: formatNumber(analytics.lowStock),
      description: t("dashboard.lowStockDescription", {
        threshold: LOW_STOCK_THRESHOLD,
      }),
      icon: FiAlertTriangle,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: t("dashboard.outOfStock"),
      value: formatNumber(analytics.outOfStock),
      description: t("dashboard.outOfStockDescription"),
      icon: FiXCircle,
      iconStyle: "bg-red-50 text-red-600",
    },
  ];

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
            {t("dashboard.title")}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {t("dashboard.subtitle")}
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="self-start rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          {t("common.refresh")}
        </button>
      </section>

      {!metricsComplete && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {t("dashboard.partialNotice")}{" "}
          {t("dashboard.failedPages", {
            pages: data.failedPages.join(language === "fa" ? "، " : ", "),
          })}
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h3 className="mt-4 break-words text-xl font-bold text-gray-800">
                    {item.value}
                  </h3>
                </div>
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}
                >
                  <Icon size={21} />
                </div>
              </div>
              <p className="mt-4 text-xs text-gray-400">{item.description}</p>
            </article>
          );
        })}
      </section>

      {products.length === 0 && (
        <section className="rounded-xl border border-gray-200 bg-white p-6 text-center">
          <FiPackage size={36} className="mx-auto text-gray-300" />
          <h3 className="mt-3 font-bold text-gray-800">
            {t("dashboard.emptyTitle")}
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            {t("dashboard.emptyDescription")}
          </p>
        </section>
      )}

      {products.length > 0 && (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <DashboardProductList
            title={t("dashboard.lowestQuantity")}
            products={lowestQuantity}
            emptyText={t("dashboard.noLowStock")}
            onSelect={setDetailsProductId}
            getValue={(product) =>
              t("dashboard.quantityLabel", {
                quantity: formatNumber(safeNumber(product.quantity)),
              })
            }
          />
          <DashboardProductList
            title={t("dashboard.highestValue")}
            products={highestValue}
            emptyText={t("dashboard.noValueData")}
            onSelect={setDetailsProductId}
            getValue={(product) =>
              t("dashboard.valueLabel", {
                value: formatCurrency(
                  safeNumber(product.price) * safeNumber(product.quantity),
                ),
              })
            }
          />
          <DashboardProductList
            title={t("dashboard.outOfStockList")}
            products={outOfStock}
            emptyText={t("dashboard.noOutOfStock")}
            onSelect={setDetailsProductId}
            getValue={() => t("dashboard.zeroStock")}
          />
        </section>
      )}

      <section className="flex flex-col justify-between gap-4 rounded-xl border border-blue-100 bg-blue-50 p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-bold text-gray-800">{t("reports.title")}</h3>
          <p className="mt-1 text-sm text-gray-600">
            {t("reports.description")}
          </p>
        </div>
        <Link
          to="/dashboard/reports"
          className="shrink-0 rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-medium text-white hover:bg-blue-700"
        >
          {t("reports.open")}
        </Link>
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

export default Dashboard;
