import api from "../api";
import { removeToken } from "../auth/token";

export const login = async (data: {
  email: string;
  password: string;
}) => {
  const res = await api.post("/login", data);

  return res.data;
};

export const logout = async () => {
  try {
    const res = await api.post("/logout");
    removeToken();
    localStorage.removeItem("user");

    return res.data;
  } catch (err) {
    console.log("Logout error:", err);
    removeToken();
    localStorage.removeItem("user");

    throw err;
  }
};

export const me = async () => {
  const res = await api.get("/profile");

  return res.data;
};