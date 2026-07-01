import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://free-api-six.vercel.app/api"
})