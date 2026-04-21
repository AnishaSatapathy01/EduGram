import API from "./api";

export const login = async (email, password) => {
  const res = await API.post("/login", { email, password });
  return res.data;
};

export const register = async ({ email, password, role, code }) => {

  const res = await API.post("/register", {
    email,
    password,
    role,
    code: code || null,
  });
  return res.data;
};