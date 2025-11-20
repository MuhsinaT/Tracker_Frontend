import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const registerUser = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/register`, data);
    return res;
  } catch (err) {
    console.log(err);
        throw err;

  }
};


export const loginUser = async (credentials) => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, credentials);
    return res;  
  } catch (err) {
    console.log(err);
    throw err;
  }
};