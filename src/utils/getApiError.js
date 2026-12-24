import toast from "react-hot-toast";
import { apiMessages } from "../i18n/messages";

function extractServerMessage(responseData) {
  if (!responseData) return null;
  if (typeof responseData === "string") return responseData;

  const validationErrors = responseData.errors;
  if (Array.isArray(validationErrors)) {
    const messages = validationErrors
      .map((item) => (typeof item === "string" ? item : item?.message))
      .filter(Boolean);
    if (messages.length) return messages.join("، ");
  }

  if (typeof responseData.errors === "object") {
    const messages = Object.values(responseData.errors)
      .flat()
      .filter((item) => typeof item === "string");
    if (messages.length) return messages.join("، ");
  }

  return responseData.message || responseData.error || null;
}

export function normalizeApiError(error, locale) {
  locale = locale || (localStorage.getItem("language") === "fa" ? "fa" : "en");
  const messages = apiMessages[locale] ?? apiMessages.fa;
  const status = error?.response?.status;
  const responseData = error?.response?.data;
  const serverMessage = extractServerMessage(responseData);

  let message;
  if (status) {
    message = serverMessage || messages[status] || messages.unknown;
  } else if (error?.code === "ECONNABORTED") {
    message = messages.timeout;
  } else if (error?.request) {
    message = messages.network;
  } else {
    message = messages.unknown;
  }

  if (status >= 500 || !status) {
    message = status >= 500 ? messages[500] : message;
  }

  if (import.meta.env.DEV) {
    console.debug("[API Error]", {
      status: status ?? null,
      code: error?.code ?? null,
      method: error?.config?.method?.toUpperCase() ?? null,
      url: error?.config?.url ?? null,
    });
  }

  return {
    status: status ?? null,
    code: error?.code ?? null,
    message,
  };
}

const getApiError = (error, locale = "fa") =>
  normalizeApiError(error, locale).message;

export function showApiErrorToast(error, locale = "fa") {
  const normalized = normalizeApiError(error, locale);
  const toastId = `api-error-${normalized.status ?? normalized.code ?? "unknown"}`;
  toast.error(normalized.message, { id: toastId });
  return normalized;
}

export default getApiError;
