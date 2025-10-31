import axios from "axios";
import { store } from "../redux/store";
import { logout } from "../redux/slices/authSlice";

const baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

const api = axios.create({ baseURL });

// Attach token before every request

api.interceptors.request.use((config) => {
  const token = store.getState()?.auth?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle unauthorized or forbidden responses globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;

    if (status === 401) {
      console.warn("Session expired. Logging out...");
      store.dispatch(logout());
      if (typeof window !== "undefined") {
        alert("Your session expired. Please log in again.");
        window.location.href = "/login";
      }
    }

    if (status === 403) {
      console.warn("Permission denied. Logging out...");
      store.dispatch(logout());
      if (typeof window !== "undefined") {
        alert("Your permissions have changed. Please log in again.");
        window.location.href = "/login";
      }
    }

    return Promise.reject(err);
  }
);

export default api;