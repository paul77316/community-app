import api from "../api";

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
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    return res.data;
  } catch (err) {
    console.error("Logout error:", err);
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    throw err;
  }
};

export const me = async () => {
  const res = await api.get("/profile");

  return res.data;
};