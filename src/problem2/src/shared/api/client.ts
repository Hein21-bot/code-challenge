import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;
const TIMEOUT_MS = 10_000;

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message || err.message || "Network error";
    return Promise.reject(new Error(message));
  }
);

export default client;
