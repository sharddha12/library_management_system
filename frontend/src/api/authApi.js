import api from "./axios";

// 🔑 Admin Login
export const loginAdmin = async (adminData) => {
  const { data } = await api.post("/admin/login", adminData);
  if (data.token) {
    localStorage.setItem("adminToken", data.token);
  }
  return data;
};

// 👤 Get Admin Profile
export const getAdminProfile = async () => {
  const { data } = await api.get("/admin/profile");
  return data;
};

// 🚪 Admin Logout
export const logoutAdmin = () => {
  localStorage.removeItem("adminToken");
};
