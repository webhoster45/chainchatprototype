import axios from "axios";

const API = axios.create({
  baseURL: "https://chainchat-backend.onrender.com", // <-- replace with your backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
