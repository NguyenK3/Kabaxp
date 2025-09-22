import axios from "axios";
import qs from "qs";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE ||
  (typeof window !== "undefined" ? window.location.origin : "");

// const http = axios.create({
//   baseURL,
//   timeout: 15000,
//   headers: { Accept: "application/json" },
//   // Chuyển mảng → "a,b,c" để khớp backend
//   paramsSerializer: {
//     serialize: (params: Record<string, unknown>) => {
//       const usp = new URLSearchParams();
//       for (const [k, v] of Object.entries(params)) {
//         if (v === undefined || v === null || v === "") continue;
//         if (Array.isArray(v)) usp.append(k, v.join(","));
//         else usp.append(k, String(v));
//       }
//       return usp.toString();
//     },
//   },
// });

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE,
  paramsSerializer: {
    serialize: (params) =>
      qs.stringify(params, {
        arrayFormat: "repeat", // => benefits=a&benefits=b
        skipNulls: true,
        encode: true,
      }),
  },
});

// Gọn lỗi trả về
http.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Network error";
    return Promise.reject(new Error(msg));
  }
);

export default http;

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:3000",
  timeout: 15000,
});

// Attach bearer token from localStorage (browser only)
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
