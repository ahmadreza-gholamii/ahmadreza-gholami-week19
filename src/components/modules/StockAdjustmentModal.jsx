/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { FiMinus, FiPlus, FiX } from "react-icons/fi";
import toast from "react-hot-toast";
import { useUpdateProduct } from "../../hooks/queries/productQueries";
import { showApiErrorToast } from "../../utils/getApiError";
import { useLanguage } from "../../context/LanguageContext";

function StockAdjustmentModal({ product, onClose }) {
  const { t, formatNumber } = useLanguage();
  const [adjustment, setAdjustment] = useState(0);
  const updateMutation = useUpdateProduct();
  const numericQuantity = Number(product.quantity);
  const currentQuantity =
    Number.isFinite(numericQuantity) && numericQuantity > 0
      ? Math.floor(numericQuantity)
      : 0;
  const resultingQuantity = Math.max(0, currentQuantity + adjustment);

  useEffect(() => {
    setAdjustment(0);
  }, [product.id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (adjustment === 0) {
      toast.error(t("adjust.noChange"));
      return;
    }
    try {
      await updateMutation.mutateAsync({
        id: product.id,
        productData: {
          name: product.name,
          price: Number(product.price),
          quantity: resultingQuantity,
        },
      });
      toast.success(t("adjust.success"));
      onClose();
    } catch (error) {
      showApiErrorToast(error);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-gray-950/35 backdrop-blur-sm"
        onClick={onClose}
        aria-label={t("common.close")}
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-bold text-gray-800">{t("adjust.title")}</h2>
            <p className="mt-1 max-w-xs break-words text-lg font-bold text-blue-700">
              {product.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          >
            <FiX size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setAdjustment((value) => value + 1)}
              className="flex flex-col items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-100"
            >
              <span>{t("adjust.increase")}</span>
              <FiPlus size={18} />
            </button>
            <button
              type="button"
              onClick={() =>
                setAdjustment((value) => Math.max(-currentQuantity, value - 1))
              }
              disabled={adjustment <= -currentQuantity}
              className="flex flex-col items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>{t("adjust.decrease")}</span>
              <FiMinus size={18} />
            </button>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-center">
            <p className="text-sm font-semibold text-gray-700">
              {adjustment > 0 ? (
                <>
                  <span style={{ color: "var(--color-success)" }}>
                    {formatNumber(adjustment)}
                  </span>
                  {t("adjust.addedSuffix")}
                </>
              ) : adjustment < 0 ? (
                <>
                  <span style={{ color: "var(--color-danger)" }}>
                    {formatNumber(Math.abs(adjustment))}
                  </span>
                  {t("adjust.removedSuffix")}
                </>
              ) : (
                t("adjust.noChange")
              )}
            </p>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
            <div>
              <p className="text-xs text-gray-500">{t("adjust.current")}</p>
              <p className="mt-1 font-bold">{formatNumber(currentQuantity)}</p>
            </div>
            <div className="text-gray-400">←</div>
            <div>
              <p className="text-xs text-gray-500">{t("adjust.result")}</p>
              <p className="mt-1 font-bold text-blue-700">
                {formatNumber(resultingQuantity)}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm"
            >
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending || adjustment === 0}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
            >
              {updateMutation.isPending
                ? t("common.saving")
                : t("adjust.submit")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StockAdjustmentModal;
