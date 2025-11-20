import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_MAIN_URL;

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
  "Content-Type": "application/json",
});

export const addExpense = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/expenses`, data, {
      headers: getAuthHeaders(),
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};

export const fetchExpenses = async () => {
  try {
    const res = await axios.get(`${BASE_URL}/expenses`, {
      headers: getAuthHeaders(),
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};

export const updateExpense = async (id, data) => {
  try {
    const res = await axios.patch(`${BASE_URL}/expenses/${id}`, data, {
      headers: getAuthHeaders(),
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};

export const deleteExpense = async (id) => {
  try {
    const res = await axios.delete(`${BASE_URL}/expenses/${id}`, {
      headers: getAuthHeaders(),
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};
