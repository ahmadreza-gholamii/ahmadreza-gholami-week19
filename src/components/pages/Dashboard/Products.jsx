import { useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiRefreshCw,
  FiPackage,
  FiChevronRight,
  FiChevronLeft,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import {
  useProducts,
  useDeleteProduct,
  useDeleteManyProducts,
} from "../../../hooks/useProducts";
import getApiError from "../../../utils/getApiError";
import ProductForm from "../../modules/ProductForm";
import ProductDetailsDrawer from "../../pages/Dashboard/ProductDetailsDrawer";
import toast from "react-hot-toast";

function Products() {
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [detailsProductId, setDetailsProductId] = useState(null);
  const [filters, setFilters] = useState({
    name: "",
    minPrice: "",
    maxPrice: "",
  });
  const [searchParams, setSearchParams] = useState({
    page: 1,
    limit: 10,
    name: "",
    minPrice: "",
    maxPrice: "",
  });
  const { data, isLoading, isError, error, refetch, isFetching } =
    useProducts(searchParams);
  const deleteMutation = useDeleteProduct();
  const deleteManyMutation = useDeleteManyProducts();
  const products = data?.data ?? [];
  const totalProducts = data?.totalProducts ?? 0;
  const currentPage = data?.page ?? searchParams.page;
  const totalPages = data?.totalPages ?? 0;
  const visibleIds = products.map((product) => product.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
  const isDeleting = deleteMutation.isPending || deleteManyMutation.isPending;
  const handleSearch = (event) => {
    event.preventDefault();
    if (
      filters.minPrice !== "" &&
      filters.maxPrice !== "" &&
      Number(filters.minPrice) > Number(filters.maxPrice)
    ) {
      toast.error("حداقل قیمت نمی‌تواند بیشتر از حداکثر قیمت باشد.");
      return;
    }
    setSelectedIds([]);
    setSearchParams({ ...filters, page: 1, limit: 10 });
  };
  const handleClearFilters = () => {
    setFilters({ name: "", minPrice: "", maxPrice: "" });
    setSelectedIds([]);
    setSearchParams({
      page: 1,
      limit: 10,
      name: "",
      minPrice: "",
      maxPrice: "",
    });
  };
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setSelectedIds([]);
    setSearchParams((previous) => ({ ...previous, page }));
  };
  const handleToggleProduct = (id) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };
  const handleToggleAll = () => {
    setSelectedIds((previous) =>
      allVisibleSelected
        ? previous.filter((id) => !visibleIds.includes(id))
        : [...new Set([...previous, ...visibleIds])],
    );
  };
  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `آیا از حذف محصول «${product.name}» مطمئن هستید؟`,
    );
    if (!confirmed) return;
    try {
      await deleteMutation.mutateAsync(product.id);
      setSelectedIds((previous) => previous.filter((id) => id !== product.id));
      toast.success("محصول با موفقیت حذف شد.");
    } catch (error) {
      toast.error(getApiError(error));
    }
  };
  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return;
    const confirmed = window.confirm(
      `آیا از حذف ${selectedIds.length} محصول انتخاب‌شده مطمئن هستید؟`,
    );
    if (!confirmed) return;
    try {
      await deleteManyMutation.mutateAsync(selectedIds);
      setSelectedIds([]);
      toast.success("محصولات انتخاب‌شده با موفقیت حذف شدند.");
    } catch (error) {
      toast.error(getApiError(error));
    }
  };
  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
  };
  return (
    <section className="space-y-6" dir="rtl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">مدیریت محصولات</h1>
          <p className="mt-1 text-sm text-gray-500">
            مشاهده، جست‌وجو و مدیریت محصولات انبار
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <FiPlus size={18} />
          افزودن محصول
        </button>
      </div>
      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="md:col-span-2">
            <label
              htmlFor="product-search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام محصول
            </label>
            <div className="relative">
              <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                id="product-search"
                type="text"
                value={filters.name}
                onChange={(event) =>
                  setFilters((previous) => ({
                    ...previous,
                    name: event.target.value,
                  }))
                }
                placeholder="جست‌وجوی نام محصول..."
                className="w-full rounded-xl border border-gray-200 py-3 pr-10 pl-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="min-price"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              حداقل قیمت
            </label>
            <input
              id="min-price"
              type="number"
              min="0"
              value={filters.minPrice}
              onChange={(event) =>
                setFilters((previous) => ({
                  ...previous,
                  minPrice: event.target.value,
                }))
              }
              placeholder="حداقل قیمت"
              className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label
              htmlFor="max-price"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              حداکثر قیمت
            </label>
            <input
              id="max-price"
              type="number"
              min="0"
              value={filters.maxPrice}
              onChange={(event) =>
                setFilters((previous) => ({
                  ...previous,
                  maxPrice: event.target.value,
                }))
              }
              placeholder="حداکثر قیمت"
              className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            جست‌وجو
          </button>
          <button
            type="button"
            onClick={handleClearFilters}
            className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            پاک کردن فیلترها
          </button>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="mr-auto inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <FiRefreshCw className={isFetching ? "animate-spin" : ""} />
            بروزرسانی
          </button>
        </div>
      </form>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-800">لیست محصولات</h2>
            <p className="mt-1 text-xs text-gray-500">
              تعداد کل: {totalProducts.toLocaleString("fa-IR")}
            </p>
          </div>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={handleDeleteSelected}
              disabled={isDeleting}
              className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50"
            >
              <FiTrash2 size={16} />
              حذف {selectedIds.length.toLocaleString("fa-IR")} محصول انتخاب‌شده
            </button>
          )}
        </div>
        {isLoading ? (
          <div className="space-y-4 p-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-12 animate-pulse rounded-lg bg-gray-100"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="p-8 text-center">
            <p className="text-sm text-red-600">{getApiError(error)}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            >
              تلاش مجدد
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-14 text-center">
            <FiPackage size={38} className="text-gray-300" />
            <p className="mt-3 font-medium text-gray-700">محصولی پیدا نشد</p>
            <p className="mt-1 text-sm text-gray-500">
              محصولی برای نمایش وجود ندارد یا فیلترهای شما نتیجه‌ای نداشته‌اند.
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-right text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="w-12 px-4 py-4">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={handleToggleAll}
                        aria-label="انتخاب همه محصولات این صفحه"
                        className="h-4 w-4 accent-blue-600"
                      />
                    </th>
                    <th className="px-4 py-4 font-medium">ردیف</th>
                    <th className="px-4 py-4 font-medium">نام محصول</th>
                    <th className="px-4 py-4 font-medium">قیمت</th>
                    <th className="px-4 py-4 font-medium">موجودی</th>
                    <th className="px-4 py-4 font-medium">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((product, index) => (
                    <tr
                      key={product.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(product.id)}
                          onChange={() => handleToggleProduct(product.id)}
                          aria-label={`انتخاب ${product.name}`}
                          className="h-4 w-4 accent-blue-600"
                        />
                      </td>
                      <td className="px-4 py-4 text-gray-500">
                        {(currentPage - 1) * searchParams.limit + index + 1}
                      </td>
                      <td className="px-4 py-4 font-medium text-gray-800">
                        {product.name}
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        {Number(product.price).toLocaleString("fa-IR")}
                      </td>
                      <td className="px-4 py-4 text-gray-600">
                        {Number(product.quantity).toLocaleString("fa-IR")}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setDetailsProductId(product.id)}
                            title="مشاهده جزئیات"
                            aria-label="مشاهده جزئیات"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                          >
                            <FiEye size={17} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingProduct(product)}
                            title="ویرایش محصول"
                            aria-label="ویرایش محصول"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-amber-50 hover:text-amber-600"
                          >
                            <FiEdit2 size={17} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProduct(product)}
                            disabled={isDeleting}
                            title="حذف محصول"
                            aria-label="حذف محصول"
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <FiTrash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
              <p className="text-sm text-gray-500">
                صفحه {currentPage.toLocaleString("fa-IR")} از{" "}
                {totalPages.toLocaleString("fa-IR")}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage <= 1 || isFetching}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FiChevronRight />
                  قبلی
                </button>
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages || isFetching}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  بعدی
                  <FiChevronLeft />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      {showForm && <ProductForm onClose={handleFormClose} />}
      {editingProduct && (
        <ProductForm product={editingProduct} onClose={handleFormClose} />
      )}
      {detailsProductId && (
        <ProductDetailsDrawer
          productId={detailsProductId}
          onClose={() => setDetailsProductId(null)}
        />
      )}
    </section>
  );
}
export default Products;
