export const env = {
  apiUrl: import.meta.env.VITE_API_URL?.trim() ?? "",
  lowStockThreshold: Number(import.meta.env.VITE_LOW_STOCK_THRESHOLD ?? 10),
};
