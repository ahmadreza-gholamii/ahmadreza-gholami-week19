import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import productService from "../services/productService";

export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  list: (params) => [...productKeys.lists(), params],
  details: () => [...productKeys.all, "detail"],
  detail: (id) => [...productKeys.details(), id],
};
export function useProducts(params = {}) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productService.getAll(params),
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
    },
  });
}
export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, productData }) => productService.update(id, productData),
    onSuccess: (updatedProduct, variables) => {
      queryClient.setQueryData(
        productKeys.detail(variables.id),
        updatedProduct,
      );
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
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
    },
  });
}
