import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiX, FiPackage } from "react-icons/fi";
import { useCreateProduct, useUpdateProduct } from "../../hooks/useProducts";
import productSchema from "../../validations/productSchema";
import getApiError from "../../utils/getApiError";
import { toast } from "react-hot-toast";

function ProductForm({ product = null, onClose }) {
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
    resolver: yupResolver(productSchema),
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
        toast.success("محصول با موفقیت ویرایش شد.");
      } else {
        await createMutation.mutateAsync(productData);
        toast.success("محصول با موفقیت ثبت شد.");
      }
      onClose();
    } catch (error) {
      toast.error(getApiError(error));
    }
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4"
      dir="rtl"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <FiPackage size={20} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800">
                {isEditing ? "ویرایش محصول" : "افزودن محصول جدید"}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {isEditing
                  ? "اطلاعات محصول را ویرایش کنید."
                  : "اطلاعات محصول جدید را وارد کنید."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label="بستن"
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
              نام محصول
            </label>
            <input
              id="product-name"
              {...register("name")}
              placeholder="مثلاً لپ‌تاپ"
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
              قیمت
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
              placeholder="قیمت محصول"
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
              موجودی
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
              placeholder="تعداد موجودی"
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
              انصراف
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mutation.isPending
                ? "در حال ذخیره..."
                : isEditing
                  ? "ذخیره تغییرات"
                  : "ثبت محصول"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default ProductForm;
