import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_MAIN_URL;

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
  "Content-Type": "application/json",
});

export const fetchBudgets = async () => {
  return axios.get(`${BASE_URL}/budgets`, {
    headers: getAuthHeaders(),
  });
};

export const setBudget = async (data) => {
  return axios.post(`${BASE_URL}/budgets`, data, {
    headers: getAuthHeaders(),
  });
};
