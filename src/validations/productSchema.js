import * as yup from "yup";

const productSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("نام محصول الزامی است.")
    .min(2, "نام محصول باید حداقل ۲ کاراکتر باشد."),
  price: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .typeError("قیمت باید عدد باشد.")
    .required("قیمت محصول الزامی است.")
    .min(0, "قیمت نمی‌تواند منفی باشد."),
  quantity: yup
    .number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value,
    )
    .typeError("موجودی باید عدد باشد.")
    .required("تعداد موجودی الزامی است.")
    .integer("موجودی باید عدد صحیح باشد.")
    .min(0, "موجودی نمی‌تواند منفی باشد."),
});
export default productSchema;
