// app/authservice/page.jsx
"use client";

import axios from "axios";
import { toast } from "react-hot-toast";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://mohafizbackend-1.onrender.com/api";

/**
 * Generic API request function
 */
export async function apiRequest(
  endpoint,
  {
    method = "POST",
    data = null,
    headers = {},
    includeAuth = false,
    formData = false,
    successMessage = null,
    timeout = 60 * 60 * 1000, // 30 minutes
    params = null,
    onUploadProgress = null, // only works with browser requests
  } = {}
) {
  try {
    const finalHeaders = { ...headers };

    // ---------------------------------------------------------
    // Handle content-type logic correctly
    // ---------------------------------------------------------
    if (formData) {
      // Browser handles boundary
      delete finalHeaders["Content-Type"];
    } else if (data && typeof data === "object") {
      // JSON body
      finalHeaders["Content-Type"] = "application/json";
    }

    // ---------------------------------------------------------
    // Authorization - Add token if needed
    // ---------------------------------------------------------
    if (includeAuth && typeof window !== "undefined") {
      const token = localStorage.getItem("authToken");
      if (token) finalHeaders["Authorization"] = `Bearer ${token}`;
    }

    // ---------------------------------------------------------
    // Ensure URL is always valid
    // ---------------------------------------------------------
    const url = `${BASE_URL}${endpoint.startsWith("/") ? endpoint : "/" + endpoint}`;

    console.log("API Request:", {
      url,
      method,
      data,
      params,
      headers: finalHeaders,
    });

    // ---------------------------------------------------------
    // Axios config
    // ---------------------------------------------------------
    const config = {
      url,
      method: method?.toUpperCase() || "POST",
      headers: finalHeaders,
      timeout,
      maxBodyLength: Infinity,
      maxContentLength: Infinity,
    };

    // Only attach params if not null
    if (params) config.params = params;

    // Only attach upload progress callback if a function is provided
    if (typeof onUploadProgress === "function") {
      config.onUploadProgress = onUploadProgress;
    }

    // Attach request body except for GET/HEAD
    if (!["GET", "HEAD"].includes(config.method)) {
      config.data = data;
    }

    // ---------------------------------------------------------
    // Make the API call
    // ---------------------------------------------------------
    const response = await axios(config);

    // ---------------------------------------------------------
    // Show toast on success
    // ---------------------------------------------------------
    const msg = successMessage || response.data?.message;
    if (msg && typeof window !== "undefined") {
      toast.success(msg);
    }

    return response.data;
  } catch (error) {
    console.error("API Request Error:", error);

    // ---------------------------------------------------------
    // Clean error message extraction
    // ---------------------------------------------------------
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      (error.code === "ECONNABORTED"
        ? "Request timed out. Please try again."
        : null) ||
      (error.message.includes("Network Error")
        ? "Network error — check your internet connection."
        : null) ||
      error.message ||
      "Something went wrong";

    if (typeof window !== "undefined") toast.error(errorMessage);

    throw new Error(errorMessage);
  }
}
