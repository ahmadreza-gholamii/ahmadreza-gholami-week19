import { LOW_STOCK_THRESHOLD, STOCK_STATUS } from "../constants/inventory";

export function safeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

export function calculateInventoryMetrics(products, totalProducts) {
  const validProducts = Array.isArray(products) ? products : [];
  let totalQuantity = 0;
  let totalValue = 0;
  let lowStock = 0;
  let outOfStock = 0;
  let inStock = 0;

  validProducts.forEach((product) => {
    const quantity = safeNumber(product?.quantity);
    const price = safeNumber(product?.price);
    totalQuantity += quantity;
    totalValue += price * quantity;
    if (quantity === 0) outOfStock += 1;
    else if (quantity < LOW_STOCK_THRESHOLD) lowStock += 1;
    else inStock += 1;
  });

  return {
    totalProducts: safeNumber(totalProducts),
    totalQuantity,
    totalValue,
    inStock,
    lowStock,
    outOfStock,
  };
}

export function buildStockDistribution(metrics, t = (key) => key) {
  return [
    {
      name: t("stock.inStock"),
      status: STOCK_STATUS.IN_STOCK,
      value: metrics.inStock,
    },
    {
      name: t("stock.lowStock"),
      status: STOCK_STATUS.LOW_STOCK,
      value: metrics.lowStock,
    },
    {
      name: t("stock.outOfStock"),
      status: STOCK_STATUS.OUT_OF_STOCK,
      value: metrics.outOfStock,
    },
  ];
}

export function buildQuantityChart(products, t = (key) => key) {
  return products
    .map((product) => ({
      name: String(product?.name ?? t("common.notAvailable")),
      quantity: safeNumber(product?.quantity),
      id: product?.id,
    }))
    .sort((first, second) => second.quantity - first.quantity)
    .slice(0, 8);
}

export function buildValueChart(products, t = (key) => key) {
  return products
    .map((product) => ({
      name: String(product?.name ?? t("common.notAvailable")),
      value: safeNumber(product?.price) * safeNumber(product?.quantity),
      id: product?.id,
    }))
    .sort((first, second) => second.value - first.value)
    .slice(0, 8);
}
