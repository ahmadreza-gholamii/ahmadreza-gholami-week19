import api from "./api";

const authService = {
  register: async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
  },
  login: async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    if (!data?.token) {
      throw new Error("توکن معتبری از سرور دریافت نشد.");
    }
    return data;
  },
};
export default authService;
