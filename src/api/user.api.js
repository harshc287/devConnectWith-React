import axios from "axios";

export const fetchUsers = async () => {
  const res = await axios.get("https://dummyjson.com/users?limit=10");
  return res.data.users;
};

export const fetchUserById = async (id) => {
  const res = await axios.get(`https://dummyjson.com/users/${id}`);
  return res.data;
};