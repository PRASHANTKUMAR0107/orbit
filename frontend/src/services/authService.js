import api from "./api";
export const AuthService = {
  login: (payload) => api.post("/auth/login", payload),
  me: () => api.get("/auth/me"),
};

