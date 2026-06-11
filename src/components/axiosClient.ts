import axios from "axios";
import Cookies from "universal-cookie";

// const API_BASE_URL = "http://localhost:5000/";
const API_BASE_URL = "https://asaad-lms-api.vercel.app/";

const COOKIE = new Cookies(),
  TOKEN = COOKIE.get("Bearer");

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Props": "application/json",
    Authorization: `Bearer ${TOKEN}`,
  },
});
