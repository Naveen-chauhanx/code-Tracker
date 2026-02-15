import axios from "axios";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}/api/auth`;

const PLATFORM_API_BASE_URL = `${import.meta.env.VITE_API_URL}/api/platforms`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const platformApiInstance = axios.create({
  baseURL: PLATFORM_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  platformApiInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const errorMessage =
      error.response?.data?.error || error.message || "An error occurred. Please try again.";

    if (error.response?.status === 403 && error.response?.data?.shouldVerify) {
      return Promise.reject({ ...error.response.data, shouldVerify: true });
    }

    return Promise.reject({
      error: errorMessage,
      ...(error.response?.data || {}),
    });
  }
);

export const authApi = {
  login: async ({ email, password }) => api.post("/login", { email, password }),
  signup: async ({ name, email, password, team }) => api.post("/signup", { name, email, password, team }),
  verifyCode: async ({ email, code }) => api.post("/verify", { email, code }),
  resendCode: async ({ email }) => api.post("/resend-code", { email }),
  forgotPassword: async ({ email }) => api.post("/forgot-password", { email }),
  resetPassword: async ({ id, token, password }) => api.post(`/reset-password/${id}/${token}`, { password }),
  getUserData: async () => api.get("/user"),
  setAuthToken: (token) => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      platformApiInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common["Authorization"];
      delete platformApiInstance.defaults.headers.common["Authorization"];
    }
  },
};

export const platformApi = {
  getPlatformHandles: async () => platformApiInstance.get("/"),
  updatePlatformHandles: async (data) => platformApiInstance.put("/", data),
};

export default api;
