// src/api/userApi.js
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/auth";

const userApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const token = localStorage.getItem("token");
if (token) {
  userApi.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

userApi.interceptors.response.use(
  (response) => response.data,
  (error) => {
    return Promise.reject(error.response?.data || { error: "An error occurred." });
  }
);

export const fetchTeamMembers = async (team) => {
  return userApi.get(`/team-members?team=${team}`);
};

export const fetchTeamStats = async () => {
  return userApi.get('/team-stats');
};

export default userApi;
