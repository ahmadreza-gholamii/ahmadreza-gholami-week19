import api from "./api";
const productService = {
  getAll: async (params = {}) => {
    const { data } = await api.get("/products", {
      params: {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        ...(params.name?.trim() && { name: params.name.trim() }),
        ...(params.minPrice !== "" &&
          params.minPrice != null && { minPrice: params.minPrice }),
        ...(params.maxPrice !== "" &&
          params.maxPrice != null && { maxPrice: params.maxPrice }),
      },
    });
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },
  create: async (productData) => {
    const { data } = await api.post("/products", productData);
    return data;
  },
  update: async (id, productData) => {
    const { data } = await api.put(`/products/${id}`, productData);
    return data;
  },
  remove: async (id) => {
    await api.delete(`/products/${id}`);
  },
  removeMany: async (ids) => {
    await api.delete("/products", { data: { ids } });
  },
};
export default productService;
