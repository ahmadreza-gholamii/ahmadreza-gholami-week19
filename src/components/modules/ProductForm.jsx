import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiX, FiPackage } from "react-icons/fi";
import { useCreateProduct } from "../../hooks/useProducts";
import productSchema from "../../validations/productSchema";
import getApiError from "../../utils/getApiError";
import { toast } from "react-hot-toast";

function ProductForm({ onClose }) {
  const createProduct = useCreateProduct();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchema),
    defaultValues: {
      name: "",
      price: "",
      quantity: "",
    },
  });
  const onSubmit = async (values) => {
    const productData = {
      name: values.name.trim(),
      price: values.price,
      quantity: values.quantity,
    };
    try {
      await createProduct.mutateAsync(productData);
      toast.success("محصول با موفقیت اضافه شد.");
      reset();
      onClose();
    } catch (error) {
      toast.error(getApiError(error));
    }
  };
  const inputClass = (hasError) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 ${
      hasError ? "border-red-400" : "border-gray-200"
    }`;
  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-gray-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !createProduct.isPending) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
        className="w-full max-w-lg rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-gray-100 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FiPackage size={22} />
            </div>
            <div>
              <h2 id="product-form-title" className="font-bold text-gray-800">
                افزودن محصول جدید
              </h2>
              <p className="mt-1 text-xs text-gray-400">
                اطلاعات محصول را وارد کنید.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={createProduct.isPending}
            aria-label="بستن فرم"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <FiX size={20} />
          </button>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 p-5 sm:p-6"
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              نام محصول
            </label>
            <input
              id="name"
              type="text"
              placeholder="مثلاً لپ‌تاپ"
              autoFocus
              {...register("name")}
              className={inputClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="price"
              className="text-sm font-medium text-gray-700"
            >
              قیمت محصول
            </label>
            <input
              id="price"
              type="number"
              min="0"
              step="any"
              placeholder="قیمت را وارد کنید"
              {...register("price", { valueAsNumber: true })}
              className={inputClass(Boolean(errors.price))}
            />
            {errors.price && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.price.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="quantity"
              className="text-sm font-medium text-gray-700"
            >
              تعداد موجودی
            </label>
            <input
              id="quantity"
              type="number"
              min="0"
              step="1"
              placeholder="تعداد محصول"
              {...register("quantity", { valueAsNumber: true })}
              className={inputClass(Boolean(errors.quantity))}
            />
            {errors.quantity && (
              <p className="mt-1.5 text-xs text-red-500">
                {errors.quantity.message}
              </p>
            )}
          </div>
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              disabled={createProduct.isPending}
              className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={createProduct.isPending}
              className="flex flex-1 items-center justify-center rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {createProduct.isPending ? "در حال ثبت..." : "ثبت محصول"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default ProductForm;
