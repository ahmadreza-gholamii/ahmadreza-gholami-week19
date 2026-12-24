/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
  FiStar,
  FiSliders,
} from "react-icons/fi";
import toast from "react-hot-toast";
import {
  useProducts,
  useInventoryAnalytics,
  useDeleteProduct,
  useDeleteManyProducts,
} from "../../../hooks/queries/productQueries";
import { useFavorites } from "../../../hooks/useFavorites";
import getApiError, { showApiErrorToast } from "../../../utils/getApiError";
import { getStockStatus } from "../../../utils/stockStatus";
import { STOCK_STATUS } from "../../../constants/inventory";
import ProductForm from "../../modules/ProductForm";
import ProductDetailsModal from "./ProductDetailsModal";
import StockStatusBadge from "../../modules/StockStatusBadge";
import StockAdjustmentModal from "../../modules/StockAdjustmentModal";
import TableColumnCustomizer from "../../modules/TableColumnCustomizer";
import ConfirmDialog from "../../ui/ConfirmDialog";
import { useLanguage } from "../../../context/LanguageContext";

const TABLE_COLUMNS = [
  { id: "row", label: "table.row" },
  { id: "name", label: "table.name" },
  { id: "price", label: "table.price" },
  { id: "quantity", label: "table.quantity" },
  { id: "status", label: "table.status" },
  { id: "id", label: "table.id" },
  { id: "actions", label: "table.actions" },
  { id: "favorite", label: "table.favorite" },
];

const DEFAULT_COLUMNS = [
  "row",
  "name",
  "price",
  "quantity",
  "status",
  "actions",
  "favorite",
];
const COLUMN_STORAGE_KEY = "inventory-product-table-columns";

function readColumnPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(COLUMN_STORAGE_KEY));
    if (Array.isArray(saved)) {
      return saved.filter((id) =>
        TABLE_COLUMNS.some((column) => column.id === id),
      );
    }
  } catch {
    // Invalid preferences are ignored and replaced by the defaults.
  }
  return DEFAULT_COLUMNS;
}

