import { apiInstance } from "@/shared/api";

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  phone: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export const registerUser =async (payload: RegisterPayload) => {
  return await apiInstance.post("/user/createUser", payload);}


export const loginUser =async (payload: LoginPayload) => {
  const res=await apiInstance.post("/auth/login", payload);
   return res.data.user
};
