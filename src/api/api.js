import axios from "axios";

const api = axios.create({
  baseURL: "https://api.labourbook.com/api",
  // baseURL: "http://192.168.225.246:5000/api",
  timeout: 10000,
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export default api;
