import * as yup from "yup";

const getProductSchema = (t) =>
  yup.object({
    name: yup
      .string()
      .trim()
      .required(t("validation.productNameRequired"))
      .min(2, t("validation.productNameMin", { min: 2 })),
    price: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value,
      )
      .typeError(t("validation.priceNumber"))
      .required(t("validation.priceRequired"))
      .min(0, t("validation.priceMin")),
    quantity: yup
      .number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value,
      )
      .typeError(t("validation.quantityNumber"))
      .required(t("validation.quantityRequired"))
      .integer(t("validation.quantityInteger"))
      .min(0, t("validation.quantityMin")),
  });

export default getProductSchema;
