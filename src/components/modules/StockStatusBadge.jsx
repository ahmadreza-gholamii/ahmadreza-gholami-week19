/* eslint-disable react/prop-types */
import { STOCK_STATUS } from "../../constants/inventory";
import { getStockStatus, getStockStatusLabel } from "../../utils/stockStatus";
import { useLanguage } from "../../context/LanguageContext";

const styles = {
  [STOCK_STATUS.IN_STOCK]: "bg-emerald-50 text-emerald-700",
  [STOCK_STATUS.LOW_STOCK]: "bg-amber-50 text-amber-700",
  [STOCK_STATUS.OUT_OF_STOCK]: "bg-red-50 text-red-700",
};

function StockStatusBadge({ quantity }) {
  const status = getStockStatus(quantity);
  const { t } = useLanguage();
  const labelKeys = {
    in_stock: "stock.inStock",
    low_stock: "stock.lowStock",
    out_of_stock: "stock.outOfStock",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      {t(labelKeys[status] ?? getStockStatusLabel(quantity))}
    </span>
  );
}

export default StockStatusBadge;
