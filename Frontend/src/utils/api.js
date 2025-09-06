import axios from "axios";

// Create an Axios instance for API calls
const api = axios.create({
  baseURL: "/api", // Change to your backend API base URL
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
