import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    // 🔍 Debug (cleaner logs)
    console.log("🔑 TOKEN:", token);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization; // ✅ avoid sending undefined
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.log("❌ ERROR:", error.response.data);

      if (error.response.status === 401) {
        console.log("🚫 Unauthorized! Redirecting...");

        // ✅ Clear invalid token
        localStorage.removeItem("token");

        // ✅ Redirect to login page
        window.location.href = "/login";
      }
    } else {
      console.log("❌ NETWORK ERROR:", error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;