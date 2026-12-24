export const queryKeys = {
  products: {
    all: ["products"],
    lists: () => ["products", "list"],
    list: (params) => ["products", "list", params],
    details: () => ["products", "detail"],
    detail: (id) => ["products", "detail", id],
  },
  inventoryAnalytics: ["inventory", "analytics"],
};
