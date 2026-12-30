import { apiInstance } from "@/shared"



export const logout=async()=>{
    await apiInstance.post('/auth/logout')
}