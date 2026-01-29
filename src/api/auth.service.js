import api, { setAuthToken } from "./api";
import { saveToken } from "../utils/storage";

export const vendorRegister = async ({ name, email, phone, password }) => {
  const res = await api.post("/auth/vendor/register", {
    name,
    email,
    phone,
    password,
  });

  return res.data;
};

export const vendorLogin = async ({ email, password }) => {
  const res = await api.post("/auth/vendor/login", {
    email,
    password,
  });

  const token = res.data.token;

  // save token
  await saveToken(token);

  // attach token to axios for future requests
  setAuthToken(token);

  return token;
};
