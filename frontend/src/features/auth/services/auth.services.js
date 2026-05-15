import axiosInstance from "@/lib/axios";

const signIn = async (payload) => {
  const res = await axiosInstance.post("/auth/sign-in", payload);
  return res.data;
};

const signUp = async (payload) => {
  const res = await axiosInstance.post("/auth/sign-up", payload);
  return res.data;
};

const signOut = async () => {
  const res = await axiosInstance.post("/auth/sign-out");
  return res.data;
};

const refreshToken = async () => {
  const res = await axiosInstance.patch("/auth/refresh-token");
  return res.data;
};

const getCurrentUser = async () => {
  const res = await axiosInstance.get("/auth/me");
  return res.data;
};

export { signIn, signUp, signOut, refreshToken, getCurrentUser };
