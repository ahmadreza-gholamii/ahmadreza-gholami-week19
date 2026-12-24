import { useProduct } from "../../../hooks/useProducts";
import { FiX, FiPackage, FiDollarSign, FiLayers } from "react-icons/fi";
import getApiError from "../../../utils/getApiError";

function ProductDetailsDrawer({ productId, onClose }) {
  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useProduct(productId);
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-gray-900/50"
      dir="rtl"
    >
      <div className="h-full w-full max-w-md overflow-y-auto bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <h2 className="font-bold text-gray-800">جزئیات محصول</h2>
            <p className="mt-1 text-xs text-gray-500">
              اطلاعات کامل محصول انتخاب‌شده
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            aria-label="بستن"
          >
            <FiX size={20} />
          </button>
        </div>
        {isLoading ? (
          <div className="space-y-4 p-6">
            <div className="h-16 animate-pulse rounded-xl bg-gray-100" />
            <div className="h-20 animate-pulse rounded-xl bg-gray-100" />
            <div className="h-20 animate-pulse rounded-xl bg-gray-100" />
          </div>
        ) : isError ? (
          <div className="p-6 text-center">
            <p className="text-sm text-red-600">{getApiError(error)}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
            >
              تلاش مجدد
            </button>
          </div>
        ) : product ? (
          <div className="space-y-5 p-6">
            <div className="flex items-center gap-4 rounded-2xl bg-blue-50 p-5">
              <div className="rounded-xl bg-white p-3 text-blue-600">
                <FiPackage size={28} />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-bold text-gray-800">
                  {product.name}
                </h3>
                <p className="mt-1 break-all text-xs text-gray-500">
                  {product.id}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-gray-200 p-4">
                <FiDollarSign className="text-blue-600" size={20} />
                <p className="mt-3 text-xs text-gray-500">قیمت</p>
                <p className="mt-1 font-bold text-gray-800">
                  {Number(product.price).toLocaleString("fa-IR")}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 p-4">
                <FiLayers className="text-blue-600" size={20} />
                <p className="mt-3 text-xs text-gray-500">موجودی</p>
                <p className="mt-1 font-bold text-gray-800">
                  {Number(product.quantity).toLocaleString("fa-IR")}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
export default ProductDetailsDrawer;
