import axios from "axios";
import { FASHION_ITEMS } from "./fashionData";

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 1500, // Quick timeout for seamless local fallback
});

// Interceptor fallback to local fashion dataset if backend API is offline
export const getFashionItems = async () => {
  try {
    const res = await api.get("/fashion");
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      return res.data;
    }
    return FASHION_ITEMS;
  } catch (err) {
    console.log("Using Maison Véronique local haute couture dataset");
    return FASHION_ITEMS;
  }
};

export const getFashionItemById = async (id) => {
  try {
    const res = await api.get(`/fashion/${id}`);
    if (res.data) return res.data;
    return FASHION_ITEMS.find((item) => String(item.id) === String(id)) || FASHION_ITEMS[0];
  } catch (err) {
    return FASHION_ITEMS.find((item) => String(item.id) === String(id)) || FASHION_ITEMS[0];
  }
};

export default api;
