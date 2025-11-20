import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_MAIN_URL;

const getAuthHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
  "Content-Type": "application/json",
});

export const createCategory = async (data) => {
  try {
    const res = await axios.post(`${BASE_URL}/categories`, data, {
      headers: getAuthHeaders(),
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};


export const fetchCategory=async()=>{
    try{
        const res=await axios.get(`${BASE_URL}/categories`,{
            headers:getAuthHeaders()
        })
        return res

    }
    catch(err){
        console.log(err)
    }
}

export const deleteCategory=async(id)=>{
    try{
        const res=await axios.delete(`${BASE_URL}/categories/${id}`,{
            headers:getAuthHeaders()
        })
        return res
    }
    catch(err){
        console.log(err)
    }
}

export const updateCategoryApi = async (id, data) => {
  try {
    const res = await axios.patch(`${BASE_URL}/categories/${id}`, data, {
      headers: getAuthHeaders(),
    });
    return res;
  } catch (err) {
    console.log(err);
  }
};
