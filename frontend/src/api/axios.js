import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
  withCredentials: true, // यदि backend cookie use गर्छ भने
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken"); // admin token use
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
