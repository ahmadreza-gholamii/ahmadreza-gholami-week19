import {
  LOW_STOCK_THRESHOLD,
  STOCK_STATUS,
  STOCK_STATUS_LABELS,
} from "../constants/inventory";

export function getStockStatus(quantity) {
  const numericQuantity = Number(quantity);
  if (!Number.isFinite(numericQuantity) || numericQuantity < 0) {
    return STOCK_STATUS.OUT_OF_STOCK;
  }
  if (numericQuantity === 0) {
    return STOCK_STATUS.OUT_OF_STOCK;
  }
  if (numericQuantity < LOW_STOCK_THRESHOLD) {
    return STOCK_STATUS.LOW_STOCK;
  }
  return STOCK_STATUS.IN_STOCK;
}

export function getStockStatusLabel(quantity) {
  return STOCK_STATUS_LABELS[getStockStatus(quantity)];
}
