import { apiInstance } from "./baseApi";

export type User = {
  userId: number;
  username: string;
  email: string;
  role: string;
  phone: string | null;
  created_at: string;
};

export const getCurrentUser = async (): Promise<{data:User,status:number}> => {
  const response = await apiInstance.get<User>("/user/me");
  return response;
};
