// src/api/userApi.js
import api from "./axios";

// 👥 Get All Users (Admin only)
export const getAllUsers = async () => {
  const { data } = await api.get("/users");
  return data;
};

// 🔍 Get Single User by ID
export const getUserById = async (id) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
};

// ✏️ Update User Info
export const updateUser = async (id, userData) => {
  const { data } = await api.put(`/users/${id}`, userData);
  return data;
};

// 🗑 Delete User
export const deleteUser = async (id) => {
  const { data } = await api.delete(`/users/${id}`);
  return data;
};
