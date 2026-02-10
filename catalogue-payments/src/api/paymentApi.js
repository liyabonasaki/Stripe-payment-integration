import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8080/api/payments";

export const createPaymentIntent = (payload) => {
  return axios.post(`${API_BASE}/create`, payload);
};