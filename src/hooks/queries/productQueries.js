import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../constants/queryKeys";
import productService from "../../services/productService";

export const productKeys = queryKeys.products;
export const inventoryAnalyticsKey = queryKeys.inventoryAnalytics;

export function useInventoryAnalytics(options = {}) {
  return useQuery({
    queryKey: inventoryAnalyticsKey,
    enabled: options.enabled ?? true,
    queryFn: async () => {
      const limit = 10;
      const firstPage = await productService.getAll({ page: 1, limit });
      const totalPages = Math.max(
        0,
        safeInteger(firstPage?.totalPages),
      );
      const pages = [firstPage];
      const failedPages = [];

      if (totalPages > 1) {
        const remainingPages = Array.from(
          { length: totalPages - 1 },
          (_, index) => index + 2,
        );
        const batchSize = 5;

        for (let offset = 0; offset < remainingPages.length; offset += batchSize) {
          const batch = remainingPages.slice(offset, offset + batchSize);
          const results = await Promise.allSettled(
            batch.map((pageNumber) =>
              productService.getAll({ page: pageNumber, limit }),
            ),
          );
          results.forEach((result, index) => {
            if (result.status === "fulfilled") pages.push(result.value);
            else failedPages.push(batch[index]);
          });
        }
      }

      const products = pages.flatMap((page) =>
        Array.isArray(page?.data) ? page.data : [],
      );
      const totalProducts =
        safeInteger(firstPage?.totalProducts) >= 0
          ? safeInteger(firstPage?.totalProducts)
          : products.length;

      return {
        products,
        totalProducts,
        totalPages,
        fetchedPages: pages.length,
        failedPages,
        isComplete: failedPages.length === 0,
      };
    },
  });
}

function safeInteger(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, Math.floor(number)) : 0;
}

export function useProducts(params = {}, options = {}) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productService.getAll(params),
    enabled: options.enabled ?? true,
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      queryClient.invalidateQueries({ queryKey: inventoryAnalyticsKey });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, productData }) => productService.update(id, productData),
    onMutate: async ({ id, productData }) => {
      await queryClient.cancelQueries({ queryKey: productKeys.all });
      const previousDetail = queryClient.getQueryData(
        productKeys.detail(id),
      );
      const previousLists = queryClient.getQueriesData({
        queryKey: productKeys.lists(),
      });
      const optimisticProduct = {
        ...previousDetail,
        ...productData,
        id,
      };
      queryClient.setQueryData(productKeys.detail(id), optimisticProduct);
      previousLists.forEach(([queryKey, oldData]) => {
        if (!oldData?.data) return;
        queryClient.setQueryData(queryKey, {
          ...oldData,
          data: oldData.data.map((item) =>
            item.id === id ? { ...item, ...productData } : item,
          ),
        });
      });
      return { previousDetail, previousLists };
    },
    onError: (_error, variables, context) => {
      if (context?.previousDetail) {
        queryClient.setQueryData(
          productKeys.detail(variables.id),
          context.previousDetail,
        );
      }
      context?.previousLists?.forEach(([queryKey, oldData]) => {
        queryClient.setQueryData(queryKey, oldData);
      });
    },
    onSuccess: (updatedProduct, variables) => {
      const reconciled =
        updatedProduct?.id || updatedProduct?.name
          ? updatedProduct
          : { ...variables.productData, id: variables.id };
      queryClient.setQueryData(
        productKeys.detail(variables.id),
        reconciled,
      );
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      queryClient.invalidateQueries({ queryKey: inventoryAnalyticsKey });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productService.remove,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: productKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      queryClient.invalidateQueries({ queryKey: inventoryAnalyticsKey });
    },
  });
}

export function useDeleteManyProducts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productService.removeMany,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: productKeys.details() });
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
      queryClient.invalidateQueries({ queryKey: inventoryAnalyticsKey });
    },
  });
}
