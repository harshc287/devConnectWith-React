import axios from "axios";

export const fetchPosts = async (limit = 10, skip = 0) => {
  const res = await axios.get(
    `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`
  );
  return res.data;
};