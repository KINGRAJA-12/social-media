import axios from "axios";
export const axiosInstance=axios.create({
    baseURL:"http://localhost:8080/api",
    withCredentials:true
})
axiosInstance.interceptors.request.use(
  function (config) {
    let accessToken = localStorage.getItem("jwt");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);