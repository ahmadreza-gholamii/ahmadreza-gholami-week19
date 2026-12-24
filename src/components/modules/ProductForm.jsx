import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiX, FiPackage } from "react-icons/fi";
/* eslint-disable react/prop-types */
import {
  useCreateProduct,
  useUpdateProduct,
} from "../../hooks/queries/productQueries";
import getProductSchema from "../../validations/productSchema";
import { showApiErrorToast } from "../../utils/getApiError";
import { toast } from "react-hot-toast";
import { useLanguage } from "../../context/LanguageContext";

function ProductForm({ product = null, onClose }) {
  const { t } = useLanguage();
  const schema = useMemo(() => getProductSchema(t), [t]);
  const isEditing = Boolean(product);
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const mutation = isEditing ? updateMutation : createMutation;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: product?.name ?? "",
      price: product?.price ?? "",
      quantity: product?.quantity ?? "",
    },
  });
  useEffect(() => {
    reset({
      name: product?.name ?? "",
      price: product?.price ?? "",
      quantity: product?.quantity ?? "",
    });
  }, [product, reset]);
  const onSubmit = async (values) => {
    const productData = {
      name: values.name.trim(),
      price: Number(values.price),
      quantity: Number(values.quantity),
    };
    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id: product.id, productData });
        toast.success(t("products.updateSuccess"));
      } else {
        await createMutation.mutateAsync(productData);
        toast.success(t("products.createSuccess"));
      }
      onClose();
    } catch (error) {
      showApiErrorToast(error);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-gray-950/35 backdrop-blur-sm"
        onClick={onClose}
        aria-label={t("common.close")}
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <FiPackage size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">
                {isEditing ? t("form.editTitle") : t("form.createTitle")}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {isEditing
                  ? t("form.editDescription")
                  : t("form.createDescription")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label={t("common.close")}
          >
            <FiX size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 p-6">
          <div>
            <label
              htmlFor="product-name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              {t("products.name")}
            </label>
            <input
              id="product-name"
              {...register("name")}
              placeholder={t("form.exampleName")}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="product-price"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              {t("table.price")}
            </label>
            <input
              id="product-price"
              type="number"
              min="0"
              step="any"
              {...register("price", {
                setValueAs: (value) =>
                  value === "" ? undefined : Number(value),
              })}
              placeholder={t("form.pricePlaceholder")}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.price && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="product-quantity"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              {t("table.quantity")}
            </label>
            <input
              id="product-quantity"
              type="number"
              min="0"
              step="1"
              {...register("quantity", {
                setValueAs: (value) =>
                  value === "" ? undefined : Number(value),
              })}
              placeholder={t("form.quantityPlaceholder")}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            {errors.quantity && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.quantity.message}
              </p>
            )}
          </div>
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutation.isPending
                ? t("common.saving")
                : isEditing
                  ? t("form.saveChanges")
                  : t("form.createProduct")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default ProductForm;
