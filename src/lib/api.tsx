import axios from "axios";

const BASE_URL = "http://localhost:4000";

export const api = {
  getProducts: async () => (await axios.get(`${BASE_URL}/products`)).data,
  getCoupons: async () => (await axios.get(`${BASE_URL}/coupons`)).data,
  getDiscountRules: async () => (await axios.get(`${BASE_URL}/discountRules`)).data,
};