function Products({ favoritesOnly = false, openCreateOnLoad = false }) {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(openCreateOnLoad);
  const [editingProduct, setEditingProduct] = useState(null);
  const [adjustingProduct, setAdjustingProduct] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [detailsProductId, setDetailsProductId] = useState(null);
  const [stockFilter, setStockFilter] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const [visibleColumns, setVisibleColumns] = useState(readColumnPreferences);
  const [confirmation, setConfirmation] = useState(null);
  const { t, formatNumber, language } = useLanguage();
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

  useEffect(() => {
    setShowForm(openCreateOnLoad);
  }, [openCreateOnLoad]);

  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const productQuery = useProducts(searchParams, { enabled: !favoritesOnly });
  const favoritesQuery = useInventoryAnalytics({ enabled: favoritesOnly });
  const activeQuery = favoritesOnly ? favoritesQuery : productQuery;
  const data = favoritesOnly
    ? {
        data: favoritesQuery.data?.products ?? [],
        totalProducts: favoritesQuery.data?.totalProducts ?? 0,
        page: 1,
        totalPages: 1,
      }
    : productQuery.data;
  const { isLoading, isError, error, refetch, isFetching } = activeQuery;
  const deleteMutation = useDeleteProduct();
  const deleteManyMutation = useDeleteManyProducts();

  const serverProducts = data?.data ?? [];
  const totalProductsFromApi = data?.totalProducts ?? 0;
  const currentPage = data?.page ?? searchParams.page;
  const totalPages = data?.totalPages ?? 0;

  const filteredProducts = serverProducts
    .filter((product) =>
      stockFilter === "all"
        ? true
        : getStockStatus(product.quantity) === stockFilter,
    )
    .filter((product) =>
      favoritesOnly ? favoriteIds.includes(product.id) : true,
    );

  const sortedProducts = [...filteredProducts].sort((first, second) => {
    if (!sortBy) return 0;
    if (sortBy === "name")
      return String(first.name).localeCompare(String(second.name), language);
    if (sortBy === "name-desc")
      return String(second.name).localeCompare(String(first.name), language);
    const firstValue =
      Number(first[sortBy.startsWith("price") ? "price" : "quantity"]) || 0;
    const secondValue =
      Number(second[sortBy.startsWith("price") ? "price" : "quantity"]) || 0;
    return sortBy.endsWith("desc")
      ? secondValue - firstValue
      : firstValue - secondValue;
  });
  const totalProducts = favoritesOnly
    ? sortedProducts.length
    : totalProductsFromApi;

  const visibleIds = sortedProducts.map((product) => product.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));
  const isDeleting = deleteMutation.isPending || deleteManyMutation.isPending;

  const persistVisibleColumns = (nextColumns) => {
    setVisibleColumns(nextColumns);
    localStorage.setItem(COLUMN_STORAGE_KEY, JSON.stringify(nextColumns));
  };

  const toggleColumn = (id) => {
    if (id === "name" || id === "actions") return;
    persistVisibleColumns(
      visibleColumns.includes(id)
        ? visibleColumns.filter((columnId) => columnId !== id)
        : [...visibleColumns, id],
    );
  };

  const handleSearch = (event) => {
    event.preventDefault();
    if (
      filters.minPrice !== "" &&
      filters.maxPrice !== "" &&
      Number(filters.minPrice) > Number(filters.maxPrice)
    ) {
      toast.error(t("products.minPriceError"));
      return;
    }
    setSelectedIds([]);
    setSearchParams({ ...filters, page: 1, limit: 10 });
  };

  const handleClearFilters = () => {
    setFilters({ name: "", minPrice: "", maxPrice: "" });
    setStockFilter("all");
    setSortBy("");
    setSelectedIds([]);
    setSearchParams({
      page: 1,
      limit: 10,
      name: "",
      minPrice: "",
      maxPrice: "",
    });
  };

  const closeCreateForm = () => {
    setShowForm(false);
    if (openCreateOnLoad) {
      navigate("/dashboard/products", { replace: true });
    }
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

  const handleDeleteProduct = (product) => {
    setConfirmation({ type: "single", product });
  };

  const executeDeleteConfirmation = async () => {
    try {
      if (confirmation?.type === "single") {
        await deleteMutation.mutateAsync(confirmation.product.id);
        setSelectedIds((previous) =>
          previous.filter((id) => id !== confirmation.product.id),
        );
        toast.success(t("products.deleteSuccess"));
      } else if (confirmation?.type === "bulk") {
        await deleteManyMutation.mutateAsync(selectedIds);
        setSelectedIds([]);
        toast.success(t("products.bulkDeleteSuccess"));
      }
      setConfirmation(null);
    } catch (deleteError) {
      showApiErrorToast(deleteError);
      setConfirmation(null);
    }
  };
  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return;
    setConfirmation({ type: "bulk" });
  };

  const renderCell = (columnId, product, index) => {
    if (columnId === "row")
      return (currentPage - 1) * searchParams.limit + index + 1;
    if (columnId === "name") {
      return (
        <button
          type="button"
          onClick={() => setDetailsProductId(product.id)}
          className="text-start font-medium text-blue-700 hover:underline"
        >
          {product.name}
        </button>
      );
    }
    if (columnId === "price") return formatNumber(Number(product.price));
    if (columnId === "quantity") {
      const quantity = Number(product.quantity);
      return Number.isFinite(quantity)
        ? formatNumber(quantity)
        : t("products.invalid");
    }
    if (columnId === "status")
      return <StockStatusBadge quantity={product.quantity} />;
    if (columnId === "favorite")
      return (
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          className={`rounded-lg p-2 ${isFavorite(product.id) ? "text-amber-500" : "text-gray-300 hover:text-amber-500"}`}
          aria-label={
            isFavorite(product.id)
              ? t("products.favoriteRemove")
              : t("products.favoriteAdd")
          }
        >
          <FiStar
            fill={isFavorite(product.id) ? "currentColor" : "none"}
            size={18}
          />
        </button>
      );
    if (columnId === "id")
      return (
        <span className="break-all text-xs text-gray-500">{product.id}</span>
      );
    if (columnId === "actions")
      return (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDetailsProductId(product.id)}
            title={t("products.details")}
            aria-label={t("products.details")}
            className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
          >
            <FiEye size={17} />
          </button>
          <button
            type="button"
            onClick={() => setAdjustingProduct(product)}
            title={t("products.adjustStock")}
            aria-label={t("products.adjustStock")}
            className="rounded-lg p-2 text-gray-500 hover:bg-emerald-50 hover:text-emerald-600"
          >
            <FiSliders size={17} />
          </button>
          <button
            type="button"
            onClick={() => setEditingProduct(product)}
            title={t("products.edit")}
            aria-label={t("products.edit")}
            className="rounded-lg p-2 text-gray-500 hover:bg-amber-50 hover:text-amber-600"
          >
            <FiEdit2 size={17} />
          </button>
          <button
            type="button"
            onClick={() => handleDeleteProduct(product)}
            disabled={isDeleting}
            title={t("products.delete")}
            aria-label={t("products.delete")}
            className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
          >
            <FiTrash2 size={17} />
          </button>
        </div>
      );
    return null;
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {favoritesOnly ? t("nav.favorites") : t("products.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500">{t("products.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          <FiPlus size={18} /> {t("products.add")}
        </button>
      </div>

      {!favoritesOnly && (
        <details className="group rounded-xl border border-gray-200 bg-white shadow-sm">
          <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 font-semibold text-gray-800 [&::-webkit-details-marker]:hidden">
            <FiSearch className="text-blue-600" />
            <span>{t("products.searchFilters")}</span>
            <span className="ms-auto text-xs font-normal text-gray-500 group-open:hidden">
              {t("products.openSearch")}
            </span>
            <span className="ms-auto hidden text-xs font-normal text-gray-500 group-open:inline">
              {t("products.closeSearch")}
            </span>
          </summary>
          <form
            onSubmit={handleSearch}
            className="border-t border-gray-100 p-5"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label
                  htmlFor="product-search"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  {t("products.name")}
                </label>
                <div className="relative">
                  <FiSearch className="absolute start-3 top-1/2 -translate-y-1/2 text-gray-400" />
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
                    placeholder={t("products.nameSearch")}
                    className="w-full rounded-xl border border-gray-200 py-3 ps-10 pe-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="min-price"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  {t("products.minPrice")}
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
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm"
                />
              </div>
              <div>
                <label
                  htmlFor="max-price"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  {t("products.maxPrice")}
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
                  className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white"
              >
                {t("products.search")}
              </button>
              <button
                type="button"
                onClick={handleClearFilters}
                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm text-gray-600"
              >
                {t("products.clear")}
              </button>
            </div>
          </form>
        </details>
      )}
      {favoritesOnly && favoritesQuery.data?.isComplete === false && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {t("dashboard.partialNotice")}{" "}
          {t("dashboard.failedPages", {
            pages: favoritesQuery.data.failedPages.join(
              language === "fa" ? "، " : ", ",
            ),
          })}
        </div>
      )}

      <section className="grid grid-cols-2 gap-3 sm:gap-4">
        <div>
          <label
            htmlFor="stock-status"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            {t("products.stockStatus")}
          </label>
          <select
            id="stock-status"
            value={stockFilter}
            onChange={(event) => {
              setStockFilter(event.target.value);
              setSelectedIds([]);
            }}
            className="w-full min-w-0 rounded-xl border border-gray-200 bg-white px-2 py-3 text-xs sm:px-3 sm:text-sm"
          >
            <option value="all">{t("products.allStatuses")}</option>
            <option value={STOCK_STATUS.IN_STOCK}>{t("stock.inStock")}</option>
            <option value={STOCK_STATUS.LOW_STOCK}>
              {t("stock.lowStock")}
            </option>
            <option value={STOCK_STATUS.OUT_OF_STOCK}>
              {t("stock.outOfStock")}
            </option>
          </select>
        </div>
        <div>
          <label
            htmlFor="sort-products"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            {t("products.sort")}
          </label>
          <select
            id="sort-products"
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setSelectedIds([]);
              setSearchParams((previous) => ({ ...previous, page: 1 }));
            }}
            className="w-full min-w-0 rounded-xl border border-gray-200 bg-white px-2 py-3 text-xs sm:px-3 sm:text-sm"
          >
            <option value="">{t("products.defaultSort")}</option>
            <option value="name">{t("products.nameAscending")}</option>
            <option value="name-desc">{t("products.nameDescending")}</option>
            <option value="price">{t("products.priceAscending")}</option>
            <option value="price-desc">{t("products.priceDescending")}</option>
            <option value="quantity">{t("products.quantityAscending")}</option>
            <option value="quantity-desc">
              {t("products.quantityDescending")}
            </option>
          </select>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600 disabled:opacity-50"
        >
          <FiRefreshCw className={isFetching ? "animate-spin" : ""} />{" "}
          {t("common.refresh")}
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-800">
              {t("products.list")}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {t("products.total", { count: totalProducts })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 disabled:opacity-50"
              >
                <FiTrash2 size={16} />{" "}
                {t("products.deleteSelected", { count: selectedIds.length })}
              </button>
            )}
            <TableColumnCustomizer
              columns={TABLE_COLUMNS}
              visibleColumns={visibleColumns}
              onChange={toggleColumn}
            />
          </div>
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
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
            >
              {t("common.retry")}
            </button>
          </div>
        ) : sortedProducts.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-14 text-center">
            <FiPackage size={38} className="text-gray-300" />
            <p className="mt-3 font-medium text-gray-700">
              {t("products.notFound")}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {t(
                favoritesOnly
                  ? "products.favoritesEmpty"
                  : "products.emptyDescription",
              )}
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
                        aria-label={t("products.selectAll")}
                        className="h-4 w-4 accent-blue-600"
                      />
                    </th>
                    {TABLE_COLUMNS.filter((column) =>
                      visibleColumns.includes(column.id),
                    ).map((column) => (
                      <th key={column.id} className="px-4 py-4 font-medium">
                        {t(column.label)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {sortedProducts.map((product, index) => (
                    <tr
                      key={product.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(product.id)}
                          onChange={() => handleToggleProduct(product.id)}
                          aria-label={t("products.selectProduct", {
                            name: product.name,
                          })}
                          className="h-4 w-4 accent-blue-600"
                        />
                      </td>
                      {TABLE_COLUMNS.filter((column) =>
                        visibleColumns.includes(column.id),
                      ).map((column) => (
                        <td key={column.id} className="px-4 py-4 text-gray-600">
                          {renderCell(column.id, product, index)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
              <p className="text-sm text-gray-500">
                {t("products.page", { page: currentPage, total: totalPages })}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage <= 1 || isFetching}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 disabled:opacity-40"
                >
                  <FiChevronRight /> {t("products.previous")}
                </button>
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages || isFetching}
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 disabled:opacity-40"
                >
                  {t("products.next")} <FiChevronLeft />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showForm && <ProductForm onClose={closeCreateForm} />}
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
      <ConfirmDialog
        open={Boolean(confirmation)}
        title={
          confirmation?.type === "bulk"
            ? t("products.deleteManyTitle")
            : t("products.deleteOneTitle")
        }
        description={
          confirmation?.type === "bulk"
            ? t("products.deleteManyDescription", { count: selectedIds.length })
            : t("products.deleteOneDescription", {
                name: confirmation?.product?.name ?? "",
              })
        }
        confirmLabel={t("common.delete")}
        onConfirm={executeDeleteConfirmation}
        onCancel={() => setConfirmation(null)}
        isPending={isDeleting}
      />
    </section>
  );
}

export default Products;
