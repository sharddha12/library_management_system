// src/api/authApi.js
import api from "./axios";

// 📝 Register User
export const registerUser = async (userData) => {
  const { data } = await api.post("/auth/register", userData);
  return data;
};

// 🔑 Login User
export const loginUser = async (userData) => {
  const { data } = await api.post("/auth/login", userData);
  if (data.token) {
    localStorage.setItem("token", data.token);
  }
  return data;
};

// 👤 Get Logged-in User Profile
export const getProfile = async () => {
  const { data } = await api.get("/auth/profile");
  return data;
};

// 🚪 Logout User
export const logoutUser = () => {
  localStorage.removeItem("token");
};
