import axios from "axios";

const API = axios.create({
  baseURL: "https://avstc-lab-booking-backend.onrender.com"
});

export default API;