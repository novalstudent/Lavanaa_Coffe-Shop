import axios from "axios";

const API_BASE_URL = "https://fakestoreapi.com";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor untuk error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Return error object instead of throwing
    const customError = {
      message: "",
      status: error.response?.status || 500,
      originalError: error,
    };

    if (!error.response) {
      customError.message = "Koneksi internet bermasalah. Silakan periksa koneksi Anda.";
    } else if (error.response.status === 500) {
      customError.message = "Server sedang sibuk. Silakan coba lagi nanti.";
    } else if (error.response.status === 404) {
      customError.message = "Data tidak ditemukan.";
    } else if (error.code === "ECONNABORTED") {
      customError.message = "Waktu koneksi habis. Silakan coba lagi.";
    } else {
      customError.message = "Terjadi kesalahan. Silakan coba lagi.";
    }

    return Promise.reject(customError);
  },
);

export const fetchProducts = async () => {
  try {
    const response = await apiClient.get("/products?limit=10");

    // Validasi response
    if (!response.data) {
      // Return error object instead of throwing
      return Promise.reject({
        message: "Data tidak valid dari server",
        status: 500,
      });
    }

    if (!Array.isArray(response.data)) {
      return Promise.reject({
        message: "Format data tidak sesuai",
        status: 500,
      });
    }

    return response.data;
  } catch (error) {
    console.error("[API Error] Failed to fetch products:", error);

    // Return error instead of throw
    return Promise.reject({
      message: error.message || "Gagal memuat menu kopi. Silakan coba lagi.",
      status: error.status || 500,
    });
  }
};
