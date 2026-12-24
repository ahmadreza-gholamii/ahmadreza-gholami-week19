/* eslint-disable react/prop-types */
import { useEffect } from "react";
import {
  FiX,
  FiPackage,
  FiDollarSign,
  FiLayers,
  FiEdit2,
  FiSliders,
} from "react-icons/fi";
import { useProduct } from "../../../hooks/queries/productQueries";
import { useLanguage } from "../../../context/LanguageContext";
import getApiError from "../../../utils/getApiError";
import StockStatusBadge from "../../modules/StockStatusBadge";

function ProductDetailsModal({ productId, onClose, onEdit, onAdjust }) {
  const { t, formatNumber } = useLanguage();
  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useProduct(productId);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-gray-950/35 backdrop-blur-sm"
        onClick={onClose}
        aria-label={t("common.close")}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
        className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl"
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
          <div>
            <h2 id="product-details-title" className="font-bold text-gray-800">
              {t("details.title")}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {t("details.description")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            aria-label={t("common.close")}
          >
            <FiX size={20} />
          </button>
        </div>

        {isLoading ? (
          <div className="space-y-4 p-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-lg bg-gray-100"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="p-8 text-center">
            <p className="text-sm text-red-600">
              {error?.response?.status === 404
                ? t("details.notFound")
                : getApiError(error)}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
            >
              {t("common.retry")}
            </button>
          </div>
        ) : product ? (
          <div className="space-y-5 p-6">
            <div className="flex items-center gap-4 rounded-xl bg-blue-50 p-5">
              <div className="rounded-lg bg-white p-3 text-blue-600">
                <FiPackage size={28} />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-bold text-gray-800">
                  {product.name}
                </h3>
                <p className="mt-1 break-all text-xs text-gray-500">
                  {t("table.id")}: {product.id}
                </p>
              </div>
              <div className="ms-auto">
                <StockStatusBadge quantity={product.quantity} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-gray-200 p-4">
                <FiDollarSign className="text-blue-600" size={20} />
                <p className="mt-3 text-xs text-gray-500">
                  {t("details.price")}
                </p>
                <p className="mt-1 font-bold text-gray-800">
                  {formatNumber(Number(product.price))}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 p-4">
                <FiLayers className="text-blue-600" size={20} />
                <p className="mt-3 text-xs text-gray-500">
                  {t("details.quantity")}
                </p>
                <p className="mt-1 font-bold text-gray-800">
                  {formatNumber(Number(product.quantity))}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-gray-100 pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => onEdit(product)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <FiEdit2 /> {t("details.edit")}
              </button>
              <button
                type="button"
                onClick={() => onAdjust(product)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white hover:bg-emerald-700"
              >
                <FiSliders /> {t("details.adjust")}
              </button>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}

export default ProductDetailsModal;
