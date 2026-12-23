const getApiError = (error) => {
  const status = error.response?.status;
  const responseData = error.response?.data;
  const serverMessage =
    typeof responseData === "string"
      ? responseData
      : responseData?.message || responseData?.error;
  if (serverMessage) {
    return serverMessage;
  }
  if (status === 400) {
    return "اطلاعات ارسال‌شده معتبر نیست.";
  }
  if (status === 401) {
    return "نشست شما معتبر نیست. لطفاً دوباره وارد شوید.";
  }
  if (status === 403) {
    return "شما اجازه دسترسی به این بخش را ندارید.";
  }
  if (status === 404) {
    return "اطلاعات یا مسیر موردنظر پیدا نشد.";
  }
  if (status === 429) {
    return "تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد تلاش کنید.";
  }
  if (status >= 500) {
    return "خطایی در سرور رخ داده است. لطفاً بعداً تلاش کنید.";
  }
  if (error.code === "ECONNABORTED") {
    return "زمان انتظار برای پاسخ سرور به پایان رسید.";
  }
  if (error.request) {
    return "ارتباط با سرور برقرار نشد. اتصال اینترنت و Backend را بررسی کنید.";
  }
  return error.message || "خطای غیرمنتظره‌ای رخ داد.";
};
export default getApiError;
