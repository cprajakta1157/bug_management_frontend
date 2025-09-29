// auth.js - central auth helper
import axios from "axios";

// Store access token in memory
let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

export const getAccessToken = () => accessToken;

// Axios instance with interceptor
export const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true // important to send cookies
});

// Request interceptor to add access token
api.interceptors.request.use(config => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor to refresh token on 401
api.interceptors.response.use(
  res => res,
  async err => {
    const originalRequest = err.config;
    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshResp = await axios.post(
          "http://localhost:8080/api/auth/refresh",
          {},
          { withCredentials: true }
        );
        accessToken = refreshResp.data.jwtToken;
        setAccessToken(accessToken);
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return api(originalRequest);
      } catch (refreshErr) {
        console.error("Refresh token failed", refreshErr);
        window.location.href = "/login"; // redirect to login if refresh fails
      }
    }
    return Promise.reject(err);
  }
);
