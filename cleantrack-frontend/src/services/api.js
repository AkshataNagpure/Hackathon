
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("cleantrack_token");

  console.log("API Request:", config.url);
  console.log("JWT token attached:", !!token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  console.log(
    "Authorization header exists:",
    !!config.headers.Authorization
  );
  console.log("API Request:", config.url);
console.log("JWT token attached:", !!token);

if (token) {
  config.headers.Authorization = `Bearer ${token}`;
}

console.log(
  "Authorization header exists:",
  !!config.headers.Authorization
);
  return config;
});

export default api;
