import axios from "axios";
const API_URL = "https://jsonplaceholder.typicode.com/users";

export const fetchUsers = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const fetchUserById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

export const createUser = async (user) => {
  // JSONPlaceholder accepts POST but doesn't persist; we still return the
  // created object (it returns an id). We'll optimistically add to UI.
  const res = await axios.post(API_URL, user);
  return res.data;
};
