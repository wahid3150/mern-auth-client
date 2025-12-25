import api from "../utils/axios";

//Register
export const registerUser = (data) => {
  return api.post("/auth/register", data);
};

//Login
export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

//Logout
export const logoutUser = (data) => {
  return api.post("/auth/logout", {}, { withCredentials: true });
};

//Get logged-in user (auth check)
export const getMe = (data) => {
  return api.get("/auth/me");
};
