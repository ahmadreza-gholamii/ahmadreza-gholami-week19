import { env } from "../config/env";

export const LOW_STOCK_THRESHOLD =
  Number.isFinite(env.lowStockThreshold) && env.lowStockThreshold >= 0
    ? env.lowStockThreshold
    : 10;

export const STOCK_STATUS = {
  IN_STOCK: "in_stock",
  LOW_STOCK: "low_stock",
  OUT_OF_STOCK: "out_of_stock",
};

export const STOCK_STATUS_LABELS = {
  [STOCK_STATUS.IN_STOCK]: "کافی",
  [STOCK_STATUS.LOW_STOCK]: "کم",
  [STOCK_STATUS.OUT_OF_STOCK]: "ناموجود",
};
